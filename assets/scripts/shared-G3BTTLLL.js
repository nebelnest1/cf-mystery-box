import {
    getCurrentLanguage
} from "./shared-O2PRP3GE.js";
var translationsCache = {};
var getTranslations = async (loadFallbackTranslation2) => {
    const lang = getCurrentLanguage();
    if (!translationsCache[lang]) {
        translationsCache[lang] = (async () => {
            try {
                const response = await fetch(`./locales/${lang}.json`);
                return await response.json();
            } catch (error) {
                if (error instanceof Error && window.syncMetric) {
                    window.syncMetric({
                        event: "error",
                        errorMessage: error.message,
                        errorType: "CUSTOM",
                        errorSubType: "GetTranslations"
                    });
                }
                return await loadFallbackTranslation2();
            }
        })();
    }
    return translationsCache[lang];
};
var loadFallbackTranslation = async () => {
    return await import("./shared-HVAMBA7M.js").then((m) => m.default);
};

export {
    getTranslations,
    loadFallbackTranslation
};