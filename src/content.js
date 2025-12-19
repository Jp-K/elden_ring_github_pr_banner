console.log("Elden PR Banner content.js loaded!");

// polyfill for Firefox compatibility
const storage = (typeof browser !== "undefined") ? browser.storage : chrome.storage;

// pre-load sound file
const soundUrl = chrome.runtime.getURL("src/assets/elden_ring_sound.mp3");

// keywords for "Create pull request" button in various languages
const createPRKeywords = [
  "Create pull request",
  "Create Pull Request",
  "Criar pull request",
  "Crear solicitud de incorporación de cambios",
  "Créer une demande de tirage",
  "Pull-Request erstellen",
  "プルリクエストを作成",
  "创建拉取请求",
  "創建拉取請求",
  "풀 리퀘스트 생성",
  "Создать запрос на включение",
  "Merge pull request",
  "Confirm merge",
  "Squash and merge",
  "Rebase and merge"
];

// default settings
let soundEnabled = true;
let bannerColor = "yellow";

// load preferences without rewriting saved preferences 
const loadPrefs = async () => {
  if (storage.get.length === 1) {
    // Chrome callback
    storage.sync.get(["soundEnabled", "bannerColor"], (res) => {
      soundEnabled = res.soundEnabled !== undefined ? res.soundEnabled : true;
      bannerColor = res.bannerColor || "yellow";
    });
  } else {
    // Firefox promise
    const res = await storage.sync.get(["soundEnabled", "bannerColor"]);
    soundEnabled = res.soundEnabled !== undefined ? res.soundEnabled : true;
    bannerColor = res.bannerColor || "yellow";
  }
};
loadPrefs();

// real-time updates
if (storage.onChanged) {
  storage.onChanged.addListener((changes) => {
    if (changes.soundEnabled) soundEnabled = changes.soundEnabled.newValue;
    if (changes.bannerColor) bannerColor = changes.bannerColor.newValue;
  });
}

function showEldenRingBanner() {
  const banner = document.createElement('div');
  banner.id = 'elden-ring-banner';
  const imgPath = chrome.runtime.getURL(`src/assets/pr_achieved_${bannerColor}.png`);
  banner.innerHTML = `<img src="${imgPath}" alt="PR Achieved">`;
  document.body.appendChild(banner);

  if (soundEnabled) {
    const audio = new Audio(soundUrl);
    audio.volume = 0.35;
    audio.play().catch(err => console.error("Error playing sound:", err));
  }

  setTimeout(() => banner.classList.add('show'), 50);
  setTimeout(() => {
    banner.classList.remove('show');
    setTimeout(() => banner.remove(), 500);
  }, 3000);
}

// Track if banner was already shown to avoid duplicates
let bannerShownForCurrentPR = false;

// Reset tracking when URL changes (navigating to a new PR page)
let lastUrl = location.href;
const urlObserver = new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    bannerShownForCurrentPR = false;
  }
});
urlObserver.observe(document.body, { childList: true, subtree: true });

// GitHub PR observer
const githubObserver = new MutationObserver(() => {
  // Look for "Create pull request" button on PR creation page
  document.querySelectorAll('button, [role="button"], .btn-primary').forEach(btn => {
    const text = (btn.innerText || btn.textContent || "").trim();
    const ariaLabel = btn.getAttribute("aria-label") || "";
    const dataSubmit = btn.getAttribute("data-disable-with") || "";
    
    const isCreatePRBtn = createPRKeywords.some(k =>
      text.toLowerCase().includes(k.toLowerCase()) ||
      ariaLabel.toLowerCase().includes(k.toLowerCase()) ||
      dataSubmit.toLowerCase().includes(k.toLowerCase())
    );

    // Also check for submit button with specific GitHub classes
    const isGitHubSubmit = btn.classList.contains('btn-primary') && 
      (text.toLowerCase().includes('create') || text.toLowerCase().includes('merge'));

    if ((isCreatePRBtn || isGitHubSubmit) && !btn.dataset.eldenRingAttached) {
      btn.addEventListener("click", () => {
        if (!bannerShownForCurrentPR) {
          bannerShownForCurrentPR = true;
          setTimeout(showEldenRingBanner, 1000);
        }
      });
      btn.dataset.eldenRingAttached = "true";
      console.log("Elden PR: Attached listener to button:", text);
    }
  });

  // Also look for form submission on PR creation
  document.querySelectorAll('form[action*="/pull"]').forEach(form => {
    if (!form.dataset.eldenRingFormAttached) {
      form.addEventListener("submit", () => {
        if (!bannerShownForCurrentPR) {
          bannerShownForCurrentPR = true;
          setTimeout(showEldenRingBanner, 1000);
        }
      });
      form.dataset.eldenRingFormAttached = "true";
      console.log("Elden PR: Attached listener to PR form");
    }
  });
});

githubObserver.observe(document.body, { childList: true, subtree: true });

// Also check on page load for PR pages
document.addEventListener('DOMContentLoaded', () => {
  console.log("Elden PR: DOM Content Loaded, checking for PR buttons...");
});
