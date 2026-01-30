import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// LinearGradient removed for compatibility
import { GlassContainer } from "../components/GlassContainer";
import { GradientBlob } from "../components/GradientBlob";
import { AppIcon } from "../components/IconComponent";
import { UserAvatar } from "../components/UserAvatar";
import { useClerkAuth } from "../contexts/ClerkAuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { DatabaseService } from "../lib/database";
import { Report } from "../lib/supabase";

const { height } = Dimensions.get("window");

const MyComplaints = () => {
  const router = useRouter();
  const { isDark } = useTheme();
  const { user, isAuthenticated } = useClerkAuth();

  const [complaints, setComplaints] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  // Load user's reports from database
  useEffect(() => {
    if (isAuthenticated && user) {
      loadComplaints();
    }
  }, [isAuthenticated, user]);

  const loadComplaints = async () => {
    if (!user) return;

    try {
      setLoading(true);
      console.log("🔍 Loading user reports from database for user:", user.id);
      const userReports = await DatabaseService.getUserReports(user.id);
      console.log("✅ Loaded reports:", userReports.length, "reports");
      setComplaints(userReports);
    } catch (error) {
      console.error("❌ Error loading complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "bg-green-500";
      case "in_progress":
        return "bg-orange-500";
      case "submitted":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "resolved":
        return "Resolved";
      case "in_progress":
        return "In Progress";
      case "submitted":
        return "Submitted";
      case "draft":
        return "Draft";
      default:
        return "Unknown";
    }
  };

  const getStatusIconName = (status: string) => {
    switch (status) {
      case "resolved":
        return "success";
      case "in_progress":
        return "pending";
      case "submitted":
        return "document";
      default:
        return "document";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return "✅";
      case "in_progress":
        return "🔄";
      case "submitted":
        return "📤";
      default:
        return "📝";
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
        {/* Header */}
        <View
          style={{ paddingTop: 48, paddingBottom: 24, paddingHorizontal: 24 }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                marginRight: 16,
                padding: 10,
                borderRadius: 20,
                backgroundColor: "rgba(255, 255, 255, 0.15)",
              }}
            >
              <Text style={{ fontSize: 20, color: "#FFFFFF" }}>←</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "800",
                  color: "#FFFFFF",
                  textShadowColor: "rgba(0, 0, 0, 0.3)",
                  textShadowOffset: { width: 0, height: 2 },
                  textShadowRadius: 8,
                }}
              >
                My Reports
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.85)",
                  marginTop: 4,
                  fontSize: 14,
                }}
              >
                Track your submitted issues
              </Text>
            </View>
            <UserAvatar size={40} className="mr-3" />
            <TouchableOpacity
              onPress={loadComplaints}
              style={{
                padding: 10,
                borderRadius: 20,
                backgroundColor: "rgba(255, 255, 255, 0.15)",
              }}
            >
              <Text style={{ fontSize: 18 }}>🔄</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Summary Stats */}
        <View style={{ paddingHorizontal: 24, marginTop: 16 }}>
          <GlassContainer intensity={50} style={{ padding: 20 }}>
            <View
              style={{ flexDirection: "row", justifyContent: "space-around" }}
            >
              <View style={{ alignItems: "center" }}>
                <Text
                  style={{ fontSize: 24, fontWeight: "800", color: "#FFFFFF" }}
                >
                  {complaints.length}
                </Text>
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  Total
                </Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text
                  style={{ fontSize: 24, fontWeight: "800", color: "#A8E6CF" }}
                >
                  {complaints.filter((c) => c.status === "resolved").length}
                </Text>
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  Resolved
                </Text>
              </View>
              <View style={{ alignItems: "center" }}>
                <Text
                  style={{ fontSize: 24, fontWeight: "800", color: "#FFA500" }}
                >
                  {complaints.filter((c) => c.status === "in_progress").length}
                </Text>
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  In Progress
                </Text>
              </View>
            </View>
          </GlassContainer>
        </View>

        {/* Complaints List */}
        <ScrollView
          style={{ flex: 1, paddingHorizontal: 24, marginTop: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {loading ? (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 80,
              }}
            >
              <ActivityIndicator size="large" color="#64B5F6" />
              <Text
                style={{ color: "rgba(255, 255, 255, 0.8)", marginTop: 16 }}
              >
                Loading your reports...
              </Text>
            </View>
          ) : complaints.length === 0 ? (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 80,
              }}
            >
              <View style={{ marginBottom: 16, opacity: 0.6 }}>
                <AppIcon icon="reports" size={64} color="#FFFFFF" />
              </View>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: "#FFFFFF",
                  marginBottom: 8,
                }}
              >
                No Reports Yet
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  textAlign: "center",
                  marginBottom: 24,
                  paddingHorizontal: 32,
                }}
              >
                You haven't submitted any reports yet. Tap the button below to
                create your first report.
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/report")}
                activeOpacity={0.8}
              >
                <View
                  style={{
                    paddingHorizontal: 24,
                    paddingVertical: 14,
                    borderRadius: 20,
                    shadowColor: "#64B5F6",
                    shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: 0.4,
                    shadowRadius: 12,
                    backgroundColor: "#64B5F6",
                  }}
                >
                  <Text style={{ color: "#FFFFFF", fontWeight: "700" }}>
                    Create First Report
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          ) : (
            complaints.map((complaint) => (
              <TouchableOpacity
                key={complaint.id}
                onPress={() =>
                  router.push(`/complaint-details?id=${complaint.id}`)
                }
                activeOpacity={0.9}
                style={{ marginBottom: 16 }}
              >
                <GlassContainer intensity={50}>
                  <View style={{ flexDirection: "row" }}>
                    {/* Complaint Photo */}
                    {complaint.photos && complaint.photos.length > 0 ? (
                      <Image
                        source={{
                          uri: complaint.photos[0].startsWith("data:")
                            ? complaint.photos[0]
                            : complaint.photos[0].startsWith("file://")
                            ? "https://via.placeholder.com/80x80/f0f0f0/999999?text=No+Image"
                            : complaint.photos[0],
                        }}
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: 12,
                          marginRight: 16,
                        }}
                        onError={() => {
                          console.log(
                            "Failed to load image:",
                            complaint.photos[0]
                          );
                        }}
                      />
                    ) : (
                      <View
                        style={{
                          width: 80,
                          height: 80,
                          backgroundColor: "rgba(255, 255, 255, 0.1)",
                          borderRadius: 12,
                          marginRight: 16,
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <AppIcon icon="camera" size={24} color="#FFFFFF" />
                      </View>
                    )}
                    {/* Complaint Info */}
                    <View style={{ flex: 1 }}>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          marginBottom: 8,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "700",
                            color: "#FFFFFF",
                            flex: 1,
                            marginRight: 8,
                          }}
                        >
                          {complaint.title}
                        </Text>
                        <View
                          style={{
                            backgroundColor:
                              complaint.status === "resolved"
                                ? "rgba(168, 230, 207, 0.3)"
                                : complaint.status === "in_progress"
                                ? "rgba(255, 165, 0, 0.3)"
                                : "rgba(100, 181, 246, 0.3)",
                            paddingHorizontal: 12,
                            paddingVertical: 6,
                            borderRadius: 12,
                            borderWidth: 1,
                            borderColor:
                              complaint.status === "resolved"
                                ? "#A8E6CF"
                                : complaint.status === "in_progress"
                                ? "#FFA500"
                                : "#64B5F6",
                          }}
                        >
                          <Text
                            style={{
                              color: "#FFFFFF",
                              fontSize: 10,
                              fontWeight: "700",
                            }}
                          >
                            {getStatusText(complaint.status)}
                          </Text>
                        </View>
                      </View>

                      <Text
                        style={{
                          color: "rgba(255, 255, 255, 0.7)",
                          fontSize: 13,
                          marginBottom: 8,
                        }}
                      >
                        {complaint.description &&
                        complaint.description.length > 60
                          ? complaint.description.substring(0, 60) + "..."
                          : complaint.description}
                      </Text>

                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          marginBottom: 8,
                        }}
                      >
                        <AppIcon
                          icon="location"
                          size={12}
                          color="rgba(255, 255, 255, 0.7)"
                        />
                        <Text
                          style={{
                            color: "rgba(255, 255, 255, 0.7)",
                            fontSize: 12,
                            marginLeft: 6,
                          }}
                        >
                          {complaint.address || "No address"}
                        </Text>
                      </View>

                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Text
                          style={{
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: 12,
                          }}
                        >
                          {new Date(complaint.created_at).toLocaleDateString()}
                        </Text>
                        <View
                          style={{ flexDirection: "row", alignItems: "center" }}
                        >
                          <View style={{ marginRight: 6 }}>
                            <AppIcon
                              icon={getStatusIconName(complaint.status)}
                              size={14}
                              color="#64B5F6"
                            />
                          </View>
                          <Text
                            style={{
                              color: "#64B5F6",
                              fontSize: 12,
                              fontWeight: "600",
                            }}
                          >
                            View Details
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </GlassContainer>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>

        {/* Bottom Navigation */}
        <GlassContainer
          intensity={60}
          style={{ borderRadius: 0, paddingVertical: 12 }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <TouchableOpacity
              style={{
                alignItems: "center",
                paddingVertical: 8,
                paddingHorizontal: 16,
              }}
              onPress={() => router.push("/dashboard")}
            >
              <Text style={{ fontSize: 24, marginBottom: 4 }}>🏠</Text>
              <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: 11 }}>
                Home
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                alignItems: "center",
                paddingVertical: 8,
                paddingHorizontal: 16,
              }}
            >
              <AppIcon icon="reports" size={24} color="#64B5F6" />
              <Text
                style={{ color: "#64B5F6", fontWeight: "700", fontSize: 11 }}
              >
                My Reports
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                alignItems: "center",
                paddingVertical: 8,
                paddingHorizontal: 16,
              }}
              onPress={() => router.push("/nearby-issues")}
            >
              <AppIcon icon="map" size={24} color="rgba(255, 255, 255, 0.7)" />
              <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: 11 }}>
                Nearby
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                alignItems: "center",
                paddingVertical: 8,
                paddingHorizontal: 16,
              }}
              onPress={() => router.push("/profile")}
            >
              <AppIcon
                icon="profile"
                size={24}
                color="rgba(255, 255, 255, 0.7)"
              />
              <Text style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: 11 }}>
                Profile
              </Text>
            </TouchableOpacity>
          </View>
        </GlassContainer>
      </SafeAreaView>
    </SafeAreaView>
  );
};

export default MyComplaints;
