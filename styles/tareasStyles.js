import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "./theme";

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 60,
    },
    filtrosRow: {
        marginTop: spacing.md,
        marginBottom: spacing.sm,
        flexGrow: 0,
    },
    filtroChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: radius.full,
        backgroundColor: colors.surfaceAlt,
        marginRight: spacing.sm,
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
    metaText: {
        fontSize: 11,
        color: colors.textLight,
        marginTop: 2,
    },
});

export default styles;