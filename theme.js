const params = new URLSearchParams(window.location.search);

const selectedStyle = params.get("style") || "techno";

const availableStyles = [
    "techno",
    "vintage",
    "summer",
    "winter",
    "autumn"
];

const theme = availableStyles.includes(selectedStyle)
    ? selectedStyle
    : "techno";

const themeLink = document.getElementById("theme-stylesheet");

themeLink.href = `themes/${theme}.css`;

document.body.classList.add(`theme-${theme}`);
