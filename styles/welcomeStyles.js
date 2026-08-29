import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "./theme";

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.surface,
        alignItems: "center",
        justifyContent: "center",
        padding: spacing.lg,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 2,
        borderColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.md,
    },
    title: {
        ...typography.h1,
        textAlign: "center",
    },
    subtitle: {
        ...typography.bodyMuted,
        marginTop: 4,
        marginBottom: spacing.lg,
    },
    illustration: {
        width: "100%",
        height: 160,
        backgroundColor: colors.primaryLight,
        borderRadius: radius.lg,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.xl,
    },
    buttons: {
        width: "100%",
    },
});

export default styles;