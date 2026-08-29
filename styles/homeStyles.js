import { StyleSheet } from "react-native";
import { colors, spacing } from "./theme";

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: spacing.lg,
    },
    avatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: colors.primaryLight,
        alignItems: "center",
        justifyContent: "center",
    },
    statsRow: {
        flexDirection: "row",
        gap: spacing.sm,
        marginBottom: spacing.lg,
    },
    statCard: {
        flex: 1,
        alignItems: "flex-start",
    },
    statNumber: {
        fontSize: 22,
        fontWeight: "800",
        color: colors.text,
        marginTop: 6,
    },
    statLabel: {
        fontSize: 11,
        color: colors.textMuted,
    },
    tareaCard: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: spacing.sm,
    },
    materiaLabel: {
        fontSize: 10,
        fontWeight: "700",
        color: colors.primary,
        marginBottom: 2,
    },
    fechaRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
    },
    fechaText: {
        fontSize: 11,
        color: colors.textLight,
        marginLeft: 4,
    },
});

export default styles;