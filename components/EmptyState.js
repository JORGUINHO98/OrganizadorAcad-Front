import React from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../styles/theme";
import emptyStateStyles from "../styles/emptyStateStyles";

export default function EmptyState({ icon = "file-tray-outline", title, subtitle }) {
    return (
        <View style={emptyStateStyles.container}>
            <View style={emptyStateStyles.iconWrap}>
                <Ionicons name={icon} size={30} color={colors.primary} />
            </View>
            <Text style={emptyStateStyles.title}>{title}</Text>
            {subtitle && <Text style={emptyStateStyles.subtitle}>{subtitle}</Text>}
        </View>
    );
}
