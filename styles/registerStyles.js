import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "./theme";

const styles = StyleSheet.create({
    container: {
        padding: spacing.lg,
        paddingTop: 60,
        backgroundColor: colors.background,
        flexGrow: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: spacing.lg,
    },
    backButton: {
        width: 36,
        height: 36,
        justifyContent: "center",
    },
    label: {
        ...typography.bodyMuted,
        fontWeight: "600",
        marginBottom: 8,
    },
    roleRow: {
        flexDirection: "row",
        gap: spacing.sm,
        marginBottom: spacing.sm,
    },
    roleCard: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: radius.md,
        paddingVertical: 16,
        alignItems: "center",
        backgroundColor: colors.surface,
    },
    roleCardSelected: {
        borderColor: colors.primary,
        backgroundColor: colors.primaryLight,
    },
    roleText: {
        marginTop: 6,
        fontSize: 13,
        color: colors.textMuted,
    },
    infoBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.primaryLight,
        borderRadius: radius.sm,
        padding: spacing.sm,
        marginBottom: spacing.md,
    },
    infoText: {
        flex: 1,
        marginLeft: 6,
        fontSize: 12,
        color: colors.primaryDark,
    },
    eyeButton: {
        position: "absolute",
        right: 14,
        top: 38,
    },
    link: {
        color: colors.primary,
        fontWeight: "700",
    },
    error: {
        color: colors.danger,
        marginBottom: spacing.sm,
        fontSize: 13,
    },
    loginLink: {
        marginTop: spacing.md,
        alignItems: "center",
    },
});

export default styles;