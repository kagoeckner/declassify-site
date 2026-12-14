"use strict";

// A restarted EC2 instance may have a different public IP. Never keep a login
// URL in a cached page after its verified session ends.
(() => {
  const link = document.getElementById("login");
  const note = document.getElementById("session");
  const status = document.getElementById("workspace");
  const idle = "Sign-in is available during scheduled sessions with an assigned account.";
  let timer, pending, validUntil = 0;
  // Only a deliberate click from a repository gets a one-time redirect.
  // A failed first check leaves the visitor on the overview.
  let requested = new URLSearchParams(location.search).get("login") === "1";

  function display(message, origin = "") {
    link.href = origin ? origin + "/login" : note ? "#session" : "./#session";
    link.textContent = origin ? "Log in" : "Demo info";
    if (status) status.textContent = origin ? "Online" : "";
    if (note) note.textContent = message;
    if (!origin) validUntil = 0;
  }

  async function refresh() {
    clearTimeout(timer);
    pending?.abort();
    if (document.hidden) {
      display(idle);
      return;
    }
    const openLogin = requested;
    requested = false;
    const controller = new AbortController();
    pending = controller;
    const timeout = setTimeout(() => controller.abort(), 6000);
    const options = {
      credentials: "omit", cache: "no-store", redirect: "error",
      referrerPolicy: "no-referrer", signal: controller.signal
    };
    let next = 60000;
    try {
      const config = await fetch("workspace.json", options);
      if (!config.ok) throw new Error("No session");
      const { origin, opens, closes } = await config.json();
      const start = Date.parse(opens), end = Date.parse(closes);
      if (pending !== controller) return;
      if (!origin || !(start <= Date.now() && Date.now() < end)) {
        display(idle);
        if (start > Date.now()) next = Math.min(next, start - Date.now());
        return;
      }
      const url = new URL(origin);
      if (url.protocol !== "https:" || url.origin !== origin) throw new Error("Invalid origin");
      const response = await fetch(origin + "/availability", options);
      if (!response.ok) throw new Error("Unavailable");
      const result = await response.json();
      if (pending !== controller) return;
      if (result.workspace !== "declassify" || result.available !== true || Date.now() >= end)
        throw new Error("Unavailable");
      validUntil = Math.min(end, Date.now() + 75000);
      const until = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York", weekday: "long", month: "long", day: "numeric",
        hour: "numeric", minute: "2-digit", timeZoneName: "short"
      }).format(end);
      display("Open until " + until + ". Use your assigned demo account.", origin);
      if (openLogin) location.replace(link.href);
      next = Math.min(next, end - Date.now());
    } catch {
      if (pending === controller) {
        display("The workspace is unavailable. This page checks again automatically.");
        next = 30000;
      }
    } finally {
      clearTimeout(timeout);
      if (pending === controller && !document.hidden) {
        timer = setTimeout(() => {
          if (Date.now() >= validUntil) display(idle);
          refresh();
        }, Math.max(0, next));
      }
    }
  }

  function checkDeadline() {
    if (validUntil && Date.now() >= validUntil) {
      display(idle);
      refresh();
    }
  }
  link.addEventListener("click", checkDeadline);
  link.addEventListener("auxclick", checkDeadline);
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
  window.addEventListener("online", refresh);
  window.addEventListener("offline", () => {
    pending?.abort();
    display("Reconnect to the internet to check workspace access.");
  });
  refresh();
})();
