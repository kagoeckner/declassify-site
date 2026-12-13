"use strict";

for (const button of document.querySelectorAll(".copy")) {
  const panel = button.closest(".instructions");
  const draft = panel.querySelector(".draft");
  const status = panel.querySelector('[role="status"]');
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(draft.textContent);
      status.textContent = "Copied. Send the message privately to your contact.";
    } catch {
      window.getSelection().selectAllChildren(draft);
      status.textContent = "Copy the selected text and send it privately to your contact.";
    }
  });
}
