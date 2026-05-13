import React, { useRef, useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, SafeAreaView } from "react-native";
import PagerView from "react-native-pager-view";
import { useRouter } from "expo-router";
import onboardingStyles from "../styles/HomeScreenStyles";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";

const OnboardingScreen = () => {
  const pagerRef = useRef(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [checking, setChecking] = useState(true);
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    const checkOnboarding = async () => {
      const seen = await AsyncStorage.getItem("hasSeenOnboarding");

      if (seen === "true") {
        router.replace("/report");
        return;
      }

      setChecking(false);
    };

    checkOnboarding();
  }, []);

  if (checking) return null; // 👈 prevents flicker

  const onboardingData = [
    {
      title: t("welcome"),
      description: t("description1"),
      image: require("../assets/images/onboarding1.png"),
    },
    {
      title: t("stay_safe"),
      description: t("description2"),
      image: require("../assets/images/onboarding3.png"),
    },
    {
      title: t("report_fast"),
      description: t("description3"),
      image: require("../assets/images/onboarding2.png"),
    },
    {
      title: t("private_secure"),
      description: t("description4"),
      image: require("../assets/images/onboarding4.png"),
    },
    {
      title: t("support"),
      description: t("description5"),
      image: require("../assets/images/onboarding5.png"),
    },
  ];

  const finishOnboarding = async () => {
    await AsyncStorage.setItem("hasSeenOnboarding", "true");
    router.replace("/report");
  };

  const handleNext = () => {
    if (pageIndex < onboardingData.length - 1) {
      pagerRef.current.setPage(pageIndex + 1);
    } else {
      finishOnboarding();
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem("hasSeenOnboarding", "true");
    router.replace("/report");
  };

  const onPageSelected = (e) => {
    setPageIndex(e.nativeEvent.position);
  };

  return (
    <SafeAreaView style={onboardingStyles.container}>
      <PagerView
        style={onboardingStyles.pagerView}
        initialPage={0}
        onPageSelected={onPageSelected}
        ref={pagerRef}
      >
        {onboardingData.map((item, index) => (
          <View key={index} style={onboardingStyles.page}>
            <Image source={item.image} style={onboardingStyles.image} />
            <Text style={onboardingStyles.title}>{item.title}</Text>
            <Text style={onboardingStyles.description}>{item.description}</Text>
          </View>
        ))}
      </PagerView>

      <View style={onboardingStyles.dotsContainer}>
        {onboardingData.map((_, i) => (
          <View
            key={i}
            style={[
              onboardingStyles.dot,
              {
                width: pageIndex === i ? 30 : 12,
                backgroundColor: pageIndex === i ? "#2596be" : "#D1D5DB",
                opacity: pageIndex === i ? 1 : 0.5,
              },
            ]}
          />
        ))}
      </View>

      <View style={onboardingStyles.navContainer}>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={onboardingStyles.skipButton}>{t("skip")}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext} style={onboardingStyles.nextButton}>
          <Text style={onboardingStyles.nextButtonText}>
            {pageIndex === onboardingData.length - 1 ? t("get_started") : t("next")}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
