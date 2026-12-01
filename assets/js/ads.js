/**
 * BuildMath.site AdSense Integration Layer
 * - Remains strictly disabled unless config.adsEnabled === true AND valid non-placeholder IDs are provided.
 * - Prevents TagError on mobile/hidden slots (e.g., .mn-ad-zone--sidebar below 960px).
 * - Respects Consent Mode v2 & optional strict opt-in gating.
 * - Never renders fake ads or interferes with calculator usability.
 */
(function () {
  const cfg = window.BuildMathConfig || {};
  let scriptRequested = false;

  function isValidPublisherId(id) {
    return typeof id === "string" && /^ca-pub-\d{10,}$/.test(id.trim());
  }

  function isValidSlotId(id) {
    return typeof id === "string" && /^\d{6,}$/.test(id.trim());
  }

  function disableAllZones() {
    document.querySelectorAll(".mn-ad-zone").forEach((zone) => {
      zone.setAttribute("data-ad-state", "disabled");
      zone.hidden = true;
    });
  }

  function canServeAds() {
    if (!cfg.adsEnabled) return false;
    if (!isValidPublisherId(cfg.adsensePublisherId)) return false;

    const consentCfg = cfg.consent || {};
    const consent = window.BuildMathConsent ? window.BuildMathConsent.getState() : null;
    if (consentCfg.requireExplicitConsentForAnyAds) {
      if (!consent || !consent.decided) return false;
    }
    return true;
  }

  function loadAdSenseScript() {
    if (
      scriptRequested ||
      document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
    ) {
      scriptRequested = true;
      return;
    }
    scriptRequested = true;

    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src =
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
      encodeURIComponent(cfg.adsensePublisherId.trim());
    script.onerror = function () {
      disableAllZones();
    };
    document.head.appendChild(script);
  }

  function isSidebarHiddenViewport(zone) {
    if (!zone.classList.contains("mn-ad-zone--sidebar")) return false;
    return window.matchMedia && window.matchMedia("(max-width: 959px)").matches;
  }

  function activateConfiguredSlots() {
    if (!canServeAds()) {
      disableAllZones();
      return;
    }

    const consentCfg = cfg.consent || {};
    const consent = window.BuildMathConsent ? window.BuildMathConsent.getState() : { advertising: false };
    window.adsbygoogle = window.adsbygoogle || [];
    if (consentCfg.requireConsentForPersonalizedAds !== false && (!consent || !consent.advertising)) {
      window.adsbygoogle.requestNonPersonalizedAds = 1;
    } else {
      window.adsbygoogle.requestNonPersonalizedAds = 0;
    }

    let activeCount = 0;
    document.querySelectorAll(".mn-ad-zone[data-ad-slot-key]").forEach((zone) => {
      const key = zone.getAttribute("data-ad-slot-key");
      const slotId = cfg.adSlots ? cfg.adSlots[key] : "";
      const inner = zone.querySelector(".mn-ad-inner");

      if (!isValidSlotId(slotId) || !inner || isSidebarHiddenViewport(zone)) {
        zone.setAttribute("data-ad-state", "disabled");
        zone.hidden = true;
        return;
      }

      if (zone.getAttribute("data-ad-state") === "active") return;

      zone.hidden = false;
      if (window.getComputedStyle(zone).display === "none") {
        zone.setAttribute("data-ad-state", "disabled");
        zone.hidden = true;
        return;
      }

      inner.innerHTML = "";
      const ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.style.width = "100%";
      ins.setAttribute("data-ad-client", cfg.adsensePublisherId.trim());
      ins.setAttribute("data-ad-slot", slotId.trim());
      ins.setAttribute("data-ad-format", zone.getAttribute("data-ad-format") || "auto");
      ins.setAttribute("data-full-width-responsive", "true");
      inner.appendChild(ins);

      zone.setAttribute("data-ad-state", "active");
      activeCount += 1;

      try {
        window.adsbygoogle.push({});
      } catch {
        zone.setAttribute("data-ad-state", "disabled");
        zone.hidden = true;
      }
    });

    if (activeCount > 0) {
      loadAdSenseScript();
    }
  }

  document.addEventListener("DOMContentLoaded", activateConfiguredSlots);
  window.addEventListener("bm:consent-updated", activateConfiguredSlots);
  window.addEventListener("mn:consent-updated", activateConfiguredSlots);
})();
