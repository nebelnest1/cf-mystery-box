var prizeImgElements = document.querySelectorAll(".main-prize");
prizeImgElements.forEach((el) => {
    el.setAttribute("src", `./assets/images/prizes/${APP_CONFIG.prizeImg || "mystery_box"}.webp`);
});