// dialog.js
// Opens a pop-up using the browser's own <dialog> element, which keeps the
// keyboard inside the pop-up and gives focus back when it closes.

export function openDialog({ label, className = "", html, onClose }) {
  const dialog = document.createElement("dialog");
  dialog.className = `dialog ${className}`;
  dialog.setAttribute("aria-label", label);
  dialog.innerHTML = html;
  document.body.append(dialog);

  // Any button marked data-close closes the pop-up.
  dialog.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialog.remove();
    onClose?.();
  });

  dialog.showModal();
  return dialog;
}

// Text typed by the player must be escaped before it goes into HTML.
export function escapeHTML(text) {
  const box = document.createElement("div");
  box.textContent = text;
  return box.innerHTML;
}
