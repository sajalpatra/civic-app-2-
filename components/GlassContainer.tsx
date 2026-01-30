import React from "react";
import { View, ViewStyle, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import { useTheme } from "../contexts/ThemeContext";

interface GlassContainerProps {
  children: React.ReactNode;
  intensity?: number;
  tint?: "light" | "dark" | "default";
  className?: string;
  style?: ViewStyle;
  borderRadius?: number;
}

export const GlassContainer: React.FC<GlassContainerProps> = ({
  children,
  intensity = 90,
  tint,
  className = "",
  style,
  borderRadius = 16,
}) => {
  const { isDark } = useTheme();
  const blurTint = tint || (isDark ? "dark" : "light");

  return (
    <View
      className={className}
      style={[
        styles.container,
        {
          borderRadius,
          backgroundColor: isDark
            ? "rgba(45, 55, 85, 0.4)"
            : "rgba(255, 255, 255, 0.25)",
          borderWidth: 1.5,
          borderColor: isDark
            ? "rgba(255, 255, 255, 0.15)"
            : "rgba(255, 255, 255, 0.3)",
        },
        style,
      ]}
    >
      <BlurView
        intensity={intensity}
        tint={blurTint}
        style={[StyleSheet.absoluteFill, { borderRadius }]}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
  content: {
    position: "relative",
    zIndex: 1,
  },
});

// Decorative Orb Component
export const DecorativeOrb: React.FC<{
  size: number;
  colors: [string, string, ...string[]];
  style?: ViewStyle;
}> = ({ size, colors, style }) => {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          position: "absolute",
          backgroundColor: colors[0], // Use first color
        },
        style,
      ]}
    />
  );
};
