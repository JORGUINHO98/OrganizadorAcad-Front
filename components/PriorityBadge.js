import React from "react";
import { Text, View } from "react-native";
import { priorityMeta } from "../styles/theme";
import priorityBadgeStyles from "../styles/priorityBadgeStyles";

export default function PriorityBadge({ prioridad = "media" }) {
    const meta = priorityMeta[prioridad] || priorityMeta.media;

    return (
        <View style={[priorityBadgeStyles.badge, { backgroundColor: meta.bg }]}>
            <Text style={[priorityBadgeStyles.text, { color: meta.color }]}>{meta.label}</Text>
        </View>
    );
}
