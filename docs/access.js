"use strict";

// Use only the verified HTTPS address within its scheduled session.
// The static link falls back to the access instructions without JavaScript.
const login = document.getElementById("login");
const inlineLogin = document.getElementById("login-inline");
const availability = document.getElementById("availability");
const opens = Date.parse("2026-12-13T09:40:00-05:00");
const closes = Date.parse("2026-12-13T23:00:00-05:00");
let updateTimer;

function updateLogin() {
  clearTimeout(updateTimer);
  const now = Date.now();
  const active = now >= opens && now < closes;
  login.href = active ? "https://44.200.67.246/login" : "#deployment";
  login.textContent = active ? "Log in" : "Demo access";
  inlineLogin.href = login.href;
  document.getElementById("active-session").hidden = !active;
  availability.hidden = active;
  availability.textContent = "The workspace is closed between scheduled sessions. You can still request access below.";
  if (active) {
    updateTimer = setTimeout(updateLogin, closes - now);
  }
}

// Recheck restored or suspended tabs and links activated near the cutoff.
window.addEventListener("pageshow", updateLogin);
document.addEventListener("visibilitychange", updateLogin);
for (const link of [login, inlineLogin]) {
  link.addEventListener("click", updateLogin);
  link.addEventListener("auxclick", updateLogin);
}
updateLogin();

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
