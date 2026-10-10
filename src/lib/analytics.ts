export const GA_MEASUREMENT_ID = "G-BFY0WVV01T";
export const CONSENT_STORAGE_KEY = "yan-analytics-consent";
export const OPEN_CONSENT_EVENT = "yan:open-consent";

// Countries where analytics cookies need opt-in consent: EEA, UK and Switzerland.
// Google applies these defaults from the visitor's IP, so this works on a static host.
export const CONSENT_REQUIRED_REGIONS = [
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
    "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
    "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

const EUROPEAN_ATLANTIC_TIMEZONES = [
    "Atlantic/Azores",
    "Atlantic/Canary",
    "Atlantic/Faroe",
    "Atlantic/Madeira",
    "Atlantic/Reykjavik",
];

export type ConsentChoice = "granted" | "denied";

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

// Runs before gtag.js loads so no analytics cookie is set until consent is resolved.
export function getGtagInitScript(): string {
    const deniedAds = {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
    };

    return `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'default', ${JSON.stringify({
            ...deniedAds,
            analytics_storage: "denied",
            region: CONSENT_REQUIRED_REGIONS,
        })});
        gtag('consent', 'default', ${JSON.stringify({
            ...deniedAds,
            analytics_storage: "granted",
        })});
        try {
            var choice = localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});
            if (choice === 'granted' || choice === 'denied') {
                gtag('consent', 'update', { analytics_storage: choice });
            }
        } catch (e) {}
        gtag('js', new Date());
        gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)});
    `;
}

export function getStoredConsent(): ConsentChoice | null {
    try {
        const value = localStorage.getItem(CONSENT_STORAGE_KEY);
        return value === "granted" || value === "denied" ? value : null;
    } catch {
        return null;
    }
}

export function saveConsent(choice: ConsentChoice) {
    try {
        localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
        // Storage can be blocked; the choice still applies for this page view.
    }

    window.gtag?.("consent", "update", { analytics_storage: choice });

    if (choice === "denied") {
        clearAnalyticsCookies();
    }
}

function clearAnalyticsCookies() {
    const domainParts = window.location.hostname.split(".");
    const domains = domainParts.map((_, i) => domainParts.slice(i).join("."));

    document.cookie.split(";").forEach((cookie) => {
        const name = cookie.split("=")[0].trim();
        if (!name.startsWith("_ga")) return;

        const expired = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        document.cookie = expired;
        domains.forEach((domain) => {
            document.cookie = `${expired}; domain=.${domain}`;
        });
    });
}

// A static export has no server-side geo lookup, so the banner uses the browser's
// timezone. Visitors it misses are still covered by Google's region-based default.
export function isLikelyConsentRegion(): boolean {
    try {
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
        return (
            timeZone.startsWith("Europe/") ||
            EUROPEAN_ATLANTIC_TIMEZONES.includes(timeZone)
        );
    } catch {
        return false;
    }
}

export function openConsentSettings() {
    window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
