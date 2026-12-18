// Right-click menu on selected text. The conversion runs inside the page
// (converter.js + inject.js); nothing is sent over the network.

const MENU = [
  { id: "to-latin", title: "Kirildan lotinga oʻgirish", from: "cyrillic", to: "latin-old" },
  { id: "to-cyrillic", title: "Lotindan kirilga oʻgirish", from: "latin-old", to: "cyrillic" },
  { id: "to-latin-new", title: "Yangi lotinga oʻgirish (Ö, Ğ, Ş, Ç)", from: "auto", to: "latin-new" },
];

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: "root", title: "Kiril ↔ Lotin", contexts: ["selection", "editable"] });
    for (const item of MENU) {
      chrome.contextMenus.create({ id: item.id, parentId: "root", title: item.title, contexts: ["selection", "editable"] });
    }
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const item = MENU.find((m) => m.id === info.menuItemId);
  if (!item || !tab?.id) return;
  const target = { tabId: tab.id, frameIds: [info.frameId ?? 0] };
  try {
    await chrome.scripting.executeScript({ target, files: ["converter.js", "inject.js"] });
    await chrome.scripting.executeScript({
      target,
      func: (from, to) => globalThis.KirillotinConvertSelection?.(from, to),
      args: [item.from, item.to],
    });
  } catch {
    // Chrome pages (chrome://, the Web Store) do not allow scripts. Nothing to do.
  }
});
