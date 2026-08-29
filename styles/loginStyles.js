import { StyleSheet } from "react-native";
import { colors, spacing } from "./theme";

const styles = StyleSheet.create({
    container: {
        padding: spacing.lg,
        paddingTop: 60,
        backgroundColor: colors.background,
        flexGrow: 1,
    },
    backButton: {
        width: 36,
        height: 36,
        justifyContent: "center",
        marginBottom: spacing.sm,
    },
    iconCircle: {
        alignSelf: "center",
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.primaryLight,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: spacing.lg,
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
    registerLink: {
        marginTop: spacing.lg,
        alignItems: "center",
    },
});

export default styles;