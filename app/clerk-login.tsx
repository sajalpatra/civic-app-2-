import { useOAuth, useSignIn } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// LinearGradient removed for compatibility
import { GlassContainer } from "../components/GlassContainer";
import { GradientBlob } from "../components/GradientBlob";
import { useClerkAuth } from "../contexts/ClerkAuthContext";
import { useTheme } from "../contexts/ThemeContext";
import NotificationManager from "../lib/NotificationService";
import ToastService from "../services/ToastService";

const { height } = Dimensions.get("window");

const ClerkLogin = () => {
  const router = useRouter();
  const { isDark } = useTheme();
  const { signIn, isLoaded } = useSignIn();
  const { pendingRoute, setPendingRoute } = useClerkAuth();
  const { startOAuthFlow: startGoogleOAuth } = useOAuth({
    strategy: "oauth_google",
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleGoogleLogin = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      console.log(`🔐 Attempting Google sign in...`);

      const { createdSessionId, setActive } = await startGoogleOAuth();

      if (createdSessionId) {
        await setActive!({ session: createdSessionId });
        console.log("✅ Google sign in successful!");

        // Send welcome notification
        setTimeout(async () => {
          await NotificationManager.notifyGeneral(
            "🎉 Welcome Back!",
            "You're now logged in and ready to report civic issues and track your complaints."
          );
        }, 2000);

        // Navigate to pending route or home page
        if (pendingRoute) {
          const route = pendingRoute;
          setPendingRoute(null);
          router.push(route as any);
        } else {
          router.replace("/");
        }
      }
    } catch (error: any) {
      console.error(`❌ Google sign in error:`, error);
      ToastService.error({
        title: "Google Sign In Failed",
        message:
          error.message ||
          "An error occurred during Google sign in. Please try email/password login instead.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = async () => {
    if (!isLoaded || isSubmitting) return;

    setIsSubmitting(true);

    try {
      if (!email.trim()) {
        ToastService.error({
          title: "Email Required",
          message: "Please enter your email address",
        });
        return;
      }

      if (!password.trim()) {
        ToastService.error({
          title: "Password Required",
          message: "Please enter your password",
        });
        return;
      }

      console.log("🔐 Attempting sign in with Clerk...");

      const signInAttempt = await signIn.create({
        identifier: email,
        password,
      });

      if (signInAttempt.status === "complete") {
        console.log("✅ Sign in successful!");

        // Send welcome notification
        setTimeout(async () => {
          await NotificationManager.notifyGeneral(
            "🎉 Welcome Back!",
            "You're now logged in and ready to report civic issues and track your complaints."
          );
        }, 2000);

        // Clear any sensitive data from memory
        setEmail("");
        setPassword("");

        // Navigate to pending route or home page
        if (pendingRoute) {
          const route = pendingRoute;
          setPendingRoute(null);
          router.push(route as any);
        } else {
          router.replace("/");
        }
      } else {
        console.log("⚠️ Sign in incomplete, status:", signInAttempt.status);
        ToastService.error({
          title: "Sign In Error",
          message: "Unable to complete sign in. Please try again.",
        });
      }
    } catch (error: any) {
      console.error("❌ Sign in error:", error);
      ToastService.error({
        title: "Sign In Failed",
        message: error.message || "An error occurred during sign in",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />

      {/* Background - Darker */}
      <View
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          backgroundColor: "#0a0a1a",
        }}
      />

      {/* Floating Background Blobs */}
      <GradientBlob
        size={300}
        colors={["#B19CD9", "#8B7FC7"]}
        style={{ top: -80, right: -100 }}
        blur
      />
      <GradientBlob
        size={280}
        colors={["#64B5F6", "#42A5F5"]}
        style={{ top: height * 0.3, left: -100 }}
        blur
      />
      <GradientBlob
        size={260}
        colors={["#A8E6CF", "#56C596"]}
        style={{ bottom: 100, right: -80 }}
        blur
      />

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {/* Header */}
          <View
            style={{ alignItems: "center", paddingTop: 64, paddingBottom: 32 }}
          >
            <TouchableOpacity
              style={{ position: "absolute", left: 24, top: 64, padding: 8 }}
              onPress={() => router.back()}
            >
              <Text style={{ color: "#FFFFFF", fontSize: 24 }}>←</Text>
            </TouchableOpacity>

            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
                backgroundColor: "#42A5F5",
                shadowColor: "#64B5F6",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.5,
                shadowRadius: 16,
              }}
            >
              <Text style={{ fontSize: 40 }}>🏛️</Text>
            </View>

            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 28,
                fontWeight: "800",
                marginBottom: 8,
                textShadowColor: "rgba(0, 0, 0, 0.3)",
                textShadowOffset: { width: 0, height: 2 },
                textShadowRadius: 8,
              }}
            >
              Welcome Back
            </Text>
            <Text
              style={{
                color: "rgba(255, 255, 255, 0.8)",
                textAlign: "center",
                fontSize: 15,
                paddingHorizontal: 32,
              }}
            >
              Sign in to your CivicApp account
            </Text>
          </View>

          {/* Form */}
          <View style={{ paddingHorizontal: 24, flex: 1 }}>
            <GlassContainer
              intensity={50}
              style={{ marginBottom: 16, padding: 20 }}
            >
              {/* Email Input */}
              <View style={{ marginBottom: 20 }}>
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.9)",
                    fontSize: 14,
                    fontWeight: "600",
                    marginBottom: 8,
                  }}
                >
                  Email Address
                </Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: "rgba(255, 255, 255, 0.2)",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    color: "#FFFFFF",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    fontSize: 15,
                  }}
                  placeholder="Enter your email"
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              {/* Password Input */}
              <View>
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.9)",
                    fontSize: 14,
                    fontWeight: "600",
                    marginBottom: 8,
                  }}
                >
                  Password
                </Text>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: "rgba(255, 255, 255, 0.2)",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    color: "#FFFFFF",
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    fontSize: 15,
                  }}
                  placeholder="Enter your password"
                  placeholderTextColor="rgba(255, 255, 255, 0.5)"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>
            </GlassContainer>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleLogin}
              disabled={isSubmitting}
              activeOpacity={0.8}
              style={{ marginBottom: 16 }}
            >
              <View
                style={{
                  paddingVertical: 16,
                  borderRadius: 20,
                  backgroundColor: isSubmitting ? "#4B5563" : "#42A5F5",
                  shadowColor: "#64B5F6",
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.4,
                  shadowRadius: 12,
                }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    textAlign: "center",
                    fontWeight: "700",
                    fontSize: 16,
                  }}
                >
                  {isSubmitting ? "Signing In..." : "Sign In"}
                </Text>
              </View>
            </TouchableOpacity>

            {/* Divider */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                }}
              />
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.6)",
                  marginHorizontal: 16,
                }}
              >
                or
              </Text>
              <View
                style={{
                  flex: 1,
                  height: 1,
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                }}
              />
            </View>

            {/* Social Login Button */}
            <TouchableOpacity
              onPress={handleGoogleLogin}
              disabled={isSubmitting}
              activeOpacity={0.8}
              style={{ marginBottom: 16 }}
            >
              <View
                style={{
                  paddingVertical: 16,
                  borderRadius: 20,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#56C596",
                  shadowColor: "#A8E6CF",
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.4,
                  shadowRadius: 12,
                }}
              >
                <Text style={{ fontSize: 18, marginRight: 8 }}>📧</Text>
                <Text
                  style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 16 }}
                >
                  Continue with Google
                </Text>
              </View>
            </TouchableOpacity>

            {/* Forgot Password */}
            <TouchableOpacity style={{ marginBottom: 24 }}>
              <Text
                style={{
                  color: "rgba(168, 230, 207, 1)",
                  textAlign: "center",
                  fontWeight: "600",
                }}
              >
                Forgot Password?
              </Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: 15 }}>
                Don't have an account?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/clerk-signup")}>
                <Text
                  style={{
                    color: "#64B5F6",
                    fontWeight: "700",
                    fontSize: 15,
                  }}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View
            style={{
              marginTop: "auto",
              paddingBottom: 32,
              paddingHorizontal: 24,
            }}
          >
            <Text
              style={{
                color: "rgba(255, 255, 255, 0.5)",
                textAlign: "center",
                fontSize: 12,
              }}
            >
              Powered by Clerk Authentication
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaView>
  );
};

export default ClerkLogin;
