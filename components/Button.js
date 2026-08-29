import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, typography } from "../styles/theme";
import buttonStyles from "../styles/buttonStyles";

export default function Button({
    title,
    onPress,
    variant = "primary",
    loading = false,
    disabled = false,
    icon,
    style,
}) {
    const isDisabled = disabled || loading;

    const variantStyles = {
        primary: { backgroundColor: colors.primary },
        outline: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: colors.primary },
        danger: { backgroundColor: colors.danger },
        ghost: { backgroundColor: "transparent" },
    };

    const textColor = {
        primary: colors.textInverse,
        outline: colors.primary,
        danger: colors.textInverse,
        ghost: colors.primary,
    };

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            disabled={isDisabled}
            style={[buttonStyles.base, variantStyles[variant], isDisabled && { opacity: 0.55 }, style]}
        >
            {loading ? (
                <ActivityIndicator color={textColor[variant]} />
            ) : (
                <View style={buttonStyles.content}>
                    {icon && (
                        <Ionicons
                            name={icon}
                            size={18}
                            color={textColor[variant]}
                            style={{ marginRight: 8 }}
                        />
                    )}
                    <Text style={[typography.button, { color: textColor[variant] }]}>{title}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
}
