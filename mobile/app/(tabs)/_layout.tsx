import { Tabs } from "expo-router"
import { Redirect } from "expo-router"
import { ActivityIndicator, View } from "react-native"
import { useAuth } from "@/lib/auth"

export default function TabsLayout() {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#f7f2e8" }}>
        <ActivityIndicator color="#1e7a75" />
      </View>
    )
  }

  if (!session) {
    return <Redirect href="/sign-in" />
  }

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#fff8ef" },
        headerTintColor: "#101512",
        tabBarStyle: { backgroundColor: "#fff8ef", borderTopColor: "#e5dccd" },
        tabBarActiveTintColor: "#1e7a75",
        tabBarInactiveTintColor: "#2f3a33"
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Feed", headerTitle: "Citizen Feed" }} />
      <Tabs.Screen name="report" options={{ title: "Report", headerTitle: "Report Signal" }} />
      <Tabs.Screen name="account" options={{ title: "Account", headerTitle: "Account" }} />
    </Tabs>
  )
}
