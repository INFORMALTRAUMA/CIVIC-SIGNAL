import { useState } from "react"
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native"
import * as Location from "expo-location"
import * as ImagePicker from "expo-image-picker"
import { createIssue, uploadIssueMedia } from "@/lib/api"
import { useAuth } from "@/lib/auth"

export default function ReportScreen() {
  const { user } = useAuth()
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [severity, setSeverity] = useState("3")
  const [lat, setLat] = useState("")
  const [lng, setLng] = useState("")
  const [media, setMedia] = useState<ImagePicker.ImagePickerAsset[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [uploadingMedia, setUploadingMedia] = useState(false)

  const useCurrentLocation = async () => {
    const permission = await Location.requestForegroundPermissionsAsync()
    if (permission.status !== "granted") {
      Alert.alert("Location denied", "Please allow location to autofill coordinates.")
      return
    }
    const current = await Location.getCurrentPositionAsync({})
    setLat(current.coords.latitude.toFixed(6))
    setLng(current.coords.longitude.toFixed(6))
  }

  const submit = async () => {
    if (!user) {
      Alert.alert("Sign in required", "Please sign in to submit a signal.")
      return
    }
    if (!title.trim() || !description.trim() || !lat || !lng) {
      Alert.alert("Missing fields", "Title, description and coordinates are required.")
      return
    }

    setSubmitting(true)
    try {
      const created = await createIssue({
        title: title.trim(),
        description: description.trim(),
        severity: Number(severity) || 3,
        lat: Number(lat),
        lng: Number(lng),
        createdBy: user.id
      })

      let uploadedCount = 0
      let mediaWarning: string | null = null
      if (media.length > 0) {
        setUploadingMedia(true)
        try {
          const uploaded = await uploadIssueMedia({
            issueId: created.id,
            userId: user.id,
            assets: media
          })
          uploadedCount = uploaded.length
        } catch (err) {
          mediaWarning = err instanceof Error ? err.message : "Media upload failed"
        } finally {
          setUploadingMedia(false)
        }
      }

      if (mediaWarning) {
        Alert.alert(
          "Signal submitted",
          `Issue ${created.id.slice(0, 8)} created, but media upload failed.\n\n${mediaWarning}`
        )
      } else {
        Alert.alert(
          "Signal submitted",
          uploadedCount > 0
            ? `Issue ${created.id.slice(0, 8)} created with ${uploadedCount} media file(s).`
            : `Issue ${created.id.slice(0, 8)} created successfully.`
        )
      }
      setTitle("")
      setDescription("")
      setSeverity("3")
      setLat("")
      setLng("")
      setMedia([])
    } catch (error) {
      Alert.alert("Submit failed", error instanceof Error ? error.message : "Unknown error")
    } finally {
      setUploadingMedia(false)
      setSubmitting(false)
    }
  }

  const pickFromLibrary = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!permission.granted) {
      Alert.alert("Permission required", "Allow photo library access to attach evidence.")
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsMultipleSelection: true,
      quality: 0.8
    })
    if (result.canceled) return
    setMedia((current) => [...current, ...result.assets])
  }

  const captureFromCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync()
    if (!permission.granted) {
      Alert.alert("Permission required", "Allow camera access to capture evidence.")
      return
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images", "videos"],
      quality: 0.8
    })
    if (result.canceled) return
    setMedia((current) => [...current, ...result.assets])
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput value={title} onChangeText={setTitle} placeholder="Open manhole near market" style={styles.input} />

      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Describe issue impact and landmarks"
        style={[styles.input, styles.textArea]}
        multiline
      />

      <Text style={styles.label}>Severity (1-5)</Text>
      <TextInput value={severity} onChangeText={setSeverity} keyboardType="number-pad" style={styles.input} />

      <View style={styles.locationRow}>
        <View style={styles.coordWrap}>
          <Text style={styles.label}>Latitude</Text>
          <TextInput value={lat} onChangeText={setLat} style={styles.input} keyboardType="decimal-pad" />
        </View>
        <View style={styles.coordWrap}>
          <Text style={styles.label}>Longitude</Text>
          <TextInput value={lng} onChangeText={setLng} style={styles.input} keyboardType="decimal-pad" />
        </View>
      </View>

      <Pressable style={styles.secondaryBtn} onPress={useCurrentLocation}>
        <Text style={styles.secondaryBtnText}>Use current location</Text>
      </Pressable>

      <View style={styles.mediaCard}>
        <Text style={styles.mediaTitle}>Attach media (optional)</Text>
        <Text style={styles.mediaCopy}>Add photos/videos for stronger evidence.</Text>
        <View style={styles.mediaActions}>
          <Pressable style={styles.mediaBtn} onPress={pickFromLibrary} disabled={submitting}>
            <Text style={styles.mediaBtnText}>Choose from gallery</Text>
          </Pressable>
          <Pressable style={styles.mediaBtn} onPress={captureFromCamera} disabled={submitting}>
            <Text style={styles.mediaBtnText}>Capture now</Text>
          </Pressable>
        </View>
        {media.length > 0 && (
          <View style={styles.mediaList}>
            {media.map((asset, index) => (
              <Text key={`${asset.uri}-${index}`} style={styles.mediaItem} numberOfLines={1}>
                {asset.fileName ?? `${asset.type ?? "media"} ${index + 1}`}
              </Text>
            ))}
            <Pressable onPress={() => setMedia([])} disabled={submitting}>
              <Text style={styles.clearMedia}>Clear attachments</Text>
            </Pressable>
          </View>
        )}
        {uploadingMedia ? <Text style={styles.uploadingText}>Uploading media...</Text> : null}
      </View>

      <Pressable style={[styles.primaryBtn, submitting && styles.disabled]} onPress={submit} disabled={submitting}>
        <Text style={styles.primaryBtnText}>{submitting ? "Submitting..." : "Submit signal"}</Text>
      </Pressable>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 10 },
  label: { fontSize: 12, color: "#2f3a33", textTransform: "uppercase", letterSpacing: 1 },
  input: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    backgroundColor: "#fff8ef",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#101512"
  },
  textArea: { minHeight: 120, textAlignVertical: "top" },
  locationRow: { flexDirection: "row", gap: 10 },
  coordWrap: { flex: 1 },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: "#1e7a75",
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 8
  },
  secondaryBtnText: { color: "#1e7a75", fontWeight: "600" },
  mediaCard: {
    borderWidth: 1,
    borderColor: "#e5dccd",
    backgroundColor: "#fff8ef",
    borderRadius: 14,
    padding: 12,
    gap: 8,
    marginTop: 8
  },
  mediaTitle: { color: "#101512", fontWeight: "700" },
  mediaCopy: { color: "#2f3a33", fontSize: 12 },
  mediaActions: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  mediaBtn: {
    borderWidth: 1,
    borderColor: "#1e7a75",
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: 12
  },
  mediaBtnText: { color: "#1e7a75", fontWeight: "600", fontSize: 12, textTransform: "uppercase" },
  mediaList: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#e5dccd",
    borderRadius: 12,
    padding: 10,
    gap: 6,
    backgroundColor: "#fff"
  },
  mediaItem: { color: "#2f3a33", fontSize: 12 },
  clearMedia: { color: "#b42318", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.6, marginTop: 4 },
  uploadingText: { color: "#2f3a33", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.6 },
  primaryBtn: {
    backgroundColor: "#101512",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4
  },
  primaryBtnText: { color: "#fff8ef", fontWeight: "700", textTransform: "uppercase", letterSpacing: 1.5 },
  disabled: { opacity: 0.6 }
})
