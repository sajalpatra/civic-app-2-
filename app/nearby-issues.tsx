import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { useTheme } from "../contexts/ThemeContext";
import { DatabaseService } from "../lib/database";
import { GradientBlob } from "../components/GradientBlob";

type IssueApiItem = {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  description?: string;
};

const toRad = (deg: number) => (deg * Math.PI) / 180;

// Haversine distance in kilometers
const haversineKm = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const RADIUS_KM = 20;

const escapeForScript = (value: unknown) =>
  JSON.stringify(value).replace(/<\//g, "<\\/");

const buildMapHtml = (params: {
  user: { latitude: number; longitude: number };
  issues: IssueApiItem[];
}) => {
  const userJson = escapeForScript(params.user);
  const issuesJson = escapeForScript(params.issues);

  return `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
    <link
      href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css"
      rel="stylesheet"
    />
    <script src="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"></script>
    <style>
      html, body { margin: 0; padding: 0; height: 100%; width: 100%; background: #0a0a1a; }
      #map { position: absolute; inset: 0; }
      .maplibregl-popup-content { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial; }
    </style>
  </head>
  <body>
    <div id="map"></div>
    <script>
      const user = ${userJson};
      const issues = ${issuesJson};

      const map = new maplibregl.Map({
        container: 'map',
        style: 'https://demotiles.maplibre.org/style.json',
        center: [user.longitude, user.latitude],
        zoom: 12
      });

      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

      const userMarker = new maplibregl.Marker({ color: '#3B82F6' })
        .setLngLat([user.longitude, user.latitude])
        .setPopup(new maplibregl.Popup({ offset: 18 }).setHTML('<b>Your Location</b>'))
        .addTo(map);

      const bounds = new maplibregl.LngLatBounds([user.longitude, user.latitude], [user.longitude, user.latitude]);

      issues.forEach((it) => {
        const lngLat = [it.longitude, it.latitude];
        bounds.extend(lngLat);

        const desc = (it.description || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const title = (it.title || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const html = '<b>' + title + '</b>' + (desc ? '<br/>' + desc : '');

        new maplibregl.Marker({ color: '#F59E0B' })
          .setLngLat(lngLat)
          .setPopup(new maplibregl.Popup({ offset: 18 }).setHTML(html))
          .addTo(map);
      });

      map.on('load', () => {
        try {
          map.fitBounds(bounds, { padding: 60, maxZoom: 14, duration: 500 });
        } catch (e) {}
      });
    </script>
  </body>
</html>`;
};

const NearbyIssues = () => {
  const router = useRouter();
  const { isDark } = useTheme();

  const [isLoading, setIsLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [issues, setIssues] = useState<IssueApiItem[]>([]);

  const load = async (cancelledRef: { cancelled: boolean }) => {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      setPermissionDenied(false);

      // 1) Permission + current location
      const perm = await Location.requestForegroundPermissionsAsync();
      if (perm.status !== "granted") {
        if (!cancelledRef.cancelled) {
          setPermissionDenied(true);
          setIsLoading(false);
        }
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const loc = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      if (!cancelledRef.cancelled) setUserLocation(loc);

      // 2) Fetch issues from backend
      // If EXPO_PUBLIC_ISSUES_API_URL is set, fetch from it.
      // Otherwise fallback to Supabase via DatabaseService (keeps app working).
      const apiUrl = process.env.EXPO_PUBLIC_ISSUES_API_URL;
      if (apiUrl) {
        const res = await fetch(apiUrl);
        if (!res.ok) throw new Error(`Issues API error: ${res.status}`);
        const json = await res.json();
        const list: any[] = Array.isArray(json)
          ? json
          : Array.isArray(json?.data)
          ? json.data
          : [];
        const mapped: IssueApiItem[] = list
          .filter(
            (x) =>
              x &&
              x.id &&
              typeof x.latitude === "number" &&
              typeof x.longitude === "number"
          )
          .map((x) => ({
            id: String(x.id),
            title: String(x.title ?? "Untitled"),
            latitude: Number(x.latitude),
            longitude: Number(x.longitude),
            description: x.description ? String(x.description) : undefined,
          }));
        if (!cancelledRef.cancelled) setIssues(mapped);
      } else {
        const reports = await DatabaseService.getUserReports();
        const mapped: IssueApiItem[] = reports
          .filter(
            (r) =>
              typeof r.location_latitude === "number" &&
              typeof r.location_longitude === "number"
          )
          .map((r) => ({
            id: r.id,
            title: r.title,
            latitude: r.location_latitude as number,
            longitude: r.location_longitude as number,
            description: r.description,
          }));
        if (!cancelledRef.cancelled) setIssues(mapped);
      }
    } catch (e: any) {
      console.error("NearbyIssues map error:", e);
      if (!cancelledRef.cancelled)
        setErrorMessage(e?.message || "Something went wrong.");
    } finally {
      if (!cancelledRef.cancelled) setIsLoading(false);
    }
  };

  const issuesInRange = useMemo(() => {
    if (!userLocation) return [];
    return issues.filter((issue) => {
      const d = haversineKm(
        userLocation.latitude,
        userLocation.longitude,
        issue.latitude,
        issue.longitude
      );
      return d <= RADIUS_KM;
    });
  }, [issues, userLocation]);

  const mapRegion: Region | null = useMemo(() => {
    if (!userLocation) return null;
    return {
      latitude: userLocation.latitude,
      longitude: userLocation.longitude,
      latitudeDelta: 0.12,
      longitudeDelta: 0.12,
    };
  }, [userLocation]);

  useEffect(() => {
    const cancelledRef = { cancelled: false };
    load(cancelledRef);
    return () => {
      cancelledRef.cancelled = true;
    };
  }, []);

  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0a0a1a" }}>
        <StatusBar barStyle="light-content" backgroundColor="#0a0a1a" />
        <GradientBlob
          size={300}
          colors={["#B19CD9", "#8B7FC7"]}
          style={{ top: -80, right: -100 }}
          blur
        />
        <GradientBlob
          size={280}
          colors={["#64B5F6", "#42A5F5"]}
          style={{ top: 250, left: -100 }}
          blur
        />
        <GradientBlob
          size={260}
          colors={["#A8E6CF", "#56C596"]}
          style={{ bottom: 100, right: -80 }}
          blur
        />

        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text
            style={{ marginTop: 12, color: isDark ? "#D1D5DB" : "#4B5563" }}
          >
            Loading map and nearby issues...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (permissionDenied) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0a0a1a" }}>
        <StatusBar barStyle="light-content" backgroundColor="#0a0a1a" />
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          }}
        >
          <Text
            style={{
              color: "#FFFFFF",
              fontSize: 18,
              fontWeight: "600",
              marginBottom: 8,
            }}
          >
            Location permission required
          </Text>
          <Text
            style={{ color: "#D1D5DB", textAlign: "center", marginBottom: 16 }}
          >
            Enable location permission to show issues within {RADIUS_KM} km.
          </Text>
          <TouchableOpacity
            onPress={() => {
              const cancelledRef = { cancelled: false };
              load(cancelledRef);
            }}
            style={{
              backgroundColor: "#2563EB",
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 10,
            }}
          >
            <Text style={{ color: "#FFFFFF", fontWeight: "600" }}>
              Try Again
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              marginTop: 10,
              paddingHorizontal: 16,
              paddingVertical: 10,
            }}
          >
            <Text style={{ color: "#D1D5DB" }}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0a0a1a" }}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a1a" />

      <GradientBlob
        size={300}
        colors={["#B19CD9", "#8B7FC7"]}
        style={{ top: -80, right: -100 }}
        blur
      />
      <GradientBlob
        size={280}
        colors={["#64B5F6", "#42A5F5"]}
        style={{ top: 250, left: -100 }}
        blur
      />
      <GradientBlob
        size={260}
        colors={["#A8E6CF", "#56C596"]}
        style={{ bottom: 100, right: -80 }}
        blur
      />

      {/* Header (minimal) */}
      <View
        style={{
          paddingTop: 12,
          paddingBottom: 12,
          paddingHorizontal: 16,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ paddingVertical: 8, paddingHorizontal: 10 }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 18 }}>←</Text>
        </TouchableOpacity>
        <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "700" }}>
          Nearby Issues (within {RADIUS_KM} km)
        </Text>
        <View style={{ width: 32 }} />
      </View>

      {errorMessage ? (
        <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}>
          <Text style={{ color: "#FCA5A5" }}>{errorMessage}</Text>
        </View>
      ) : null}

      <View style={{ flex: 1 }}>
        {userLocation ? (
          <>
            <WebView
              originWhitelist={["*"]}
              source={{
                html: buildMapHtml({
                  user: userLocation,
                  issues: issuesInRange,
                }),
              }}
              javaScriptEnabled
              domStorageEnabled
              style={{ flex: 1, backgroundColor: "#0a0a1a" }}
            />

            {issuesInRange.length === 0 ? (
              <View
                style={{
                  position: "absolute",
                  left: 16,
                  right: 16,
                  bottom: 16,
                  backgroundColor: "rgba(17, 24, 39, 0.9)",
                  padding: 14,
                  borderRadius: 14,
                }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontWeight: "700",
                    marginBottom: 4,
                  }}
                >
                  No nearby issues
                </Text>
                <Text style={{ color: "#D1D5DB" }}>
                  No issues found within {RADIUS_KM} km of your location.
                </Text>
              </View>
            ) : null}
          </>
        ) : (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              padding: 24,
            }}
          >
            <Text style={{ color: "#D1D5DB", textAlign: "center" }}>
              {Platform.OS === "web"
                ? "Location is not available on web."
                : "Could not determine your location."}
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default NearbyIssues;
