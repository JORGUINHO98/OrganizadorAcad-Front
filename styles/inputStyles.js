import { StyleSheet } from "react-native";
import { colors, radius, typography } from "./theme";

const inputStyles = StyleSheet.create({
    label: {
        ...typography.bodyMuted,
        marginBottom: 6,
        fontWeight: "600",
    },
    input: {
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.sm,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 14,
        color: colors.text,
        borderWidth: 1.5,
        borderColor: "transparent",
    },
    inputFocused: {
        borderColor: colors.primary,
        backgroundColor: colors.surface,
    },
    inputError: {
        borderColor: colors.danger,
    },
    errorText: {
        color: colors.danger,
        fontSize: 12,
        marginTop: 4,
    },
});

export default inputStyles;
