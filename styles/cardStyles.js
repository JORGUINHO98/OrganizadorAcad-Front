import { StyleSheet } from "react-native";
import { colors, radius, shadow } from "./theme";

const cardStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.md,
        ...shadow.card,
    },
});

export default cardStyles;
