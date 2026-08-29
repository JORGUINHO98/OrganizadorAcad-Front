import React from "react";
import { View } from "react-native";
import { spacing } from "../styles/theme";
import cardStyles from "../styles/cardStyles";

export default function Card({ children, style, padded = true }) {
    return <View style={[cardStyles.card, padded && { padding: spacing.md }, style]}>{children}</View>;
}
