import { useCallback, useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from "react-native"
import { useRouter } from "expo-router"
import { fetchIssues, type Issue } from "@/lib/api"

export default function FeedScreen() {
  const router = useRouter()
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      setError(null)
      const data = await fetchIssues(20)
      setIssues(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load feed")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#1e7a75" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={issues}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load() }} />}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/issue/${item.id}`)} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.score}>{item.priority_score.toFixed(1)}</Text>
            </View>
            <Text numberOfLines={2} style={styles.copy}>{item.description}</Text>
            <View style={styles.row}>
              <Text style={styles.meta}>{item.status.replace("_", " ")}</Text>
              <Text style={styles.meta}>{item.upvote_count} upvotes</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.copy}>No signals found.</Text>}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  list: { padding: 16, gap: 12 },
  card: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    borderRadius: 18,
    backgroundColor: "#fff8ef",
    padding: 14,
    gap: 8
  },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { color: "#101512", fontWeight: "700", flex: 1, paddingRight: 8 },
  score: { color: "#101512", fontWeight: "700" },
  copy: { color: "#2f3a33", fontSize: 13, lineHeight: 18 },
  meta: { color: "#2f3a33", fontSize: 12, textTransform: "uppercase" },
  error: { color: "#b42318", paddingHorizontal: 16, paddingTop: 12 }
})
