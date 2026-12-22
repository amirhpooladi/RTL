function switchRootDirection() {
  const current = getComputedStyle(document.body ?? document.documentElement).direction;
  const direction = current === "rtl" ? "ltr" : "rtl";
  document.documentElement.dir = direction;
  return direction;
}

function pageStyles(tabId, direction) {
  return {
    target: { tabId, allFrames: true },
    origin: "USER",
    css: `
      :root, :root * {
        direction: ${direction} !important;
      }
      html, body, main, article, section, div, p, blockquote, pre,
      h1, h2, h3, h4, h5, h6, li, dt, dd, th, td, input, textarea,
      [role="paragraph"], [role="heading"], [role="textbox"], [contenteditable] {
        text-align: start !important;
        /* Plaintext would let the first word override the selected direction. */
        unicode-bidi: isolate !important;
      }
      [dir="auto" i] {
        unicode-bidi: isolate !important;
      }
    `,
  };
}

export async function togglePageDirection(tabId) {
  const [frame] = await chrome.scripting.executeScript({
    target: { tabId },
    func: switchRootDirection,
  });
  const direction = frame.result;
  if (direction !== "rtl" && direction !== "ltr") {
    throw new Error("Page direction unavailable");
  }

  // Override site rules, including inline styles, without rewriting each element.
  const previous = direction === "rtl" ? "ltr" : "rtl";
  await chrome.scripting.removeCSS(pageStyles(tabId, previous));
  await chrome.scripting.insertCSS(pageStyles(tabId, direction));
  return direction;
}
