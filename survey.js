// This file (survey.js) is responsible for generating the survey.
// Based on this data, JavaScript code dynamically renders the survey on the landing page.
// Each object in the array represents a single question in the survey.
// All text-related values must be keys from the translation files in the "locales" folder (not plain text).
var SURVEY_JS = [
  {
    // Key for the question text itself (from "locales" translations).
    "question": "are_you_over_20_years_old",
    // An array of answer options. Each object represents an answer button.
    "answers": [
      {
        "text": "no",
        "exit": "ageExit"
      },
      {
        // Key for the answer button text (from "locales" translations).
        "text": "yes",
        // The "exit" value determines what happens when the button is clicked.
        // This should match a key in the APP_CONFIG variable defined in index.html.
        // Use "nextStep" to proceed to the next question.
        // Use "spin" to spin to the wheel.
        "exit": "spin"
      }
    ]
  }
]
