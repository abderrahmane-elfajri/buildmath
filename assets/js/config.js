/**
 * BuildMath.site Central Configuration
 * Replace empty strings with your verified production IDs when deploying.
 * Analytics and AdSense scripts remain strictly inactive until valid IDs are provided.
 */
window.BuildMathConfig = Object.freeze({
  brandName: "BuildMath.site",
  tagline: "Measure Smarter. Build Better.",
  siteUrl: "https://buildmath.site",
  contactEmail: "hello@buildmath.site",
  // Optional form endpoint (e.g. Formspree or Cloudflare Worker). Leave empty to use mailto/client guidance.
  contactEndpoint: "",

  // Google Analytics 4: supply your verified Measurement ID (format: "G-XXXXXXXXXX")
  ga4MeasurementId: "",

  // Google Search Console: set your HTML meta verification token inside page <head> or DNS TXT record
  gscVerificationNote: "Configure via DNS TXT or meta tag when domain is live.",

  // Google AdSense: remains disabled until site is approved and numeric slot IDs are configured
  adsEnabled: false,
  adsensePublisherId: "ca-pub-6752564026312576", // format: "ca-pub-XXXXXXXXXXXXXXXX"
  adSlots: {
    homeTop: "",
    homeBottom: "",
    directoryBottom: "",
    categoryBottom: "",
    calculatorBottom: "",
    calculatorSidebar: "",
    calculatorEnd: "",
    guideTop: "",
    guideMid: "",
    guideMid2: "",
    guideSidebar: "",
    guideBottom: ""
  },

  // Consent settings: set eeaCmpManaged to true when using a Google-certified TCF v2.2 CMP in EEA/UK
  consent: {
    storageKey: "bm_consent_v1",
    eeaCmpManaged: false,
    requireConsentForAnalytics: true,
    requireConsentForPersonalizedAds: true,
    requireExplicitConsentForAnyAds: false
  }
});
