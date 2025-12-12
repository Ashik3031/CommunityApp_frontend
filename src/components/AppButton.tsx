import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import colors from "../theme/colors";
import spacing from "../theme/spacing";

interface ButtonProps {
  title: string;
  onPress: () => void;
  type?: "primary" | "outline";
}

export default function Button({ title, onPress, type = "primary" }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, type === "outline" && styles.outline]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          type === "outline" && { color: colors.primary },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: spacing.sm,
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.primary,
  },
  text: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
});