export function renderNoteBullets(bullets) {
  const wrap = document.createElement("div");
  wrap.className = "notes";
  wrap.innerHTML = `
    <div class="notes__label">발표자 노트</div>
    <ul class="notes__list">
      ${bullets
        .map((b) => `<li class="notes__item">${escape(b)}</li>`)
        .join("")}
    </ul>
  `;
  return wrap;
}

function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}
