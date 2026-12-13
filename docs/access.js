"use strict";

// Use only the verified HTTPS address within its scheduled session.
// The static link falls back to the access instructions without JavaScript.
const login = document.getElementById("login");
const sessionNote = document.getElementById("session");
const opens = Date.parse("2026-12-13T09:40:00-05:00");
const closes = Date.parse("2026-12-13T23:00:00-05:00");
let updateTimer;

function updateLogin() {
  clearTimeout(updateTimer);
  const now = Date.now();
  const active = now >= opens && now < closes;
  login.href = active ? "https://44.200.67.246/login" : "#session";
  login.textContent = active ? "Log in" : "Demo info";
  sessionNote.hidden = active;
  if (!active) sessionNote.textContent = "The workspace is closed between scheduled sessions.";
  if (active) {
    updateTimer = setTimeout(updateLogin, closes - now);
  }
}

// Recheck restored or suspended tabs and links activated near the cutoff.
window.addEventListener("pageshow", updateLogin);
document.addEventListener("visibilitychange", updateLogin);
login.addEventListener("click", updateLogin);
login.addEventListener("auxclick", updateLogin);
updateLogin();
