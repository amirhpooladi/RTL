import { togglePageDirection } from "./toggle.js";

const pending = new Map();
const timers = new Map();

chrome.action.onClicked.addListener(({ id: tabId }) => {
  if (tabId == null) return;

  // Serialize rapid clicks so each reads the result of the previous switch.
  const last = pending.get(tabId) ?? Promise.resolve();
  const next = last.then(() => switchPage(tabId));
  pending.set(tabId, next);
  next.finally(() => {
    if (pending.get(tabId) === next) pending.delete(tabId);
  });
});

async function switchPage(tabId) {
  const direction = await togglePageDirection(tabId).catch(() => null);
  const text = direction?.toUpperCase() ?? "!";
  const title = direction
    ? chrome.runtime.getManifest().action.default_title
    : "Can't switch this page. Try a regular webpage.";

  clearTimeout(timers.get(tabId));
  try {
    await Promise.all([
      chrome.action.setTitle({ tabId, title }),
      chrome.action.setBadgeBackgroundColor({ tabId, color: "#075E63" }),
      chrome.action.setBadgeText({ tabId, text }),
    ]);
    const timer = setTimeout(() => {
      timers.delete(tabId);
      chrome.action.setBadgeText({ tabId, text: "" }).catch(() => {});
    }, 2500);
    timers.set(tabId, timer);
  } catch {
    // The tab may have closed during the switch.
  }
}
