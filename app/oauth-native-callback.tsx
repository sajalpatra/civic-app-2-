import { useAuth } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { getThemeColors } from "../constants/Colors";
import { useTheme } from "../contexts/ThemeContext";

/**
 * OAuth Callback Handler
 *
 * This route handles the OAuth redirect after successful authentication
 * from providers like Google. After Clerk completes the OAuth flow,
 * it redirects to civicapp://oauth-native-callback
 *
 * This component checks authentication status and redirects to the home page
 */
export default function OAuthCallbackScreen() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();
  const { isDark } = useTheme();
  const colors = getThemeColors(isDark);

  useEffect(() => {
    if (!isLoaded) return;

    try {
      if (isSignedIn) {
        console.log(
          "✅ OAuth authentication successful, redirecting to home page"
        );
        // Redirect to home page (landing page)
        router.replace("/");
      } else {
        console.log("❌ OAuth authentication failed, redirecting to login");
        router.replace("/clerk-login");
      }
    } catch (error) {
      console.error("❌ OAuth callback error:", error);
      router.replace("/clerk-login");
    }
  }, [isLoaded, isSignedIn]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.primary,
      }}
    >
      <ActivityIndicator size="large" color={colors.accent} />
      <Text
        style={{
          color: colors.text,
          marginTop: 16,
          fontSize: 16,
          fontWeight: "500",
        }}
      >
        Completing sign in...
      </Text>
    </View>
  );
}
