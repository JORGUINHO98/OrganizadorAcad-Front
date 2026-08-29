import React, { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { colors, spacing } from "../styles/theme";
import inputStyles from "../styles/inputStyles";

export default function Input({ label, error, containerStyle, ...props }) {
    const [focused, setFocused] = useState(false);

    return (
        <View style={[{ marginBottom: spacing.md }, containerStyle]}>
            {label && <Text style={inputStyles.label}>{label}</Text>}
            <TextInput
                placeholderTextColor={colors.textLight}
                style={[inputStyles.input, focused && inputStyles.inputFocused, error && inputStyles.inputError]}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                {...props}
            />
            {error && <Text style={inputStyles.errorText}>{error}</Text>}
        </View>
    );
}
