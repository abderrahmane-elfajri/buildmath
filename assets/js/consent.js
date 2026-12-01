/**
 * BuildMath.site Consent & Analytics Manager
 * Non-deceptive consent controls with equal prominence for Accept, Reject, and Manage.
 * Loads GA4 only when a valid Measurement ID is configured AND analytics consent is granted.
 */
(function () {
  const cfg = window.BuildMathConfig || {};
  const storageKey = (cfg.consent && cfg.consent.storageKey) || "bm_consent_v1";
  let gaLoaded = false;

  const defaultState = {
    decided: false,
    essential: true,
    analytics: false,
    advertising: false,
    updatedAt: null
  };

  function readState() {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        decided: Boolean(parsed.decided),
        essential: true,
        analytics: Boolean(parsed.analytics),
        advertising: Boolean(parsed.advertising),
        updatedAt: parsed.updatedAt || null
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState(next) {
    const state = {
      decided: true,
      essential: true,
      analytics: Boolean(next.analytics),
      advertising: Boolean(next.advertising),
      updatedAt: new Date().toISOString()
    };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage failures in private browsing modes
    }
    applyConsentState(state);
    window.dispatchEvent(new CustomEvent("bm:consent-updated", { detail: state }));
    window.dispatchEvent(new CustomEvent("mn:consent-updated", { detail: state }));
    return state;
  }

  function isValidGa4Id(id) {
    return typeof id === "string" && /^G-[A-Z0-9]{6,}$/i.test(id.trim()) && !/X{4,}/.test(id);
  }

  function maybeLoadGa4(state) {
    if (gaLoaded) return;
    if (!isValidGa4Id(cfg.ga4MeasurementId)) return;
    if (cfg.consent && cfg.consent.requireConsentForAnalytics && !state.analytics) return;

    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", cfg.ga4MeasurementId.trim(), {
      anonymize_ip: true
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4MeasurementId.trim());
    document.head.appendChild(script);
  }

  function syncUiInputs(state) {
    const analyticsCheck = document.getElementById("mn-consent-analytics");
    const adsCheck = document.getElementById("mn-consent-ads");
    if (analyticsCheck) analyticsCheck.checked = Boolean(state.analytics);
    if (adsCheck) adsCheck.checked = Boolean(state.advertising);

    const statusBox = document.getElementById("mn-consent-status");
    if (statusBox) {
      const rawMsg = state.decided
        ? `Saved preferences — Essential: Active | Analytics: ${state.analytics ? "Enabled" : "Disabled"} | Advertising: ${state.advertising ? "Enabled" : "Disabled"}`
        : "No non-essential cookies are active yet. Choose your preferences below.";
      statusBox.textContent = window.BuildMathI18n ? window.BuildMathI18n.translateDynamic(rawMsg) : rawMsg;
    }
  }

  function syncGoogleConsentMode(state, isInitial = false) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    const payload = {
      ad_storage: state.advertising ? "granted" : "denied",
      ad_user_data: state.advertising ? "granted" : "denied",
      ad_personalization: state.advertising ? "granted" : "denied",
      analytics_storage: state.analytics ? "granted" : "denied"
    };
    if (isInitial) {
      window.gtag("consent", "default", { ...payload, wait_for_update: 500 });
    } else {
      window.gtag("consent", "update", payload);
    }
  }

  function applyConsentState(state, isInitial = false) {
    syncGoogleConsentMode(state, isInitial);
    syncUiInputs(state);
    maybeLoadGa4(state);
  }

  function showBannerIfNeeded(state) {
    const banner = document.getElementById("mn-consent-banner");
    if (!banner) return;
    if (cfg.consent && cfg.consent.eeaCmpManaged) {
      banner.hidden = true;
      return;
    }
    banner.hidden = Boolean(state.decided);
  }

  let lastFocusedTrigger = null;

  function openPreferencesModal() {
    const modal = document.getElementById("mn-consent-modal");
    if (!modal) return;
    lastFocusedTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    syncUiInputs(readState());
    modal.hidden = false;
    const firstBtn = modal.querySelector("input[type='checkbox']:not(:disabled), button");
    if (firstBtn) firstBtn.focus();
  }

  function closePreferencesModal() {
    const modal = document.getElementById("mn-consent-modal");
    if (modal) modal.hidden = true;
    if (lastFocusedTrigger && document.contains(lastFocusedTrigger)) {
      lastFocusedTrigger.focus();
    }
    lastFocusedTrigger = null;
  }

  function bindUi() {
    const banner = document.getElementById("mn-consent-banner");
    const modal = document.getElementById("mn-consent-modal");

    document.querySelectorAll("[data-consent-accept]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveState({ analytics: true, advertising: true });
        if (banner) banner.hidden = true;
        closePreferencesModal();
      });
    });

    document.querySelectorAll("[data-consent-reject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveState({ analytics: false, advertising: false });
        if (banner) banner.hidden = true;
        closePreferencesModal();
      });
    });

    document.querySelectorAll("[data-consent-manage]").forEach((btn) => {
      btn.addEventListener("click", openPreferencesModal);
    });

    document.querySelectorAll("[data-consent-close]").forEach((btn) => {
      btn.addEventListener("click", closePreferencesModal);
    });

    document.querySelectorAll("[data-consent-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const analyticsCheck = document.getElementById("mn-consent-analytics");
        const adsCheck = document.getElementById("mn-consent-ads");
        saveState({
          analytics: analyticsCheck ? analyticsCheck.checked : false,
          advertising: adsCheck ? adsCheck.checked : false
        });
        if (banner) banner.hidden = true;
        closePreferencesModal();
      });
    });

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closePreferencesModal();
      });
      document.addEventListener("keydown", (e) => {
        if (modal.hidden) return;
        if (e.key === "Escape") {
          closePreferencesModal();
          return;
        }
        if (e.key === "Tab") {
          const focusable = Array.from(
            modal.querySelectorAll("button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])")
          ).filter((el) => el.offsetParent !== null);
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const state = readState();
    bindUi();
    applyConsentState(state, true);
    showBannerIfNeeded(state);
  });

  window.addEventListener("bm:lang-changed", () => {
    syncUiInputs(readState());
  });

  window.BuildMathConsent = {
    getState: readState,
    saveState,
    openPreferences: openPreferencesModal
  };
})();
