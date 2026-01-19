import {
    getTranslations,
    loadFallbackTranslation
} from "./shared-G3BTTLLL.js";
import {
    getIntlDateTimeFormat
} from "./shared-BIP5SXS6.js";
import {
    getCurrentLanguage
} from "./shared-O2PRP3GE.js";
import "./shared-MD6W23H5.js";
var translateElements = async (loadFallbackTranslation2, macroses) => {
    const lang = getCurrentLanguage();
    document.documentElement.setAttribute("lang", lang);
    if (["ar", "he", "fa", "ur", "az", "ku", "ff", "dv"].includes(lang)) {
        document.documentElement.setAttribute("dir", "rtl");
    }
    const translations = await getTranslations(loadFallbackTranslation2);
    const nonTranslatedKeys = [];
    Object.entries(translations).forEach((translation) => {
        const key = translation[0];
        let value = translation[1];
        const macros = macroses == null ? void 0 : macroses[key];
        value = macros ? value.replaceAll(macros.macros, macros.macrosValue) : value;
        const elementToTranslate = document.querySelectorAll(
            `[data-translate="${key}"]`
        );
        if (elementToTranslate == null ? void 0 : elementToTranslate.length) {
            elementToTranslate.forEach((element) => {
                if (element) {
                    const useHTML = element.hasAttribute("data-translate-html");
                    if (useHTML) {
                        element.innerHTML = value;
                    } else {
                        if (!element.childNodes.length) element.textContent = value;
                        element.childNodes.forEach((node) => {
                            if (node.nodeType === Node.TEXT_NODE) {
                                node.nodeValue = value;
                            }
                        });
                    }
                }
            });
            return;
        }
        nonTranslatedKeys.push(key);
    });
    if (nonTranslatedKeys.length) {
        console.warn(
            `Some keys from locales folder weren't used for translation when loading the landing page for the first time:`,
            nonTranslatedKeys.join(", ")
        );
    }
};
translateElements(loadFallbackTranslation, {
    in_this_day_200_users_invited_to_take_a_short_survey: {
        macros: "{day}",
        macrosValue: getIntlDateTimeFormat("weekday")
    },
    one_of_200_lucky_people_invited: {
        macros: "{offer_name}",
        macrosValue: APP_CONFIG.prizeName || "prize"
    }
});