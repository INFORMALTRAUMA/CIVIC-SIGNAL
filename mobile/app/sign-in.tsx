import { useState } from "react"
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import { Redirect } from "expo-router"
import { useAuth } from "@/lib/auth"

export default function SignInScreen() {
  const { session, signIn, signUp, loading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [mode, setMode] = useState<"signin" | "signup">("signin")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!loading && session) {
    return <Redirect href="/(tabs)" />
  }

  const handleSubmit = async () => {
    setBusy(true)
    setError(null)
    const fn = mode === "signin" ? signIn : signUp
    const result = await fn(email.trim(), password)
    if (result.error) {
      setError(result.error)
    }
    setBusy(false)
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Civic Signal</Text>
        <Text style={styles.copy}>{mode === "signin" ? "Sign in to continue" : "Create your account"}</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="you@example.com"
          style={styles.input}
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Password"
          style={styles.input}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable style={[styles.primaryBtn, busy && styles.disabled]} onPress={handleSubmit} disabled={busy}>
          {busy ? (
            <ActivityIndicator color="#fff8ef" />
          ) : (
            <Text style={styles.primaryBtnText}>{mode === "signin" ? "Sign in" : "Create account"}</Text>
          )}
        </Pressable>

        <Pressable onPress={() => setMode((value) => (value === "signin" ? "signup" : "signin"))}>
          <Text style={styles.switchText}>
            {mode === "signin" ? "No account? Create one" : "Already have an account? Sign in"}
          </Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16, backgroundColor: "#f7f2e8" },
  card: {
    width: "100%",
    maxWidth: 420,
    borderWidth: 1,
    borderColor: "#e5dccd",
    borderRadius: 20,
    backgroundColor: "#fff8ef",
    padding: 16,
    gap: 10
  },
  title: { fontSize: 24, fontWeight: "800", color: "#101512" },
  copy: { color: "#2f3a33" },
  input: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#101512"
  },
  primaryBtn: {
    backgroundColor: "#101512",
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 4
  },
  primaryBtnText: {
    color: "#fff8ef",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontWeight: "700"
  },
  switchText: { textAlign: "center", color: "#1e7a75", marginTop: 6, fontWeight: "600" },
  error: { color: "#b42318", fontSize: 12 },
  disabled: { opacity: 0.7 }
})
