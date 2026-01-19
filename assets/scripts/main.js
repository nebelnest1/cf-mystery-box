import {
    makeExit
} from "./shared-HVIKRAJP.js";
import {
    parseConfig
} from "./shared-JTAB4EAH.js";
import {
    getTranslations,
    loadFallbackTranslation
} from "./shared-G3BTTLLL.js";
import "./shared-O2PRP3GE.js";
import "./shared-MD6W23H5.js";
var CURRENT_QUESTION_KEY = "step";

function removeUrlParameter(paramKey) {
    const url = window.location.href;
    const r = new URL(url);
    r.searchParams.delete(paramKey);
    const newUrl = r.href;
    window.history.replaceState(window.history.state, "", newUrl);
}
var getCurrentStepFromURL = (key = CURRENT_QUESTION_KEY, shouldDeleteKey = true) => {
    const url = new URL(window.location.href);
    const step = url.searchParams.get(key);
    if (shouldDeleteKey) removeUrlParameter(key);
    return step;
};
var getTranslation = (translations, key, defaultValue = "No data") => {
    if (!key || !translations[key]) {
        console.warn(`Translation for key "${key}" not found`);
        return defaultValue;
    }
    return translations[key];
};
var tabUnderClick = async (config, newTabParamValue, key = CURRENT_QUESTION_KEY) => {
    const newTab = new URL(window.location.href);
    newTab.searchParams.append(key, newTabParamValue.toString());
    makeExit({
            ...config,
            tabUnderClick: {
                ...config.tabUnderClick,
                newTab: {
                    url: newTab.toString()
                }
            }
        },
        "tabUnderClick"
    );
};
var handleSurveyStep = ({
    actionType,
    config,
    onNextStep,
    onProgressStart,
    nextStepNumber,
    customActions
}) => {
    if (!config || !actionType) return;
    const DEFAULT_ACTIONS = {
        nextStep: onNextStep,
        progress: onProgressStart,
        tabUnderClick: () => {
            onNextStep == null ? void 0 : onNextStep();
            tabUnderClick(config, nextStepNumber);
        },
        ...customActions
    };
    let handler = actionType in DEFAULT_ACTIONS ? DEFAULT_ACTIONS[actionType] : void 0;
    if (!handler) {
        handler = () => {
            var _a;
            onNextStep == null ? void 0 : onNextStep();
            (_a = makeExit) == null ? void 0 : _a(config, actionType);
        };
    }
    handler();
};
var readSurveyConfig = async () => {
    const surveyConfig = SURVEY_JS;
    if (!(surveyConfig == null ? void 0 : surveyConfig.length)) {
        document.body.innerHTML = `
            <p style="width:100vw;height:100vh;display:flex;justify-content:center;align-items: center;">LANDING CAN'T BE RENDERED. \u{1F514} PLEASE CREATE AND FILL survey.js FILE IN ROOT FOLDER</p>
        `;
        return void 0;
    }
    return surveyConfig;
};
var getNextSpinResult = ({
    startDegree,
    rotations,
    outcome
}) => {
    const fullRotations = 360 * rotations;
    let nextDegree = outcome;
    if (nextDegree < startDegree % 360) {
        nextDegree += 360;
    }
    return startDegree + (nextDegree - startDegree % 360) + fullRotations;
};
var DEFAULT_DURATION = 5;
var DEFAULT_ROTATIONS = 7;
var DEFAULT_START_DEGREE = 0;
var spinWheel = (outcome) => {
    const wheel = document.querySelector(".wheel__wrapper");
    const newEndDegree = getNextSpinResult({
        startDegree: DEFAULT_START_DEGREE,
        rotations: DEFAULT_ROTATIONS,
        outcome
    });
    setTimeout(() => {
        wheel.style.animationPlayState = "running";
        wheel.style.transition = "none";
        wheel.style.transform = `rotate(${DEFAULT_START_DEGREE}deg)`;
        wheel.style.transition = `transform ${DEFAULT_DURATION}s ease-in-out`;
        wheel.style.transform = `rotate(${newEndDegree}deg)`;
        wheel.style.animationPlayState = "paused";
    }, 0);
    return new Promise((resolve) => {
        setTimeout(() => resolve(true), DEFAULT_DURATION * 1e3);
    });
};
var showWheel = (position) => {
    const survey = document.querySelector(".survey-container");
    survey.style.display = "none";
    const wheel = document.querySelector(".wheel");
    const wheelWrapper = document.querySelector(".wheel__wrapper");
    wheel.style.display = "flex";
    wheelWrapper.style.transform = `rotate(${position}deg)`;
};
var SURVEY_SELECTORS = {
    step: "#step",
    stepContainer: ".step",
    surveyContainer: ".survey-container",
    stepQuestion: ".step__question",
    stepAnswers: ".step__answers",
    answerTemplate: "#button",
    answerLink: "button",
    stepFinalClass: "step__final",
    currentClass: "current",
    modalFirst: "#modal-first",
    modalCongrats: "#modal-congrats",
    modalTry: "#modal-try"
};
var ATTEMPT_URL_KEY = "currentAttempt";
var confetti = document.querySelector(".confetti");
(async () => {
    const survey = await readSurveyConfig();
    const config = parseConfig(APP_CONFIG);
    console.log(config);
    if (!survey || !config) return;
    const stepFromUrl = getCurrentStepFromURL(CURRENT_QUESTION_KEY, false);
    const generateSurvey = async () => {
        const surveyStepNodes = [];
        const surveyContainer = document.querySelector(SURVEY_SELECTORS.surveyContainer);
        const getCurrentStep = () => {
            return survey.length - surveyStepNodes.length;
        };
        const nextStep = () => {
            if (surveyStepNodes.length) {
                const stepCurrent = survey.length - surveyStepNodes.length;
                let currentElement = surveyStepNodes.shift();
                if (stepFromUrl) {
                    const targetStep = Number(stepFromUrl);
                    if (targetStep > stepCurrent) {
                        for (let i = 0; i < targetStep - stepCurrent - 1; i++) {
                            currentElement = surveyStepNodes.shift();
                        }
                    }
                }
                surveyContainer.innerHTML = "";
                surveyContainer.append(currentElement);
            }
        };
        if (survey && survey.length) {
            const templateNode = document.querySelector(SURVEY_SELECTORS.step);
            const translations = await getTranslations(loadFallbackTranslation);
            survey.forEach((question, ind) => {
                var _a;
                const clone = document.importNode(templateNode.content, true);
                const questionNode = clone.querySelector(SURVEY_SELECTORS.stepQuestion);
                const answersContainerNode = clone.querySelector(
                    SURVEY_SELECTORS.stepAnswers
                );
                questionNode.textContent = getTranslation(translations, question.question, "");
                if (!((_a = question.answers) == null ? void 0 : _a.length))
                    return console.error("No answers in some option of survey.js");
                if (ind === survey.length - 1) {
                    clone.querySelector(SURVEY_SELECTORS.stepContainer).classList.add(SURVEY_SELECTORS.stepFinalClass);
                }
                question.answers.forEach((answer) => {
                    const answerNode = document.querySelector(
                        SURVEY_SELECTORS.answerTemplate
                    );
                    if (!answer.text) console.error("Some question answer missed text field in survey.js");
                    const answerCloneNode = document.importNode(answerNode.content, true);
                    const link = answerCloneNode.querySelector(SURVEY_SELECTORS.answerLink);
                    link.textContent = getTranslation(translations, answer.text, "");
                    answersContainerNode.append(answerCloneNode);
                    const {
                        exit: actionType
                    } = answer;
                    link.addEventListener("click", (evt) => {
                        evt.preventDefault();
                        handleSurveyStep({
                            config,
                            actionType,
                            nextStepNumber: getCurrentStep() + 1,
                            onNextStep: nextStep,
                            customActions: {
                                spin: async () => {
                                    confetti.style.display = "none";
                                    showWheel(DEFAULT_START_DEGREE);
                                    await spinWheel(30);
                                    removeUrlParameter(CURRENT_QUESTION_KEY);
                                    const currentUrl = new URL(window.location.href);
                                    currentUrl.searchParams.set(ATTEMPT_URL_KEY, "2");
                                    window.history.pushState({}, "", currentUrl.toString());
                                    openModal("try", async () => {
                                        await spinWheel(150 + 360 * 5);
                                        openModal("congrats", () => {
                                            makeExit(config, "mainExit");
                                        });
                                    });
                                }
                            }
                        });
                    });
                });
                surveyStepNodes.push(clone);
            });
            nextStep();
        }
    };
    const showConfetti = () => {
        confetti.style.display = "block";
        setTimeout(() => {
            confetti.style.display = "none";
        }, 3e3);
    };
    const attemptFromURL = getCurrentStepFromURL(ATTEMPT_URL_KEY, false);
    const openModal = (modalType, onClick) => {
        const modalSelectors = {
            first: SURVEY_SELECTORS.modalFirst,
            try: SURVEY_SELECTORS.modalTry,
            congrats: SURVEY_SELECTORS.modalCongrats
        };
        const modal = document.querySelector(modalSelectors[modalType]);
        const overlay = modal.querySelector(".overlay");
        const modalClose = modal.querySelector(".modal__close");
        const modalBtn = modal.querySelector(".modal__action-btn");
        const closeModal = (e) => {
            e.stopPropagation();
            modal.style.display = "none";
            onClick();
        };
        overlay.addEventListener("click", closeModal);
        modalClose.addEventListener("click", closeModal);
        modalBtn.addEventListener("click", closeModal);
        modal.style.display = "flex";
    };
    if (attemptFromURL === "2") {
        showWheel(30);
        openModal("try", async () => {
            await spinWheel(150);
            openModal("congrats", () => {
                makeExit(config, "mainExit");
            });
        });
    } else {
        showConfetti();
    }
    if (!stepFromUrl && !attemptFromURL) {
        openModal("first", () => {
            tabUnderClick(config, "1");
        });
    }
    if (!attemptFromURL) {
        generateSurvey();
    }
})();