import { StyleSheet } from "react-native";
import { colors, radius, shadow, spacing, typography } from "./theme";
import { commonStyles } from "./commonStyles";

const styles = StyleSheet.create({
    ...commonStyles,
    screen: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 60,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.sm,
    },
    docenteLabel: {
        ...typography.caption,
        color: colors.primary,
        fontWeight: "700",
        marginBottom: 4,
    },
    studentsSection: {
        paddingHorizontal: spacing.lg,
        marginTop: spacing.sm,
    },
    inscribirLink: {
        flexDirection: "row",
        alignItems: "center",
    },
    inscribirText: {
        marginLeft: 4,
        color: colors.primary,
        fontWeight: "600",
        fontSize: 12,
    },
    studentRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: spacing.sm,
        padding: spacing.sm,
        backgroundColor: colors.surfaceAlt,
        borderRadius: radius.sm,
    },
    studentHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: spacing.md,
        paddingHorizontal: spacing.sm,
    },
    studentHeaderName: {
        flex: 1,
        color: colors.textMuted,
        fontSize: 11,
        fontWeight: "700",
    },
    studentHeaderEmail: {
        flex: 1,
        color: colors.textMuted,
        fontSize: 11,
        fontWeight: "700",
    },
    studentName: {
        flex: 1,
    },
    studentEmail: {
        flex: 1,
    },
    removeSpace: {
        width: 20,
    },
    filtrosRow: {
        flexDirection: "row",
        paddingHorizontal: spacing.lg,
        marginTop: spacing.md,
        backgroundColor: colors.surfaceAlt,
        marginHorizontal: spacing.lg,
        borderRadius: radius.sm,
        padding: 4,
    },
    filtroChip: {
        flex: 1,
        paddingVertical: 8,
        alignItems: "center",
        borderRadius: radius.sm - 2,
    },
    filtroChipActive: {
        backgroundColor: colors.primary,
    },
    filtroText: {
        fontSize: 12,
        fontWeight: "600",
        color: colors.textMuted,
    },
    filtroTextActive: {
        color: colors.textInverse,
    },
    tareaCard: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: spacing.sm,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
    },
    metaText: {
        fontSize: 11,
        color: colors.textLight,
        marginLeft: 4,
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
});

export default styles;