/**
 * ============================================================================
 * APP CONFIGURATION
 * Update the values below with your app details and store links.
 * ============================================================================
 */
const APP_CONFIG = {
  name: "Basilissa",
  description: "Order your favorite meals for delivery or pickup, track orders live, and enjoy exclusive deals.",
  logoUrl: "assets/bsa-logo.jpeg",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.restauramt.basilissa",
  appStoreUrl: "https://apps.apple.com/us/app/basilissa/id6780436091",
  redirectDelayMs: 1500, // Delay in milliseconds before automatic redirect (1000–2000 recommended)
};

/**
 * Detects whether the current device is Android or iOS (including iPadOS
 * devices that report themselves as Macintosh).
 *
 * @returns {"android" | "ios" | null}
 */
function detectPlatform() {
  const ua = navigator.userAgent || "";
  const uaPlatform = navigator.userAgentData?.platform || "";

  // Android (Client Hints first, then User-Agent fallback)
  if (/android/i.test(uaPlatform) || /android/i.test(ua)) {
    return "android";
  }

  // Standard iPhone, iPad, iPod
  if (/iphone|ipad|ipod/i.test(ua) && !window.MSStream) {
    return "ios";
  }

  // iPadOS 13+ in desktop mode identifies as Macintosh / MacIntel but has multi-touch
  const isMacLike =
    /mac/i.test(uaPlatform) ||
    navigator.platform === "MacIntel" ||
    /macintosh/i.test(ua);

  if (isMacLike && typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1) {
    return "ios";
  }

  return null;
}

/**
 * Applies APP_CONFIG values to the page.
 */
function renderConfig() {
  document.title = `Download ${APP_CONFIG.name}`;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", APP_CONFIG.description);
  }

  const cardEl = document.querySelector(".card");
  if (cardEl) {
    cardEl.setAttribute("aria-label", `Download ${APP_CONFIG.name}`);
  }

  const logoEl = document.getElementById("app-logo");
  if (logoEl) {
    logoEl.src = APP_CONFIG.logoUrl;
    logoEl.alt = APP_CONFIG.name;
  }

  const descriptionEl = document.getElementById("app-description");
  if (descriptionEl) {
    descriptionEl.textContent = APP_CONFIG.description;
  }

  const appStoreLink = document.getElementById("app-store-link");
  if (appStoreLink) {
    appStoreLink.href = APP_CONFIG.appStoreUrl;
  }

  const googlePlayLink = document.getElementById("google-play-link");
  if (googlePlayLink) {
    googlePlayLink.href = APP_CONFIG.googlePlayUrl;
  }
}

function init() {
  renderConfig();

  const statusEl = document.getElementById("redirect-status");
  const storeLinks = document.querySelectorAll(".store-button");
  const platform = detectPlatform();

  let redirectTimerId = null;

  const cancelRedirect = () => {
    if (redirectTimerId !== null) {
      window.clearTimeout(redirectTimerId);
      redirectTimerId = null;
    }
  };

  // Allow immediate manual selection without waiting for the timer.
  storeLinks.forEach((link) => {
    link.addEventListener("click", cancelRedirect);
  });

  // If the user returns via browser back/bfcache, do not re-trigger an automatic redirect loop.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      cancelRedirect();
      if (statusEl) {
        statusEl.hidden = true;
      }
    }
  });

  if (!platform) {
    return;
  }

  const target =
    platform === "ios"
      ? { url: APP_CONFIG.appStoreUrl, label: "the App Store" }
      : { url: APP_CONFIG.googlePlayUrl, label: "Google Play" };

  if (statusEl) {
    statusEl.textContent = `Redirecting you to ${target.label}…`;
    statusEl.hidden = false;
  }

  redirectTimerId = window.setTimeout(() => {
    window.location.href = target.url;
  }, APP_CONFIG.redirectDelayMs);
}

init();
