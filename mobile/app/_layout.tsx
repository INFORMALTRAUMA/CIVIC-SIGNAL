import { Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { AuthProvider } from "@/lib/auth"

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#fff8ef" },
          headerTintColor: "#101512",
          contentStyle: { backgroundColor: "#f7f2e8" }
        }}
      >
        <Stack.Screen name="sign-in" options={{ title: "Sign in" }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="issue/[id]" options={{ title: "Signal detail" }} />
      </Stack>
    </AuthProvider>
  )
}
