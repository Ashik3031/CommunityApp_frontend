import React from "react";
import { TextInput, StyleSheet, View, Text } from "react-native";
import colors from "../theme/colors";
import spacing from "../theme/spacing";

interface InputProps {
  label?: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
}

export default function Input({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
}: InputProps) {
  return (
    <View style={{ marginBottom: spacing.lg }}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#666"
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: colors.text,
    marginBottom: 6,
    fontSize: 14,
  },
  input: {
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: 8,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
