import React from "react";
import { View, ViewStyle } from "react-native";

interface GradientBlobProps {
  size: number;
  colors: string[];
  style?: ViewStyle;
  blur?: boolean;
}

const withAlpha = (color: string, alpha: number) => {
  const a = Math.max(0, Math.min(1, alpha));
  const c = color.trim();

  if (c.startsWith("rgba(")) {
    const inside = c.slice(5, -1);
    const parts = inside.split(",").map((p) => p.trim());
    if (parts.length >= 3) {
      return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${a})`;
    }
  }

  if (c.startsWith("rgb(")) {
    const inside = c.slice(4, -1);
    const parts = inside.split(",").map((p) => p.trim());
    if (parts.length >= 3) {
      return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${a})`;
    }
  }

  if (c.startsWith("#")) {
    let hex = c.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((ch) => ch + ch)
        .join("");
    }

    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
  }

  return color;
};

/**
 * GradientBlob - Floating background orb/blob
 * Professional look: layered translucency + subtle glow (no new colors).
 */
export const GradientBlob: React.FC<GradientBlobProps> = ({
  size,
  colors,
  style,
  blur = false,
}) => {
  const base = colors[0] ?? "#000000";
  const accent = colors[1] ?? colors[0] ?? "#000000";

  const outerAlpha = blur ? 0.08 : 0.11;
  const innerAlpha = blur ? 0.07 : 0.1;
  const glowAlpha = blur ? 0.14 : 0.18;

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          position: "absolute",
          overflow: "hidden",
          backgroundColor: withAlpha(base, outerAlpha),
          shadowColor: withAlpha(base, glowAlpha),
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 1,
          shadowRadius: blur ? 22 : 16,
          elevation: blur ? 12 : 8,
        },
        style,
      ]}
      pointerEvents="none"
    >
      <View
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          borderRadius: size / 2,
          backgroundColor: withAlpha(accent, innerAlpha),
          transform: [
            { scale: 0.72 },
            { translateX: size * 0.12 },
            { translateY: size * -0.06 },
          ],
        }}
        pointerEvents="none"
      />
      <View
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          borderRadius: size / 2,
          backgroundColor: withAlpha(base, blur ? 0.06 : 0.08),
          transform: [
            { scale: 0.52 },
            { translateX: size * -0.08 },
            { translateY: size * 0.14 },
          ],
        }}
        pointerEvents="none"
      />
    </View>
  );
};
