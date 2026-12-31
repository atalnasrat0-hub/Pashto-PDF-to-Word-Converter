async function extractAllText(overrideMode = null, isOcrRetry = false) {
    if (!currentPdfDoc || isExtracting) return;

    const t = translations[currentLang];
    const mode = overrideMode || getSelectedMode();
    const totalPages = currentPdfDoc.numPages;
    const token = renderToken;
    const spaceRatio = pdfSpaceRatio ? parseFloat(pdfSpaceRatio.value) : 0.14;

    moveProgressTo(isOcrRetry ? "result" : "preview");

    isExtracting = true;
    cancelRequested = false;
    if (extractBtn) {
      extractBtn.disabled = true;
      extractBtn.textContent = t.extractingBtn;
    }
    cancelExtractBtn?.classList.remove("hidden");
    if (ocrRetryBtn) ocrRetryBtn.disabled = true;
    if (downloadDocxBtn) downloadDocxBtn.disabled = true;
    statusBox?.classList.add("hidden");

    const outputParts = [];
    let ocrPagesCount = 0;

    try {
      for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
        if (token !== renderToken || cancelRequested) break;

        const page = await currentPdfDoc.getPage(pageNum);
        let pageText = "";
        let usedMode = mode;

        if (mode === "text" || mode === "auto") {
          setProgress(
            ((pageNum - 1) / totalPages) * 100,
            t.extractProgress(pageNum, totalPages, "text")
          );
          const content = await page.getTextContent();
          const rawPage = groupTextItemsIntoLines(content.items, spaceRatio);
          const normalizedDigital = normalizePashtoText(rawPage, getNormalizeOptions(true));

          if (mode === "auto" && isGarbledDigitalText(normalizedDigital)) {
            setProgress(
              ((pageNum - 1) / totalPages) * 100,
              t.autoFallbackProgress(pageNum, totalPages)
            );
            pageText = await runOcrOnPage(page);
            usedMode = "ocr";
            ocrPagesCount += 1;
          } else {
            pageText = normalizedDigital;
            usedMode = "text";
          }
        }

        if (!cancelRequested && mode === "ocr") {
          setProgress(
            ((pageNum - 1) / totalPages) * 100,
            t.extractProgress(pageNum, totalPages, "ocr")
          );
          pageText = await runOcrOnPage(page);
          usedMode = "ocr";
          ocrPagesCount += 1;
        }

        if (cancelRequested) break;

        outputParts.push(`${t.pageHeader(pageNum)}\n${pageText}`);
        setProgress(
          (pageNum / totalPages) * 100,
          t.extractProgress(pageNum, totalPages, usedMode)
        );
      }

      if (cancelRequested) {
        showStatus(t.extractCancelled, false);
        hideProgress();
        return;
      }

      const fullText = outputParts.join("\n\n").trim();
      const wordCount = fullText ? fullText.split(/\s+/).length : 0;

      if (extractedText) extractedText.value = fullText;
      if (resultMeta) {
        resultMeta.textContent = t.extractionDone(totalPages, wordCount, ocrPagesCount);
      }
      resultSection?.classList.remove("hidden");

      if (!isOcrRetry) {
        resultSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (err) {
      if (cancelRequested) {
        showStatus(t.extractCancelled, false);
        hideProgress();
      } else if (err && err.message === "OCR_MISSING") {
        showStatus(t.ocrLibMissing, true);
        hideProgress();
      } else {
        showStatus(t.extractionError, true);
        hideProgress();
      }
    } finally {
      if (token === renderToken) {
        isExtracting = false;
        cancelRequested = false;
        if (extractBtn) {
          extractBtn.disabled = false;
          extractBtn.textContent = t.extractBtn;
        }
        cancelExtractBtn?.classList.add("hidden");
        if (ocrRetryBtn) ocrRetryBtn.disabled = false;
        if (downloadDocxBtn) downloadDocxBtn.disabled = false;
      }
    }
  }
