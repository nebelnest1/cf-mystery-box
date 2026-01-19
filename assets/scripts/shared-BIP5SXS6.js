import {
    getCurrentLanguage
} from "./shared-O2PRP3GE.js";
var getIntlDateTimeFormat = (type = "date") => {
    const date = new Date();
    const options = type === "date" ? {
        year: "numeric",
        month: "long",
        day: "numeric"
    } : {
        weekday: "long"
    };
    const lang = getCurrentLanguage();
    try {
        return new Intl.DateTimeFormat(lang, options).format(date);
    } catch (error) {
        if (error instanceof Error && window.syncMetric) {
            window.syncMetric({
                event: "error",
                errorMessage: error.message,
                errorType: "CUSTOM",
                errorSubType: "GetIntlDateTimeFormat"
            });
        }
        return new Intl.DateTimeFormat("en", options).format(date);
    }
};

export {
    getIntlDateTimeFormat
};