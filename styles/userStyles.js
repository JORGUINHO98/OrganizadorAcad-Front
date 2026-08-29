import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "./theme";

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
        paddingTop: 60,
    },
    content: {
        paddingBottom: spacing.xl,
    },
    title: {
        ...typography.h2,
        textAlign: "center",
        marginBottom: spacing.lg,
    },
    avatarWrap: {
        alignItems: "center",
        marginBottom: spacing.lg,
    },
    avatar: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: colors.primaryLight,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.sm,
    },
    name: {
        ...typography.h2,
    },
    rolBadge: {
        marginTop: 8,
        backgroundColor: colors.primaryLight,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: radius.full,
    },
    rolText: {
        fontSize: 11,
        fontWeight: "700",
        color: colors.primary,
    },
    idBox: {
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.md,
        padding: spacing.md,
        marginBottom: spacing.lg,
    },
    idLabel: {
        ...typography.caption,
        marginBottom: 6,
    },
    idValue: {
        fontSize: 12,
        color: colors.text,
        fontWeight: "600",
    },
    options: {
        backgroundColor: colors.surface,
        borderRadius: radius.md,
        overflow: "hidden",
    },
    optionRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    optionText: {
        flex: 1,
        marginLeft: spacing.sm,
        ...typography.body,
    },
});

export default styles;