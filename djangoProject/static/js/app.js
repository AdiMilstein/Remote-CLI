/* ============================================================
   AnyLog Remote-CLI — Shared JavaScript
   ============================================================ */

/* --- spin1(): Show processing state on Send button --- */
function spin1() {
  var btn = document.getElementById("Send");
  if (!btn) return;
  btn.value = "Processing\u2026";
  btn.style.color = "white";
  btn.style.backgroundColor = "transparent";
  btn.style.border = "none";
  btn.style.animation = "blink 1.5s infinite alternate";
  btn.classList.add("processing-text");
}

/* --- disableEnter(): Prevent Enter key from submitting form in command input --- */
function disableEnter() {
  if (window.event && window.event.keyCode === 13) {
    window.event.preventDefault();
    return false;
  }
}

/* --- Copy to clipboard --- */
function copyToClipboard(text, btn) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(function() {
      showCopyFeedback(btn);
    });
  } else {
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showCopyFeedback(btn);
  }
}

function showCopyFeedback(btn) {
  if (!btn) return;
  var orig = btn.textContent;
  btn.textContent = "Copied!";
  setTimeout(function() { btn.textContent = orig; }, 1500);
}

function copyCodeBlock(btnEl) {
  var block = btnEl.closest(".code-block") || btnEl.parentElement;
  var code = block.querySelector("code, pre");
  if (code) {
    copyToClipboard(code.textContent, btnEl);
  }
}

/* --- Dark mode init (persisted to localStorage) --- */
function initDarkMode() {
  var stored = localStorage.getItem("anylog-dark-mode");
  if (stored === "true") {
    document.documentElement.classList.add("dark");
  }
  updateDarkModeToggle();
}

function toggleDarkMode() {
  var html = document.documentElement;
  html.classList.toggle("dark");
  localStorage.setItem("anylog-dark-mode", html.classList.contains("dark"));
  updateDarkModeToggle();
}

function updateDarkModeToggle() {
  var toggle = document.getElementById("dark-mode-checkbox");
  if (toggle) {
    toggle.checked = document.documentElement.classList.contains("dark");
  }
}

/* --- Scroll position persistence (for monitor page) --- */
function fScroll(val) {
  var hidScroll = document.getElementById("hidScroll");
  if (hidScroll) hidScroll.value = val.scrollTop;
  var sp = document.getElementById("scroll_position");
  if (sp) sp.value = val.scrollTop;
}

function fScrollMove(what) {
  var hidScroll = document.getElementById("hidScroll");
  var el = document.getElementById(what);
  if (hidScroll && el) {
    el.scrollTop = hidScroll.value;
  }
}

/* --- Initialize on DOM ready --- */
document.addEventListener("DOMContentLoaded", function() {
  initDarkMode();
});
