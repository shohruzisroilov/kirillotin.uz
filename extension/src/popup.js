const input = document.getElementById("in");
const output = document.getElementById("out");
const dir = document.getElementById("dir");
const copy = document.getElementById("copy");

const saved = localStorage.getItem("dir");
if (saved) dir.value = saved;

function run() {
  const [, to] = dir.value.split(":");
  const text = input.value;
  if (!text.trim()) {
    output.value = "";
    return;
  }
  const C = globalThis.KirillotinConverter;
  const from = C.detectScript(text);
  output.value = from === to ? text : C.convertText(text, from, to);
}

input.addEventListener("input", run);
dir.addEventListener("change", () => {
  localStorage.setItem("dir", dir.value);
  run();
});
copy.addEventListener("click", async () => {
  if (!output.value) return;
  await navigator.clipboard.writeText(output.value);
  copy.textContent = "Nusxa olindi";
  setTimeout(() => (copy.textContent = "Nusxa olish"), 1200);
});
