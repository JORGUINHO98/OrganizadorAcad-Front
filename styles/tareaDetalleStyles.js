import { StyleSheet } from "react-native";
import { colors, spacing } from "./theme";
import { commonStyles } from "./commonStyles";

const styles = StyleSheet.create({
    ...commonStyles,
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: spacing.md,
    },
});

export default styles;