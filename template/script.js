// util: invierte por "grafemas" para respetar emojis, acentos y caracteres compuestos
function reverseGraphemes(str) {
    if (!str) return "";
    // Usa Intl.Segmenter si está disponible; si no, cae a Array.from (code points)
    try {
      if (typeof Intl !== "undefined" && Intl.Segmenter) {
        const seg = new Intl.Segmenter("es", { granularity: "grapheme" });
        const parts = Array.from(seg.segment(str), s => s.segment);
        return parts.reverse().join("");
      }
    } catch (_) { /* sin-op */ }
    return Array.from(str).reverse().join("");
  }
  
  // refs
  const input = document.getElementById("userInput");
  const reverseBtn = document.getElementById("reverseBtn");
  const result = document.getElementById("result");
  const copyBtn = document.getElementById("copyBtn");
  
  // acciones
  function doReverse() {
    const text = input.value || "";
    const reversed = reverseGraphemes(text);
    result.textContent = reversed;
    copyBtn.disabled = reversed.length === 0;
  }
  
  function copyToClipboard() {
    const text = result.textContent || "";
    if (!text) return;
  
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => flashCopied());
    } else {
      // Fallback clásico
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
      flashCopied();
    }
  }
  
  function flashCopied() {
    const original = copyBtn.innerHTML;
    copyBtn.innerHTML = "✓ Copiado";
    copyBtn.disabled = true;
    setTimeout(() => {
      copyBtn.innerHTML = original;
      copyBtn.disabled = (result.textContent || "").length === 0;
    }, 900);
  }
  
  // eventos
  reverseBtn.addEventListener("click", doReverse);
  copyBtn.addEventListener("click", copyToClipboard);
  
  // Enter también invierte
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      doReverse();
    }
  });
  
  // habilita/deshabilita Copy cuando el usuario borra o escribe
  input.addEventListener("input", () => {
    // si el usuario cambia el input, el resultado deja de ser "válido" hasta volver a invertir
    if (result.textContent) {
      result.textContent = "";
    }
    copyBtn.disabled = true;
  });
  