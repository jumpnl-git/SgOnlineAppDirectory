import { Platform } from "react-native";
import { border, brand, font, spacing } from "./custom-variables";

export const landingPageLogo = {
    container: {
        height: 70
    },
    image: {
        height: 70,
        resizeMode: "contain"
    }
};


export const homePageImage = {
    container: {
        height: 200
    },
    image: {
        height: 200,
        resizeMode: "cover"
    }
};

export const navigationStyle = {
    bottomBar: {
        selectedIcon: {
            color: brand.primary
        },
        selectedText: {
            color: brand.primary,
        },
        container: {
            height: 65,
            alignItems: 'center'
        }
    }
};

export const textSecondary = {
    text: {
        color: font.colorSecondary
    }
};

export const TextHeading1 = {
    text: {
        fontWeight: font.weightBold,
        fontSize: font.sizeH1,
        fontFamily: font.family,
        lineHeight: 43,
        color: font.headerColor,

    },
};
export const TextHeading2 = {
    text: {
        fontWeight: font.weightBold,
        fontSize: font.sizeH2,
        fontFamily: font.family,
        lineHeight: font.sizeH2,
        color: font.headerColor,
    },
};
export const TextHeading3 = {
    text: {
        fontWeight: font.weightBold,
        fontSize: font.sizeH3,
        fontFamily: font.family,
        lineHeight: font.sizeH3,
        color: font.headerColor
    },
};
export const TextHeading4 = {
    text: {
        fontWeight: font.weightSemiBold,
        fontSize: font.sizeH4,
        fontFamily: font.family,
        lineHeight: font.sizeH4,
        color: font.headerColorSecondary
    },
};
export const TextHeading5 = {
    text: {
        fontWeight: font.weightBold,
        fontSize: font.sizeH5,
        fontFamily: font.family,
        lineHeight: font.sizeH5,
        color: font.headerColor
    },
};
export const TextHeading6 = {
    text: {
        fontWeight: font.weightSemiBold,
        fontSize: font.sizeH6,
        fontFamily: font.family,
        lineHeight: font.sizeH6,
    },
};

export const ActionButton = {
    container: {
        borderWidth: 0
    }
};

export const gdAlert = {
    container: {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#d3180c",
        backgroundColor: "#ffe5e5",
        paddingVertical: 16,
        paddingHorizontal: 8
    },
    text: {
        color: "#d3180c"
    }
};

export const Layout = {
    header: {
        container: {
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 0
        },
        backButtonText: {
            color: "#FFF",
        }
    }
};

export const TextBox = {
    label: {
        fontWeight: 'bold'
    }
};

export const DatePicker = {
    label: {
        fontWeight: 'bold'
    }
};

export const TextArea = {
    label: {
        fontWeight: 'bold'
    }
};

export const DropDown = {
    label: {
        fontWeight: 'bold'
    }
};

export const paddingContainer = {
    container: {
        paddingHorizontal: spacing.regular
    }
};

export const rightpaddingContainer = {
    container: {
        paddingRight: spacing.regular
    }
};

export const gdStepper = {
    container: {
        paddingVertical: 16
    }
};

export const gdStep = {
    container: {
        borderRadius: 5,
        padding: 5
    }
};

export const gdStepWithContent = {
    container: {
        borderRadius: 50,
        padding: 16
    }
};

export const gdStepTextActive = {
    text: {
        color: '#FFF'
    }
};

export const gdStepInactive = {
    container: {
        backgroundColor: brand.secondary,
    }
};

export const gdStepTextInactive = {
    text: {
        color: brand.primary
    }
};

export const gdStepActive = {
    container: {
        backgroundColor: brand.primary,
    }
};

export const gdStepWidth1 = { container: { width: "100%" } };
export const gdStepWidth2 = { container: { width: "48%" } };
export const gdStepWidth3 = { container: { width: "31%" } };
export const gdStepWidth4 = { container: { width: "23%" } };
export const gdStepWidth5 = { container: { width: "18%" } };

export const inputAction = {
    container: {
        paddingHorizontal: 16,
        height: 53,
        borderRadius: border.radius,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: spacing.small
    }
};

export const inputActionWithIcon = {
    container: {
        paddingLeft: 16,
        height: 53,
        borderRadius: border.radius,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: spacing.small
    }
};

export const inputActionIcon = {
    container: {
        paddingHorizontal: 16,
        paddingVertical: 16
    }
}

export const inputContainer = {
    container: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderRadius: border.radius,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: spacing.small
    }
};

export const inputActionBorder = {
    container: {
        borderColor: border.color,
        borderWidth: border.width,
    }
};

export const inputActionBorderRed = {
    container: {
        borderColor: brand.danger,
    }
};

export const placeHolder = {
    text: {
        color: font.colorSecondary
    }
};

export const inputContent = {
    text: {
        color: font.headerColor
    }
};

export const multiSelectDisabled = {
    container: {
        paddingVertical: 0,
        paddingHorizontal: 0,
        height: 53,
        width: 53,
        backgroundColor: brand.secondary,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center'
    }
};

export const multiSelectEnabled = {
    container: {
        paddingVertical: 0,
        paddingHorizontal: 0,
        height: 53,
        width: 53,
        backgroundColor: brand.primary,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center'
    }
};

export const multiSelectSelectedTag = {
    container: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        flexDirection: 'row',
        backgroundColor: brand.secondary
    }
}

export const closePageButton = {
    container: {
        paddingVertical: 0,
        paddingHorizontal: 0,
        backgroundColor: 'transparent'
    },
    icon: {
        size: 24
    }
};

export const image24 = {
    image: {
        width: 24,
        height: 24
    }
}

export const homeScreenTitleContainer = {
    container: {
        height: '35%',
    }
};

export const menuItem = {
    container: {
        paddingHorizontal: spacing.regular,
        paddingVertical: spacing.regular
    }
};

export const menuItemLink = {
    text: {
        color: font.headerColor
    }
};

export const fullWidth = {
    container: {
        width: '100%'
    }
};

export const dividerDot = {
    container: {
        width: 4,
        height: 4,
        marginLeft: 8,
        marginRight: 8,
        backgroundColor: brand.primary,
        borderRadius: 4
    }
};

export const editIcon = {
    image: {
        height: 24,
        width: 24
    }
}

export const locationSelectorContent = {
    container: {
        height: 50
    }
}

export const alertMelding = {
    container: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#cce5ff',
        borderBottomWidth: 1,
        borderColor: '#004085'
    },
    text: {
        color: '#004085'
    }
}

export const btnRadioUnchecked = {
    container: {
        backgroundColor: brand.secondary,
        borderWidth: 1,
        borderColor: brand.secondary
    },
    caption: {
        color: brand.primary
    }
}

export const btnRadioChecked = {
    container: {
        backgroundColor: brand.primary,
    },
    caption: {
        color: '#fff'
    }
}

export const loadingGif = {
    image: {
        width: 64,
        height: 64
    }
}

export const timelineHeader = {
    container: {
        width: 100,
    }
}

export const timelineItem = {
    container: {
        width: 100,
        height: 60,
        alignItems: 'center',
    }
}

export const timelineItemDivider = {
    container: {
        backgroundColor: brand.primary,
        flex: 1,
        width: 2,
    }
}

export const positionRelative = {
    container: {
        position: 'relative',

    }
}

export const clearText = {
    container: {
        position: 'absolute',
        padding: 8,
        right: 8
    }
}