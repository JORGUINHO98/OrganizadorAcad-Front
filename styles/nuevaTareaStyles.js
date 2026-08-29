import { StyleSheet } from "react-native";
import { spacing } from "./theme";
import { commonStyles } from "./commonStyles";

const styles = StyleSheet.create({
    ...commonStyles,
    container: {
        padding: spacing.lg,
        paddingTop: 60,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: spacing.lg,
    },
});

export default styles;