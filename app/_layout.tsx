import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import "../i18n";
import i18n from "../i18n";
import { Provider as PaperProvider, MD3LightTheme } from "react-native-paper";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StripeProvider } from "@stripe/stripe-react-native";
import * as SplashScreen from "expo-splash-screen";

// 👇 Prevent splash screen from auto hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();

  useEffect(() => {
    const prepareApp = async () => {
      try {
        // 👇 Keep splash screen for 5 seconds
        await new Promise((resolve) => setTimeout(resolve, 5000));

        const lang = await AsyncStorage.getItem("appLanguage");

        if (!lang) {
          router.replace("/language");
        } else {
          i18n.changeLanguage(lang);
        }
      } catch (error) {
        console.error("Error checking language:", error);
        router.replace("/language");
      } finally {
        // 👇 Hide splash screen after everything is ready
        await SplashScreen.hideAsync();
      }
    };

    prepareApp();
  }, []);

  return (
    <StripeProvider
      publishableKey="pk_live_51S8ENdDgrgdXEt1S3E3pkRZ2XcW6xRc1oprPgBpDLdOsFExHPNoqU8U1Yrd8TIhSuThR2c0Womxi7HdsriInBp7s00yK8iknn3"
      merchantIdentifier="merchant.com.lamigra"
      urlScheme="lamigra"
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        <PaperProvider theme={MD3LightTheme}>
          <AuthProvider>
            <Stack>
              <Stack.Screen
                name="language"
                options={{ headerShown: false }}
              />

              <Stack.Screen
                name="(tabs)"
                options={{
                  headerShown: false,
                  headerBackTitle: "Back",
                }}
              />

              <Stack.Screen
                name="signin"
                options={{ headerTitle: "Sign In" }}
              />

              <Stack.Screen
                name="signup"
                options={{ headerTitle: "Sign Up" }}
              />

              <Stack.Screen
                name="PhoneVerificationScreen"
                options={{ headerShown: false }}
              />

              <Stack.Screen name="+not-found" />
            </Stack>
          </AuthProvider>
        </PaperProvider>
      </GestureHandlerRootView>
    </StripeProvider>
  );
}