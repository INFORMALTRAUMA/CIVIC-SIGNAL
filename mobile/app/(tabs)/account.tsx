import { Linking, Pressable, StyleSheet, Text, View } from "react-native"
import { API_BASE_URL } from "@/lib/config"
import { useAuth } from "@/lib/auth"

export default function AccountScreen() {
  const { user, signOut } = useAuth()

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Signed in</Text>
        <Text style={styles.copy}>{user?.email ?? user?.phone ?? "No user session"}</Text>
        <Pressable onPress={signOut} style={styles.linkBtn}>
          <Text style={styles.linkBtnText}>Sign out</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>API Base URL</Text>
        <Text style={styles.base}>{API_BASE_URL}</Text>
        <Pressable onPress={() => Linking.openURL(API_BASE_URL)} style={styles.linkBtn}>
          <Text style={styles.linkBtnText}>Open backend</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  card: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    backgroundColor: "#fff8ef",
    borderRadius: 18,
    padding: 14,
    gap: 8
  },
  title: { color: "#101512", fontWeight: "700", fontSize: 16 },
  copy: { color: "#2f3a33", lineHeight: 20 },
  label: { color: "#2f3a33", fontSize: 12, textTransform: "uppercase", letterSpacing: 1 },
  base: { color: "#101512", fontWeight: "600" },
  linkBtn: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#1e7a75",
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center"
  },
  linkBtnText: { color: "#1e7a75", fontWeight: "600" }
})
