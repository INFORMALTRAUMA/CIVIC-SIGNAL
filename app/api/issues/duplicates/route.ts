import { NextResponse } from "next/server"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { duplicateQuerySchema } from "@/lib/validators/issues"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const params = Object.fromEntries(searchParams.entries())
  const parsed = duplicateQuerySchema.safeParse(params)

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid query", details: parsed.error.flatten() }, { status: 400 })
  }

  const { lat, lng, query, radius, threshold } = parsed.data
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase.rpc("find_issue_duplicates", {
    lat,
    lng,
    query_text: query,
    radius_m: radius ?? 300,
    min_similarity: threshold ?? 0.2
  })

  if (error) {
    return NextResponse.json({ error: "Failed to fetch duplicates", details: String(error) }, { status: 500 })
  }

  return NextResponse.json({ data })
}
