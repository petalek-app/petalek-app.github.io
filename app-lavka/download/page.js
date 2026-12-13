"use strict";

function installationLink(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol === "https:") {
      return "itms-services://?action=download-manifest&url=" + encodeURIComponent(url.href);
    }
    if (url.protocol === "itms-services:" && url.searchParams.get("action") === "download-manifest") {
      const manifest = new URL(url.searchParams.get("url"));
      if (manifest.protocol === "https:") return url.href;
    }
  } catch {
    // An incomplete configuration uses the unpublished state.
  }
  return null;
}

const installURL = installationLink(document.querySelector('meta[name="app-lavka-install-url"]').content.trim());
const dialog = document.getElementById("install-dialog");
const dialogText = document.getElementById("dialog-text");
const onIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const button = document.getElementById("install");

if (installURL && !onIOS) {
  dialogText.textContent = "Для установки откройте эту страницу в Safari на iPhone или iPad.";
}
if (!installURL || !onIOS) button.setAttribute("aria-haspopup", "dialog");

button.addEventListener("click", () => {
  if (installURL && onIOS) {
    window.location.assign(installURL);
  } else if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    window.alert(dialogText.textContent);
  }
});
button.disabled = false;

dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
    dialog.close();
  }
});
