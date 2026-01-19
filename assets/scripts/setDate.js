import {
    getIntlDateTimeFormat
} from "./shared-BIP5SXS6.js";
import "./shared-O2PRP3GE.js";
import "./shared-MD6W23H5.js";
var dateHeaderEl = document.querySelector(".header__date");
var dateEl = document.querySelector(".survey__date");
var currentDate = getIntlDateTimeFormat();
dateEl.textContent = currentDate;
dateHeaderEl.textContent = currentDate;