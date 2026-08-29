import { colors, radius, spacing, typography } from "./theme";

export const commonStyles = {
    headerActions: {
        flexDirection: "row",
        gap: spacing.sm,
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.surfaceAlt,
        alignItems: "center",
        justifyContent: "center",
    },
    priorityTag: {
        alignSelf: "flex-start",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: radius.full,
        marginTop: spacing.sm,
    },
    priorityTagText: {
        fontWeight: "700",
        fontSize: 12,
    },
    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: spacing.sm,
    },
    infoText: {
        marginLeft: 8,
        color: colors.textMuted,
        fontSize: 13,
    },
    fileRow: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.primaryLight,
        borderRadius: radius.md,
        padding: spacing.md,
    },
    fileName: {
        flex: 1,
        marginHorizontal: spacing.sm,
        color: colors.primaryDark,
        fontWeight: "600",
        fontSize: 13,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(26,29,41,0.4)",
        justifyContent: "flex-end",
    },
    modalContent: {
        backgroundColor: colors.surface,
        borderTopLeftRadius: radius.lg,
        borderTopRightRadius: radius.lg,
        padding: spacing.lg,
        paddingBottom: spacing.xl,
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: spacing.md,
    },
    label: {
        ...typography.bodyMuted,
        fontWeight: "600",
        marginBottom: spacing.sm,
    },
    prioridadRow: {
        flexDirection: "row",
        gap: spacing.sm,
        marginBottom: spacing.md,
    },
    prioridadChip: {
        flex: 1,
        alignItems: "center",
        borderWidth: 1.5,
        borderRadius: radius.md,
        paddingVertical: 12,
    },
    prioridadText: {
        fontWeight: "700",
        fontSize: 13,
    },
    error: {
        color: colors.danger,
        marginBottom: spacing.sm,
        fontSize: 13,
    },
};