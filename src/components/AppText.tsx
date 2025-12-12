import React from "react";
import { Text, TextProps } from "react-native";
import colors from "../../src/theme/colors";
import typography from "../../src/theme/typography";

interface Props extends TextProps {
  children: React.ReactNode;
  size?: number;
  color?: string;
  weight?: "regular" | "bold";
}

export default function AppText({
  children,
  size = 16,
  color = colors.dark,
  weight = "regular",
  style,
  ...rest
}: Props) {
  return (
    <Text
      {...rest}
      style={[
        {
          fontSize: size,
          color,
          fontFamily: typography[weight],
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}