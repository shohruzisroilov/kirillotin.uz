// Runs in the page after converter.js. Converts the current selection:
// in a text field it is replaced in place; on a read-only page the result
// is shown in a small panel with a Copy button.
(() => {
  if (globalThis.KirillotinConvertSelection) return;

  function convert(text, from, to) {
    const C = globalThis.KirillotinConverter;
    const source = from === "auto" ? C.detectScript(text) : from;
    return C.convertText(text, source, to);
  }

  function showPanel(text) {
    document.getElementById("kirillotin-panel")?.remove();
    const host = document.createElement("div");
    host.id = "kirillotin-panel";
    host.style.cssText = "position:fixed;z-index:2147483647;right:16px;bottom:16px;";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        .box{width:min(420px,calc(100vw - 32px));font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
          background:#fbfaf7;color:#1c1b19;border:1px solid #d9d6cc;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.18);overflow:hidden}
        .head{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid #e7e4dc;font-weight:600;font-size:13px}
        .text{max-height:240px;overflow:auto;padding:12px 14px;white-space:pre-wrap;word-break:break-word}
        .foot{display:flex;gap:8px;justify-content:flex-end;padding:10px 14px;border-top:1px solid #e7e4dc}
        button{font:inherit;font-size:14px;font-weight:600;border-radius:10px;padding:8px 14px;cursor:pointer;border:1px solid #d9d6cc;background:#fff;color:#1c1b19}
        .primary{background:#1450e6;border-color:#1450e6;color:#fff}
        a{color:#1450e6;font-size:12px;text-decoration:none}
      </style>
      <div class="box" role="dialog" aria-label="Kiril ↔ Lotin">
        <div class="head"><span>Kiril ↔ Lotin</span><a href="https://www.kirillotin.uz" target="_blank" rel="noopener">kirillotin.uz</a></div>
        <div class="text"></div>
        <div class="foot"><button class="close" type="button">Yopish</button><button class="primary copy" type="button">Nusxa olish</button></div>
      </div>`;
    shadow.querySelector(".text").textContent = text;
    shadow.querySelector(".close").addEventListener("click", () => host.remove());
    shadow.querySelector(".copy").addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(text);
        e.target.textContent = "Nusxa olindi";
        setTimeout(() => host.remove(), 900);
      } catch {
        e.target.textContent = "Ctrl+C bosing";
        const range = document.createRange();
        range.selectNodeContents(shadow.querySelector(".text"));
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
    document.documentElement.appendChild(host);
  }

  globalThis.KirillotinConvertSelection = (from, to) => {
    const el = document.activeElement;
    const isField =
      el &&
      (el.tagName === "TEXTAREA" ||
        (el.tagName === "INPUT" && /^(text|search|url|email|)$/i.test(el.getAttribute("type") || "")));

    if (isField && el.selectionStart !== el.selectionEnd) {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      el.setRangeText(convert(el.value.slice(start, end), from, to), start, end, "select");
      el.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }

    const text = window.getSelection()?.toString() ?? "";
    if (!text.trim()) return;
    const out = convert(text, from, to);

    if (el && el.isContentEditable) {
      // Keeps the editor's undo history (Gmail, Google Docs comments, CMS editors).
      document.execCommand("insertText", false, out);
      return;
    }
    showPanel(out);
  };
})();
