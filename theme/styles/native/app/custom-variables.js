import { NativeModules, Platform } from "react-native";
import adjustFont from "../core/helpers/_functions/adjustfont";
import { setColorBasedOnBackground, setContrastScale } from "../core/helpers/_functions/convertcolors";

/*
==> You can find a copy of the core variables below. (From styles/native/core/variables.js)
==> You can freely change any value in this file.
==> DO NOT change the core variable file (or any other file in core), as that makes updating Atlas a lot harder in the future.
*/

//== Global variables
//## Variables to be used during styling
//-------------------------------------------------------------------------------------------------------------------//
// Brand Style
export const brand = {
    primary: "#0068B3",
    secondary: "#edf6fd",
    success: "#23c16b",
    warning: "#ffb323",
    danger: "#ff5247",
};

// Dark Mode - Inherits OS theme if possible
export const darkMode = false;

// Background Colors
const backgroundColor = darkMode ? "#000" : "#FFF";
const backgroundSecondaryContrast = darkMode ? 0.11 : 0.03;

export const background = {
    primary: backgroundColor,
    secondary: brand.secondary,
};

// Contrast (Gray) colors based on background.primary
export const contrast = {
    highest: setContrastScale(0.95, background.primary),
    higher: setContrastScale(0.8, background.primary),
    high: setContrastScale(0.65, background.primary),
    regular: setContrastScale(0.5, background.primary),
    low: setContrastScale(0.35, background.primary),
    lower: setContrastScale(0.2, background.primary),
    lowest: setContrastScale(0.05, background.primary),
};

// Border Style
export const border = {
    color: "#e3e5e5",
    width: 1,
    radius: 8,
};

// Font Styles
export const font = {
    size: adjustFont(14),
    sizeSmall: adjustFont(12),
    sizeLarge: adjustFont(18),
    sizeH1: adjustFont(32),
    sizeH2: adjustFont(26),
    sizeH3: adjustFont(24),
    sizeH4: adjustFont(18),
    sizeH5: adjustFont(14),
    sizeH6: adjustFont(12),
    color: "#090a0a",
    colorSecondary: "#72777a",
    headerColor: "#123c64",
    headerColorSecondary: "#0068b3",
    weightLight: "100",
    weightNormal: "normal",
    weightSemiBold: "600",
    weightBold: "bold",
    family: Platform.select({ ios: "System", android: "normal" }),
};

// Spacing
export const spacing = {
    smallest: 5,
    smaller: 10,
    small: 15,
    regular: 20,
    large: 25,
    larger: 30,
    largest: 40,
};

// Button Styles
export const button = {
    fontSize: font.sizeSmall,
    fontSizeIcon: font.size,
    fontSizeIconSmall: font.sizeSmall,
    fontSizeIconLarge: font.sizeLarge,
    borderRadius: border.radius,
    paddingVertical: spacing.small,
    paddingHorizontal: spacing.regular,

    header: {
        color: brand.primary,
        borderColor: "transparent",
        backgroundColor: "transparent",
        fontSize: font.size,
        fontSizeIcon: font.size,
        paddingVertical: 0,
        paddingHorizontal: 0,
    },
    primary: {
        color: "#FFF",
        borderColor: brand.primary,
        backgroundColor: brand.primary,
    },
    secondary: {
        color: "#123c64",
        borderColor: "#FFF",
        backgroundColor: "#FFF",
    },
    success: {
        color: "#FFF",
        borderColor: brand.success,
        backgroundColor: brand.success,
    },
    warning: {
        color: "#FFF",
        borderColor: brand.warning,
        backgroundColor: brand.warning,
    },
    danger: {
        color: "#FFF",
        borderColor: brand.danger,
        backgroundColor: brand.danger,
    },
};

//Input Styles
export const input = {
    // Colors
    color: font.headerColor,
    errorColor: brand.danger,
    labelColor: font.color,
    borderColor: border.color,
    backgroundColor: background.primary,
    disabledBackgroundColor: contrast.lowest,
    selectionColor: contrast.lower,
    placeholderTextColor: font.colorSecondary,
    underlineColorAndroid: "transparent",

    // Sizes
    fontSize: font.size,
    fontFamily: font.family,
    borderWidth: border.width,
    borderRadius: border.radius,

    // Alignment
    textAlign: "left",
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.small,
};

// Navigation Styles
export const navigation = {
    statusBar: {
        backgroundColor: "#FFF",
        barStyle: darkMode ? "light-content" : "dark-content",
    },
    topBar: {
        backgroundColor: "#FFF",
        backButtonColor: contrast.highest,
        titleColor: font.headerColor,
        titleFontSize: Platform.select({ android: font.sizeH4, ios: font.sizeH4 }),
    },
    bottomBar: {
        selectedTextColor: brand.primary,
        color: font.color,
        backgroundColor: "#FFF",
        fontSize: font.size,
        iconSize: font.sizeSmall,
    },
    progressOverlay: {
        color: brand.primary,
        activityIndicatorColor: "#FFF",
        backgroundColor: `rgba(0, 0, 0, 0.5)`,
        fontSize: font.size,
    },
};

// Listview Styles
export const listview = {
    border: {
        color: border.color,
        width: border.width,
    },
};

