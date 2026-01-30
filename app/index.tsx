import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// LinearGradient removed for compatibility
import { GlassContainer } from "../components/GlassContainer";
import { GradientBlob } from "../components/GradientBlob";
import { AppIcon } from "../components/IconComponent";
import { ThemeToggle } from "../components/ThemeToggle";
import { getThemeColors } from "../constants/Colors";
import { useClerkAuth } from "../contexts/ClerkAuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useProfileImage } from "../hooks/useProfileImage";
import NotificationManager from "../lib/NotificationService";
import "../global.css";

const { width, height } = Dimensions.get("window");

const HomeScreen = () => {
  const router = useRouter();
  const { isDark } = useTheme();
  const { isAuthenticated, user, setPendingRoute } = useClerkAuth();
  const colors = getThemeColors(isDark);
  const { profileImage, refreshProfileImage } = useProfileImage();

  const [featuredImages] = useState([
    {
      id: 1,
      url: "https://picsum.photos/id/1016/600/400", // Road/Transportation
      title: "Roads & Transport",
      description: "Traffic, road damage, parking issues",
      icon: "🚗",
    },
    {
      id: 2,
      url: "https://picsum.photos/id/1015/600/400", // Infrastructure
      title: "Infrastructure",
      description: "Buildings, bridges, public facilities",
      icon: "🏗️",
    },
    {
      id: 3,
      url: "https://picsum.photos/id/1019/600/400", // Environment
      title: "Environment",
      description: "Pollution, waste, green spaces",
      icon: "🌱",
    },
    {
      id: 4,
      url: "https://picsum.photos/id/1074/600/400", // Water & Utilities
      title: "Water & Utilities",
      description: "Water supply, sewage, electricity",
      icon: "💧",
    },
    {
      id: 5,
      url: "https://picsum.photos/id/1036/600/400", // Public Safety
      title: "Public Safety",
      description: "Street lights, security, emergency",
      icon: "🚨",
    },
    {
      id: 6,
      url: "https://picsum.photos/id/1043/600/400", // Housing & Buildings
      title: "Housing & Buildings",
      description: "Property issues, illegal construction",
      icon: "🏠",
    },
    {
      id: 7,
      url: "https://picsum.photos/id/1052/600/400", // Parks & Recreation
      title: "Parks & Recreation",
      description: "Playgrounds, sports facilities, maintenance",
      icon: "🏞️",
    },
    {
      id: 8,
      url: "https://picsum.photos/id/1067/600/400", // Health & Sanitation
      title: "Health & Sanitation",
      description: "Public health, cleanliness, pest control",
      icon: "🏥",
    },
    {
      id: 9,
      url: "https://picsum.photos/id/1059/600/400", // Street & Sidewalks
      title: "Streets & Sidewalks",
      description: "Pavement, walkways, accessibility",
      icon: "🚶",
    },
    {
      id: 10,
      url: "https://picsum.photos/id/1041/600/400", // Noise & Nuisance
      title: "Noise & Nuisance",
      description: "Noise complaints, disturbances",
      icon: "🔊",
    },
  ]);

  const quickActions = [
    { id: 1, title: "Dashboard", icon: "🏠", color: "bg-blue-600" },
    { id: 2, title: "Report Issue", icon: "📝", color: "bg-red-500" },
    { id: 3, title: "Track Status", icon: "📊", color: "bg-green-500" },
    { id: 4, title: "Nearby Issues", icon: "🏘️", color: "bg-orange-500" },
    { id: 5, title: "Profile", icon: "👤", color: "bg-purple-500" },
  ];

  const handleQuickAction = (title: string) => {
    // Check if user is authenticated first
    if (!isAuthenticated) {
      // Store the intended destination and navigate to login
      switch (title) {
        case "Dashboard":
          setPendingRoute("/dashboard");
          break;
        case "Report Issue":
          setPendingRoute("/report");
          break;
        case "Track Status":
          setPendingRoute("/tracking");
          break;
        case "Nearby Issues":
          setPendingRoute("/nearby-issues");
          break;
        case "Profile":
          setPendingRoute("/profile");
          break;
      }
      router.push("/clerk-login");
      return;
    }

    // User is authenticated, navigate directly
    switch (title) {
      case "Dashboard":
        router.push("/dashboard");
        break;
      case "Report Issue":
        router.push("/report");
        break;
      case "Track Status":
        router.push("/tracking");
        break;
      case "Nearby Issues":
        router.push("/nearby-issues");
        break;
      case "Profile":
        router.push("/profile");
        break;
      default:
        break;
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
      <GradientBlob
        size={240}
        colors={["#B19CD9", "#9575CD"]}
        style={{ bottom: 100, left: -70 }}
        blur
      />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header Section */}
        <View
          style={{
            paddingTop: 48,
            paddingBottom: 16,
            paddingHorizontal: 24,
          }}
        >
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "800",
                  color: "#FFFFFF",
                  textShadowColor: "rgba(0, 0, 0, 0.3)",
                  textShadowOffset: { width: 0, height: 2 },
                  textShadowRadius: 8,
                }}
              >
                Good Day
                {isAuthenticated &&
                (user?.user_metadata?.full_name || user?.firstName)
                  ? `, ${user?.user_metadata?.full_name || user?.firstName}`
                  : ""}
                ! 👋
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.85)",
                  marginTop: 4,
                  fontSize: 15,
                  textShadowColor: "rgba(0, 0, 0, 0.2)",
                  textShadowOffset: { width: 0, height: 1 },
                  textShadowRadius: 4,
                }}
              >
                Your civic companion
              </Text>
            </View>
            <View className="flex-row items-center">
              {/* <View
              style={{
                width: 48,
                height: 48,
                backgroundColor: colors.accent + "20",
                borderRadius: 24,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <AppIcon icon="home" size={24} color={colors.accent} />
            </View> */}
              <ThemeToggle size={20} />
              {/* {isAuthenticated && (
              <TouchableOpacity
                style={{
                  width: 40,
                  height: 40,
                  backgroundColor: colors.accent + "15",
                  borderRadius: 20,
                  marginLeft: 12,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={async () => {
                  await NotificationManager.notifyGeneral(
                    "🏠 Home Notification",
                    "This notification was triggered from the home page!"
                  );
                }}
              >
                <AppIcon icon="notification" size={20} color={colors.accent} />
              </TouchableOpacity>
            )} */}
              {isAuthenticated ? (
                <TouchableOpacity
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    marginLeft: 12,
                    borderWidth: 2,
                    borderColor: "rgba(255, 255, 255, 0.3)",
                    overflow: "hidden",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                  }}
                  onPress={() => router.push("/profile")}
                >
                  {profileImage ? (
                    <Image
                      source={{
                        uri: profileImage,
                      }}
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 20,
                      }}
                      resizeMode="cover"
                      onError={() => {
                        console.log(
                          "❌ Home page profile image failed to load"
                        );
                      }}
                    />
                  ) : (
                    <AppIcon icon="profile" size={22} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={{
                    backgroundColor: "rgba(255, 107, 157, 0.9)",
                    paddingHorizontal: 20,
                    paddingVertical: 10,
                    borderRadius: 20,
                    marginLeft: 12,
                    shadowColor: "#FF6B9D",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.4,
                    shadowRadius: 8,
                  }}
                  onPress={() => router.push("/clerk-login")}
                >
                  <Text
                    style={{ color: "white", fontWeight: "700", fontSize: 14 }}
                  >
                    Login
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          {/* Quick Actions Grid */}
          <View style={{ paddingHorizontal: 24, marginTop: 24 }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: "#FFFFFF",
                marginBottom: 16,
                textShadowColor: "rgba(0, 0, 0, 0.3)",
                textShadowOffset: { width: 0, height: 2 },
                textShadowRadius: 4,
              }}
            >
              Quick Actions
            </Text>

            {!isAuthenticated && (
              <GlassContainer
                style={{
                  marginBottom: 16,
                  padding: 16,
                }}
                intensity={40}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    textAlign: "center",
                    fontWeight: "600",
                    fontSize: 14,
                  }}
                >
                  🔐 Please login to access all features
                </Text>
              </GlassContainer>
            )}

            <View className="flex-row flex-wrap justify-between">
              {quickActions.map((action, index) => {
                const gradients = [
                  ["#64B5F6", "#42A5F5"],
                  ["#FF6B9D", "#C44569"],
                  ["#A8E6CF", "#56C596"],
                  ["#FFA500", "#FF8E53"],
                  ["#64B5F6", "#42A5F5"],
                  ["#B19CD9", "#8B7FC7"],
                ];
                return (
                  <TouchableOpacity
                    key={action.id}
                    className="w-[48%] mb-4"
                    onPress={() => handleQuickAction(action.title)}
                    activeOpacity={0.8}
                  >
                    <GlassContainer intensity={50} style={{ padding: 16 }}>
                      <View
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 24,
                          alignItems: "center",
                          justifyContent: "center",
                          marginBottom: 12,
                          alignSelf: "center",
                          backgroundColor:
                            gradients[index % gradients.length][0],
                        }}
                      >
                        <Text style={{ fontSize: 24 }}>{action.icon}</Text>
                      </View>
                      <Text
                        style={{
                          color: "#FFFFFF",
                          fontWeight: "600",
                          textAlign: "center",
                          fontSize: 13,
                        }}
                      >
                        {action.title}
                      </Text>
                    </GlassContainer>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Featured Section */}
          <View style={{ paddingHorizontal: 24, marginTop: 16 }}>
            <View className="flex-row justify-between items-center mb-4">
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: "#FFFFFF",
                  textShadowColor: "rgba(0, 0, 0, 0.3)",
                  textShadowOffset: { width: 0, height: 2 },
                  textShadowRadius: 4,
                }}
              >
                Featured Categories
              </Text>
              <TouchableOpacity
                onPress={() => handleQuickAction("Report Issue")}
                style={{
                  backgroundColor: "rgba(100, 181, 246, 0.3)",
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: "rgba(255, 255, 255, 0.2)",
                }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 12,
                    fontWeight: "600",
                  }}
                >
                  View All
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 24 }}
            >
              {featuredImages.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => handleQuickAction("Report Issue")}
                  activeOpacity={0.9}
                  style={{ marginRight: 16 }}
                >
                  <GlassContainer
                    intensity={60}
                    style={{
                      width: 220,
                      overflow: "hidden",
                      padding: 0,
                    }}
                  >
                    <View style={{ position: "relative" }}>
                      <Image
                        source={{ uri: item.url }}
                        style={{ width: "100%", height: 130 }}
                        resizeMode="cover"
                      />
                      <View
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: 60,
                          backgroundColor: "rgba(0, 0, 0, 0.5)",
                        }}
                      />
                      <View
                        style={{
                          position: "absolute",
                          top: 12,
                          right: 12,
                          backgroundColor: "rgba(255, 255, 255, 0.95)",
                          borderRadius: 20,
                          padding: 6,
                          shadowColor: "#000",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.2,
                          shadowRadius: 4,
                        }}
                      >
                        <Text style={{ fontSize: 16 }}>{item.icon}</Text>
                      </View>
                    </View>
                    <View style={{ padding: 16 }}>
                      <Text
                        style={{
                          fontSize: 16,
                          fontWeight: "700",
                          color: "#FFFFFF",
                          marginBottom: 4,
                        }}
                      >
                        {item.title}
                      </Text>
                      <Text
                        style={{
                          fontSize: 12,
                          color: "rgba(255, 255, 255, 0.7)",
                          lineHeight: 16,
                        }}
                      >
                        {item.description}
                      </Text>
                    </View>
                  </GlassContainer>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Recent Updates */}
          <View
            style={{ paddingHorizontal: 24, marginTop: 24, paddingBottom: 32 }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: "#FFFFFF",
                marginBottom: 16,
                textShadowColor: "rgba(0, 0, 0, 0.3)",
                textShadowOffset: { width: 0, height: 2 },
                textShadowRadius: 4,
              }}
            >
              Recent Updates
            </Text>

            <GlassContainer intensity={50} style={{ marginBottom: 16 }}>
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: "600",
                  marginBottom: 8,
                }}
              >
                New Traffic Signal Installed
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: 14,
                  lineHeight: 20,
                }}
              >
                The new traffic signal at Main Street intersection is now
                operational, improving traffic flow and safety.
              </Text>
              <Text
                style={{
                  color: "rgba(168, 230, 207, 1)",
                  fontSize: 12,
                  marginTop: 8,
                  fontWeight: "600",
                }}
              >
                ✓ 2 hours ago
              </Text>
            </GlassContainer>

            <GlassContainer intensity={50}>
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: "600",
                  marginBottom: 8,
                }}
              >
                Park Renovation Complete
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: 14,
                  lineHeight: 20,
                }}
              >
                Central Park renovation has been completed with new playground
                equipment and walking paths.
              </Text>
              <Text
                style={{
                  color: "rgba(168, 230, 207, 1)",
                  fontSize: 12,
                  marginTop: 8,
                  fontWeight: "600",
                }}
              >
                ✓ 1 day ago
              </Text>
            </GlassContainer>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaView>
  );
};

export default HomeScreen;
