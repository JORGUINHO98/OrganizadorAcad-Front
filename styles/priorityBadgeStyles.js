import { StyleSheet } from "react-native";
import { radius } from "./theme";

const priorityBadgeStyles = StyleSheet.create({
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: radius.full,
        alignSelf: "flex-start",
    },
    text: {
        fontSize: 11,
        fontWeight: "700",
    },
});

export default priorityBadgeStyles;
