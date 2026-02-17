import { useEffect, useState } from "react"
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native"
import { useLocalSearchParams } from "expo-router"
import {
  fetchIssueById,
  fetchIssueVerificationCount,
  fetchUserVerificationStatus,
  verifyIssueResolution,
  type Issue
} from "@/lib/api"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"

export default function IssueDetailScreen() {
  const { user } = useAuth()
  const { id } = useLocalSearchParams<{ id: string }>()
  const [issue, setIssue] = useState<Issue | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [verificationCount, setVerificationCount] = useState(0)
  const [alreadyVerified, setAlreadyVerified] = useState(false)
  const [verifyBusy, setVerifyBusy] = useState(false)
  const [verifyError, setVerifyError] = useState<string | null>(null)
  const [verifySuccess, setVerifySuccess] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      if (!id) return
      try {
        setError(null)
        const data = await fetchIssueById(id)
        setIssue(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load issue")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [id])

  useEffect(() => {
    const loadVerification = async () => {
      if (!id) return
      try {
        const countPromise = fetchIssueVerificationCount(id)
        const verifiedPromise = user?.id ? fetchUserVerificationStatus(id, user.id) : Promise.resolve(false)
        const [count, verified] = await Promise.all([countPromise, verifiedPromise])
        setVerificationCount(count)
        setAlreadyVerified(verified)
      } catch {
        // Keep verification UI resilient even if this request fails.
      }
    }

    loadVerification()
  }, [id, user?.id])

  useEffect(() => {
    if (!id) return

    const channel = supabase
      .channel(`issue-detail-${id}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "issue_resolutions", filter: `issue_id=eq.${id}` },
        (payload) => {
          const next = payload.new as { verification_count?: number } | null
          if (typeof next?.verification_count === "number") {
            setVerificationCount(next.verification_count)
            return
          }
          if (payload.eventType === "DELETE") {
            setVerificationCount(0)
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "issue_verifications", filter: `issue_id=eq.${id}` },
        (payload) => {
          const next = payload.new as { user_id?: string } | null
          if (user?.id && next?.user_id === user.id) {
            setAlreadyVerified(true)
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "issues", filter: `id=eq.${id}` },
        (payload) => {
          const next = payload.new as Partial<Issue>
          if (!next.status) return
          setIssue((current) => (current ? { ...current, status: next.status as Issue["status"] } : current))
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [id, user?.id])

  const handleVerify = async () => {
    if (!id || !user?.id || verifyBusy || alreadyVerified) return
    setVerifyError(null)
    setVerifySuccess(null)
    setVerifyBusy(true)
    try {
      await verifyIssueResolution(id, user.id)
      const [count, verified] = await Promise.all([
        fetchIssueVerificationCount(id),
        fetchUserVerificationStatus(id, user.id)
      ])
      setVerificationCount(count)
      setAlreadyVerified(verified)
      setVerifySuccess("Thanks for confirming the resolution.")
    } catch (err) {
      setVerifyError(err instanceof Error ? err.message : "Unable to verify")
    } finally {
      setVerifyBusy(false)
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#1e7a75" />
      </View>
    )
  }

  if (error || !issue) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error ?? "Issue not found"}</Text>
      </View>
    )
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{issue.title}</Text>
        <Text style={styles.meta}>{issue.status.replace("_", " ")}</Text>
        <Text style={styles.copy}>{issue.description}</Text>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Priority</Text>
          <Text style={styles.statValue}>{issue.priority_score.toFixed(1)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Upvotes</Text>
          <Text style={styles.statValue}>{issue.upvote_count}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Reports</Text>
          <Text style={styles.statValue}>{issue.report_count}</Text>
        </View>
      </View>
      {issue.status === "resolved" && (
        <View style={styles.verifyCard}>
          <Text style={styles.verifyTitle}>Resolved? Verify</Text>
          <Text style={styles.verifyCopy}>Confirm whether this issue is actually fixed in your area.</Text>
          <View style={styles.verifyRow}>
            <Text style={styles.verifyChip}>{verificationCount} confirmations</Text>
            <Pressable
              onPress={handleVerify}
              disabled={verifyBusy || alreadyVerified || !user?.id}
              style={({ pressed }) => [
                styles.verifyButton,
                (pressed || verifyBusy || alreadyVerified || !user?.id) && styles.verifyButtonDisabled
              ]}
            >
              <Text style={styles.verifyButtonText}>
                {!user?.id ? "Sign in to verify" : alreadyVerified ? "Verified" : verifyBusy ? "Verifying..." : "Verify"}
              </Text>
            </Pressable>
          </View>
          <Text style={styles.verifyHint}>Only one verification per account.</Text>
          {verifyError ? <Text style={styles.verifyError}>{verifyError}</Text> : null}
          {verifySuccess ? <Text style={styles.verifySuccess}>{verifySuccess}</Text> : null}
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  card: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    backgroundColor: "#fff8ef",
    borderRadius: 18,
    padding: 14,
    gap: 8
  },
  title: { color: "#101512", fontSize: 20, fontWeight: "700" },
  meta: { color: "#2f3a33", textTransform: "uppercase", fontSize: 12 },
  copy: { color: "#2f3a33", lineHeight: 21 },
  statsRow: { flexDirection: "row", gap: 10 },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e5dccd",
    borderRadius: 14,
    backgroundColor: "#fff8ef",
    padding: 12,
    alignItems: "center"
  },
  statLabel: { color: "#2f3a33", fontSize: 12, textTransform: "uppercase" },
  statValue: { color: "#101512", fontWeight: "700", fontSize: 18, marginTop: 4 },
  error: { color: "#b42318" },
  verifyCard: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    borderRadius: 18,
    backgroundColor: "#fff8ef",
    padding: 14,
    gap: 8
  },
  verifyTitle: { color: "#101512", fontSize: 16, fontWeight: "700" },
  verifyCopy: { color: "#2f3a33", lineHeight: 19, fontSize: 13 },
  verifyRow: { marginTop: 6, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  verifyChip: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 12,
    color: "#2f3a33",
    textTransform: "uppercase"
  },
  verifyButton: {
    backgroundColor: "#101512",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  verifyButtonDisabled: { opacity: 0.6 },
  verifyButtonText: {
    color: "#fff8ef",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.7,
    fontWeight: "700"
  },
  verifyHint: { color: "#2f3a33", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.4 },
  verifyError: { color: "#b42318", fontSize: 12 },
  verifySuccess: { color: "#0f8a42", fontSize: 12 }
})
