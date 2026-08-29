import { StyleSheet } from "react-native";
import { colors, spacing, typography } from "./theme";

const emptyStateStyles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: spacing.xl,
    },
    iconWrap: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.primaryLight,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.md,
    },
    title: {
        ...typography.h3,
        textAlign: "center",
    },
    subtitle: {
        ...typography.bodyMuted,
        textAlign: "center",
        marginTop: 4,
    },
});

export default emptyStateStyles;
