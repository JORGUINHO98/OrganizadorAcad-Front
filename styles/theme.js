export const colors = {
    primary: "#2F80ED",
    primaryDark: "#1B63C9",
    primaryLight: "#E8F1FD",

    background: "#F5F8FC",
    surface: "#FFFFFF",
    surfaceAlt: "#F1F4F9",

    text: "#1A1D29",
    textMuted: "#6B7280",
    textLight: "#9AA1AE",
    textInverse: "#FFFFFF",

    border: "#E3E8F0",

    success: "#2ECC71",
    successBg: "#E8FBEF",
    warning: "#F5A623",
    warningBg: "#FFF5E5",
    danger: "#EB5757",
    dangerBg: "#FDEAEA",

    priorityAlta: "#EB5757",
    priorityAltaBg: "#FDEAEA",
    priorityMedia: "#F5A623",
    priorityMediaBg: "#FFF5E5",
    priorityBaja: "#2ECC71",
    priorityBajaBg: "#E8FBEF",
};

export const radius = { sm: 10, md: 14, lg: 20, full: 999 };
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const typography = {
    h1: { fontSize: 26, fontWeight: "700", color: colors.text },
    h2: { fontSize: 20, fontWeight: "700", color: colors.text },
    h3: { fontSize: 16, fontWeight: "600", color: colors.text },
    body: { fontSize: 14, fontWeight: "400", color: colors.text },
    bodyMuted: { fontSize: 13, fontWeight: "400", color: colors.textMuted },
    caption: { fontSize: 11, fontWeight: "500", color: colors.textLight },
    button: { fontSize: 15, fontWeight: "700" },
};

export const shadow = {
    card: {
        shadowColor: "#1A1D29",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 2,
    },
};

export const priorityMeta = {
    alta: { label: "Alta", color: colors.priorityAlta, bg: colors.priorityAltaBg, icon: "flame-outline" },
    media: { label: "Media", color: colors.priorityMedia, bg: colors.priorityMediaBg, icon: "time-outline" },
    baja: { label: "Baja", color: colors.priorityBaja, bg: colors.priorityBajaBg, icon: "leaf-outline" },
};
