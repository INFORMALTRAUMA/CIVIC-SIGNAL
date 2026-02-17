import { API_BASE_URL } from "@/lib/config"

export type Issue = {
  id: string
  title: string
  description: string
  status: "open" | "in_progress" | "resolved" | "closed"
  priority_score: number
  upvote_count: number
  report_count: number
  ward_id: string | null
  created_at?: string
}

const networkHint = (endpoint: string) =>
  `Network request failed for ${endpoint}. Check EXPO_PUBLIC_API_BASE_URL (${API_BASE_URL}) and ensure web backend is running.`

export async function fetchIssues(limit = 20): Promise<Issue[]> {
  const response = await fetch(`${API_BASE_URL}/api/issues?limit=${limit}`)
  const payload = await response.json()
  if (!response.ok) {
    throw new Error(payload?.error ?? "Failed to load issues")
  }
  return payload?.data ?? []
}

export async function fetchIssueById(id: string): Promise<Issue> {
  const response = await fetch(`${API_BASE_URL}/api/issues/${id}`)
  const payload = await response.json()
  if (!response.ok) {
    throw new Error(payload?.error ?? "Failed to load issue")
  }
  return payload?.data
}

export async function createIssue(input: {
  title: string
  description: string
  severity: number
  lat: number
  lng: number
  createdBy: string
  address?: string
}) {
  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}/api/issues`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input)
    })
  } catch {
    throw new Error(networkHint("/api/issues"))
  }
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(payload?.error ?? "Failed to submit signal")
  }
  return payload?.data as Issue
}

export async function fetchIssueVerificationCount(issueId: string): Promise<number> {
  const response = await fetch(`${API_BASE_URL}/api/issues/verifications?ids=${issueId}`)
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(payload?.error ?? "Failed to load verification count")
  }
  return Number(payload?.data?.[issueId] ?? 0)
}

export async function fetchUserVerificationStatus(issueId: string, userId: string): Promise<boolean> {
  const response = await fetch(
    `${API_BASE_URL}/api/issues/${issueId}/verification?userId=${encodeURIComponent(userId)}`
  )
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(payload?.error ?? "Failed to load verification status")
  }
  return Boolean(payload?.data?.verified)
}

export async function verifyIssueResolution(issueId: string, userId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/issues/${issueId}/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId })
  })
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(payload?.error ?? "Failed to verify issue")
  }
}

type MediaUploadAsset = {
  uri: string
  fileName?: string | null
  mimeType?: string | null
  type?: string | null
}

const inferMimeType = (asset: MediaUploadAsset) => {
  if (asset.mimeType) return asset.mimeType
  if (asset.type === "video") return "video/mp4"
  return "image/jpeg"
}

const inferFileName = (asset: MediaUploadAsset, index: number) => {
  if (asset.fileName) return asset.fileName
  const ext = asset.type === "video" ? "mp4" : "jpg"
  return `upload-${Date.now()}-${index}.${ext}`
}

export async function uploadIssueMedia(input: {
  issueId: string
  userId: string
  assets: MediaUploadAsset[]
}): Promise<string[]> {
  const urls: string[] = []

  for (let index = 0; index < input.assets.length; index += 1) {
    const asset = input.assets[index]
    const formData = new FormData()
    formData.append("issueId", input.issueId)
    formData.append("userId", input.userId)
    formData.append("contentType", inferMimeType(asset))
    formData.append(
      "file",
      {
        uri: asset.uri,
        name: inferFileName(asset, index),
        type: inferMimeType(asset)
      } as unknown as Blob
    )

    let response: Response
    try {
      response = await fetch(`${API_BASE_URL}/api/issues/media`, {
        method: "POST",
        body: formData
      })
    } catch {
      throw new Error(networkHint("/api/issues/media"))
    }
    const payload = await response.json().catch(() => null)
    if (!response.ok) {
      throw new Error(payload?.error ?? "Failed to upload media")
    }
    if (payload?.data?.url) {
      urls.push(String(payload.data.url))
    }
  }

  return urls
}
