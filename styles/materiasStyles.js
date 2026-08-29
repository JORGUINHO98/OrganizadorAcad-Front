import { StyleSheet } from "react-native";
import { colors, radius, shadow, spacing } from "./theme";

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 60,
    },
    header: {
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.md,
    },
    listContent: {
        padding: spacing.lg,
        paddingTop: 0,
        paddingBottom: 100,
    },
    columnWrapper: {
        gap: spacing.sm,
        marginBottom: spacing.sm,
    },
    materiaWrapper: {
        flex: 1,
        minWidth: 0,
    },
    materiaCard: {
        overflow: "hidden",
        minHeight: 220,
    },
    cover: {
        height: 112,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },
    coverCircleLarge: {
        position: "absolute",
        width: 140,
        height: 140,
        borderRadius: 70,
        borderWidth: 18,
        borderColor: "rgba(255,255,255,0.16)",
        top: -52,
        right: -30,
    },
    coverCircleSmall: {
        position: "absolute",
        width: 78,
        height: 78,
        borderRadius: 39,
        borderWidth: 12,
        borderColor: "rgba(255,255,255,0.14)",
        bottom: -30,
        left: -18,
    },
    cardContent: {
        padding: spacing.md,
        paddingTop: 12,
        flex: 1,
    },
    materiaName: {
        marginBottom: 5,
        fontSize: 16,
        fontWeight: "600",
        color: colors.text,
    },
    materiaSubtitle: {
        fontSize: 12,
        fontWeight: "400",
        color: colors.textMuted,
    },
    cardFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "auto",
        paddingTop: spacing.sm,
    },
    tareaCountText: {
        fontSize: 11,
        fontWeight: "700",
        color: colors.primary,
    },
    fab: {
        position: "absolute",
        bottom: spacing.lg,
        right: spacing.lg,
        backgroundColor: colors.primary,
        borderRadius: radius.full,
        paddingVertical: 12,
        paddingHorizontal: 18,
        flexDirection: "row",
        alignItems: "center",
        ...shadow.card,
    },
    fabText: {
        color: colors.textInverse,
        fontWeight: "700",
        marginLeft: 6,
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
    error: {
        color: colors.danger,
        marginBottom: spacing.sm,
        fontSize: 13,
    },
});

export default styles;