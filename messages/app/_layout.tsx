import { Stack } from "expo-router";
import { SessionProvider, useSession } from "@/hooks/authContext";
import SplashScreenController from "./splash";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  console.log('_layout root render');
  return (
    <SessionProvider>
      <SplashScreenController />
      <RootNavigator />
    </SessionProvider>
  );
}

function RootNavigator() {
  const { session, isLoading } = useSession();
  console.log("main layout");
  console.log(isLoading);
  console.log(session);

  return (
    <SafeAreaProvider>
    <Stack screenOptions={{ headerShown: false }} >
      <Stack.Protected guard={!session}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)/login" />
      </Stack.Protected>

      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(app)" />
        <Stack.Screen name="chat" />
      </Stack.Protected>
    </Stack>
    </SafeAreaProvider>
  );
}

