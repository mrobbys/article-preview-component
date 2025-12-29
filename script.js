// Config & Constants
const CLASSES = {
    // footer
    footerBgDark: "bg-dark-grayish-blue",

    // visibility states
    hidden: ["opacity-0", "scale-85"],
    visible: ["opacity-100", "scale-100"],

    // button styles
    buttonLight: ["bg-light-grayish-blue", "text-desaturated-dark-blue"],
    buttonDark: ["bg-desaturated-dark-blue", "text-light-grayish-blue"],
};

const BREAKPOINTS = {
    desktop: "(min-width: 1024px)",
};

// Element HTML DOM
const elements = {
    footer: document.getElementById("footer"),
    authorInfo: document.getElementById("author-info"),
    shareContainerMobile: document.getElementById("share-container-mobile"),
    shareContainerDesktop: document.getElementById("share-container-desktop"),
    shareButton: document.getElementById("share-button"),
    shareBtnIcon: document.getElementById("share-btn-icon"),
};

// destructuring elements
const { footer, authorInfo, shareContainerMobile, shareContainerDesktop, shareButton, shareBtnIcon } = elements;

// State
let isShareOpen = false;
const mediaQuery = window.matchMedia(BREAKPOINTS.desktop);

/**
 * Toggle multiple classes on an element
 * @param {HTMLElement} element - The target HTML element
 * @param {string[]} classesToRemove  - Classes to remove
 * @param {string[]} classesToAdd - Classes to add
 */
function toggleClasses(element, classesToRemove, classesToAdd) {
    if (classesToRemove.length) element.classList.remove(...classesToRemove);
    if (classesToAdd.length) element.classList.add(...classesToAdd);
}

/**
 * Update element visibility
 * @param {HTMLElement} element - The target HTML element
 * @param {boolean} show - true to show, false to hide
 */
function setVisibility(element, show) {
    if (show) {
        element.classList.remove(...CLASSES.hidden);
        element.classList.add(...CLASSES.visible);
        element.classList.remove("pointer-events-none");
    } else {
        element.classList.remove(...CLASSES.visible);
        element.classList.add(...CLASSES.hidden);
        element.classList.add("pointer-events-none");
    }
}

/**
 * Update UI for mobile view
 */
function updateMobileUI() {
    if (isShareOpen) {
        footer.classList.add(CLASSES.footerBgDark);
        setVisibility(authorInfo, false);
        setVisibility(shareContainerMobile, true);
    } else {
        footer.classList.remove(CLASSES.footerBgDark);
        setVisibility(authorInfo, true);
        setVisibility(shareContainerMobile, false);
    }
}

/**
 * Update UI for desktop view
 */
function updateDesktopUI() {
    setVisibility(shareContainerDesktop, isShareOpen);
}

/**
 * Update share button styles
 */
function updateButtonStyles() {
    if (isShareOpen) {
        toggleClasses(shareButton, CLASSES.buttonLight, CLASSES.buttonDark);
        toggleClasses(shareBtnIcon, [CLASSES.buttonLight[1]], [CLASSES.buttonDark[1]]);
        // toggleClasses(shareBtnIcon, ["text-desaturated-dark-blue"], ["text-light-grayish-blue"]);
    } else {
        toggleClasses(shareButton, CLASSES.buttonDark, CLASSES.buttonLight);
        toggleClasses(shareBtnIcon, [CLASSES.buttonDark[1]], [CLASSES.buttonLight[1]]);
        // toggleClasses(shareBtnIcon, ["text-light-grayish-blue"], ["text-desaturated-dark-blue"]);
    }
}

/**
 * Main function update UI
 */
function updateUI() {
    const isDesktop = mediaQuery.matches;

    if (isDesktop) {
        updateDesktopUI();
        footer.classList.remove(CLASSES.footerBgDark);
        setVisibility(authorInfo, true);
        setVisibility(shareContainerMobile, false);
    } else {
        updateMobileUI();
        setVisibility(shareContainerDesktop, false);
    }

    updateButtonStyles();
}

/**
 * Toggle share state
 */
function toggleShare() {
    isShareOpen = !isShareOpen;
    updateUI();
}

/**
 *
 */
function handleClickOutside(e) {
    const isClickInside =
        shareButton.contains(e.target) ||
        shareContainerDesktop?.contains(e.target) ||
        shareContainerMobile?.contains(e.target);

    if (isShareOpen && !isClickInside) {
        isShareOpen = false;
        updateUI();
    }
}

/**
 * Init event listeners
 */
function initEventListeners() {
    shareButton.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleShare();
    });

    document.addEventListener("click", handleClickOutside);

    mediaQuery.addEventListener("change", () => {
        isShareOpen = false;
        updateUI();
    });
}

/**
 * Initialization
 */
function init() {
    initEventListeners();
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    init();
});
