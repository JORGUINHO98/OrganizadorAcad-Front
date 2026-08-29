import { StyleSheet } from "react-native";
import { radius } from "./theme";

const buttonStyles = StyleSheet.create({
    base: {
        paddingVertical: 14,
        borderRadius: radius.md,
        alignItems: "center",
        justifyContent: "center",
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
    },
});

export default buttonStyles;
