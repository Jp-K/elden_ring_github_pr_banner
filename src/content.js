console.log("Elden PR Banner content.js loaded!");

// Check if extension context is still valid
function isExtensionContextValid() {
  try {
    return chrome.runtime && chrome.runtime.id;
  } catch (e) {
    return false;
  }
}

// polyfill for Firefox compatibility
const storage = (typeof browser !== "undefined") ? browser.storage : chrome.storage;

// pre-load sound file
let soundUrl = "";
try {
  soundUrl = chrome.runtime.getURL("src/assets/elden_ring_sound.mp3");
} catch (e) {
  console.log("Elden PR: Could not load sound URL");
}

// Storage key for pending PR celebration
const PENDING_PR_KEY = "eldenPendingPRCelebration";

// default settings
let soundEnabled = true;
let bannerColor = "yellow";

// load preferences without rewriting saved preferences 
const loadPrefs = () => {
  if (!isExtensionContextValid()) return;
  try {
    storage.sync.get(["soundEnabled", "bannerColor"], (res) => {
      if (chrome.runtime.lastError) return;
      soundEnabled = res.soundEnabled !== undefined ? res.soundEnabled : true;
      bannerColor = res.bannerColor || "yellow";
    });
  } catch (e) {
    console.log("Elden PR: Could not load preferences");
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
  if (!isExtensionContextValid()) return;
  
  try {
    const banner = document.createElement('div');
    banner.id = 'elden-ring-banner';
    const imgPath = chrome.runtime.getURL(`src/assets/pr_achieved_${bannerColor}.png`);
    banner.innerHTML = `<img src="${imgPath}" alt="PR Achieved">`;
    document.body.appendChild(banner);

    if (soundEnabled && soundUrl) {
      const audio = new Audio(soundUrl);
      audio.volume = 0.35;
      audio.play().catch(err => console.error("Error playing sound:", err));
    }

    setTimeout(() => banner.classList.add('show'), 50);
    setTimeout(() => {
      banner.classList.remove('show');
      setTimeout(() => banner.remove(), 500);
    }, 3000);
  } catch (e) {
    console.log("Elden PR: Could not show banner", e);
  }
}

// Check if we're on a PR page that was just created
function isPRPage() {
  return /\/pull\/\d+/.test(location.pathname);
}

// Check if we're on PR creation page (compare page)
function isPRCreationPage() {
  return location.pathname.includes('/compare/') || 
         location.pathname.includes('/pull/new');
}

// Mark that a PR celebration is pending (before page refresh)
function setPendingCelebration() {
  if (!isExtensionContextValid()) return;
  try {
    const timestamp = Date.now();
    storage.local.set({ [PENDING_PR_KEY]: timestamp });
    console.log("Elden PR: Set pending celebration");
  } catch (e) {
    console.log("Elden PR: Could not set pending celebration", e);
  }
}

// Check and trigger celebration if pending
function checkPendingCelebration() {
  if (!isExtensionContextValid()) return;
  try {
    storage.local.get([PENDING_PR_KEY], (res) => {
      if (chrome.runtime.lastError) return;
      const pendingTimestamp = res[PENDING_PR_KEY];
      if (pendingTimestamp && isPRPage()) {
        const timeDiff = Date.now() - pendingTimestamp;
        if (timeDiff < 30000) {
          console.log("Elden PR: PR created successfully! Showing celebration!");
          storage.local.remove(PENDING_PR_KEY);
          setTimeout(showEldenRingBanner, 500);
        } else {
          // Expired, clear it
          storage.local.remove(PENDING_PR_KEY);
        }
      }
    });
  } catch (e) {
    console.log("Elden PR: Could not check pending celebration", e);
  }
}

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

// GitHub PR observer - attach listeners to PR creation buttons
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
        // Instead of showing banner immediately, set a pending flag
        // The banner will show after the page redirects to the created PR
        setPendingCelebration();
      });
      btn.dataset.eldenRingAttached = "true";
      console.log("Elden PR: Attached listener to button:", text);
    }
  });

  // Also look for form submission on PR creation
  document.querySelectorAll('form[action*="/pull"]').forEach(form => {
    if (!form.dataset.eldenRingFormAttached) {
      form.addEventListener("submit", () => {
        setPendingCelebration();
      });
      form.dataset.eldenRingFormAttached = "true";
      console.log("Elden PR: Attached listener to PR form");
    }
  });
});

githubObserver.observe(document.body, { childList: true, subtree: true });

// Check for pending celebration on page load (after PR was created)
checkPendingCelebration();

// Also check on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  console.log("Elden PR: DOM Content Loaded, checking for pending celebration...");
  checkPendingCelebration();
});
