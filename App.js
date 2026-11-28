
import "./global.css";

import React, { useState, useEffect, useRef } from "react";
import {
  StatusBar,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  BackHandler,
  Alert,
} from "react-native";

import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import { WebView } from "react-native-webview";
import { ArrowLeft } from "lucide-react-native";
import NetInfo from "@react-native-community/netinfo";

import Header from "./src/components/Header";
import SearchBar from "./src/components/SearchBar";
import HeroBanner from "./src/components/HeroBanner";
import CategoryFilters from "./src/components/CategoryFilters";
import CourseSection from "./src/components/CourseSection";
import SelectionStats from "./src/components/SelectionStats";
import StudentCard from "./src/components/StudentCard";
import BottomTabBar from "./src/components/BottomTabBar";

const PRACTICE_URL = "https://examduo.ai/cat/practice";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("Home");
  const [showWebView, setShowWebView] = useState(false);
  const [canGoBack, setCanGoBack] = useState(false);

  const webViewRef = useRef(null);
  const previousWifiStatus = useRef(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const isWifiConnected = state.type === "wifi";

      if (previousWifiStatus.current === null) {
        previousWifiStatus.current = isWifiConnected;
        return;
      }

      if (previousWifiStatus.current !== isWifiConnected) {
        previousWifiStatus.current = isWifiConnected;

        Alert.alert(
          "Network Status",
          isWifiConnected
            ? "Connected to Wi-Fi Network"
            : "Not Connected to Wi-Fi Network"
        );
      }
    });

    return () => unsubscribe();
  }, []);

  const openPractice = () => {
    setShowWebView(true);
  };

  const closeWebView = () => {
    setShowWebView(false);
    setCanGoBack(false);
  };

  useEffect(() => {
    if (!showWebView) return;

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (canGoBack) {
          webViewRef.current?.goBack();
        } else {
          closeWebView();
        }

        return true;
      }
    );

    return () => subscription.remove();
  }, [showWebView, canGoBack]);

  return (
    <SafeAreaProvider>
      <SafeAreaView
        edges={["top", "bottom"]}
        className="flex-1 bg-white"
      >
        <StatusBar
          backgroundColor="#FFFFFF"
          barStyle="dark-content"
          translucent={false}
        />

        {showWebView ? (
          <View className="flex-1 bg-white">

            <View className="flex-row items-center px-4 py-3 border-b border-gray-200">
              <TouchableOpacity
                onPress={closeWebView}
                className="p-2"
              >
                <ArrowLeft size={23} color="#292929" />
              </TouchableOpacity>

              <Text className="text-[16px] font-bold text-[#292929] ml-3">
                ExamDuo Practice
              </Text>
            </View>

            <WebView
              ref={webViewRef}
              source={{ uri: PRACTICE_URL }}
              onNavigationStateChange={(navState) => {
                setCanGoBack(navState.canGoBack);
              }}
              javaScriptEnabled
              domStorageEnabled
              startInLoadingState
              style={{ flex: 1 }}
            />

          </View>
        ) : (
          <View className="flex-1">

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 16,
                paddingTop: 8,
                paddingBottom: 20,
              }}
            >
              <Header />

              <View className="mt-3">
                <SearchBar
                  value={search}
                  onChangeText={setSearch}
                />
              </View>

              <HeroBanner onEnroll={openPractice} />

              <View className="mt-6">
                <Text className="text-[20px] font-extrabold text-[#292929] mb-3">
                  Recommended for you
                </Text>

                <CategoryFilters
                  selected={category}
                  onSelect={setCategory}
                />
              </View>

              <CourseSection onEnroll={openPractice} />

              <SelectionStats />

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="mt-3"
                contentContainerStyle={{
                  paddingRight: 16,
                  gap: 12,
                }}
              >
                <StudentCard
                  name="Udyan Goyal"
                  rank="AIR 66"
                />

                <StudentCard
                  name="Dhruvi Chhabra"
                />
              </ScrollView>

              <View className="h-20" />

            </ScrollView>

            <BottomTabBar
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
