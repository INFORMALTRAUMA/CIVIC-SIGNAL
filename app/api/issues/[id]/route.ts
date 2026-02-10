import { NextResponse } from "next/server"
import { getIssue, updateIssue, addUpvote, addReport } from "@/lib/db/issues"
import { updateIssueSchema } from "@/lib/validators/issues"

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  try {
    const issue = await getIssue(id)
    return NextResponse.json({ data: issue })
  } catch (error) {
    return NextResponse.json({ error: "Issue not found", details: String(error) }, { status: 404 })
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const body = await request.json().catch(() => null)
  const parsed = updateIssueSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload", details: parsed.error.flatten() }, { status: 400 })
  }

  try {
    const issue = await updateIssue(id, parsed.data)
    return NextResponse.json({ data: issue })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update issue", details: String(error) }, { status: 500 })
  }
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  const body = await request.json().catch(() => null)

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 })
  }

  if (body.action === "upvote" && typeof body.userId === "string") {
    try {
      await addUpvote(id, body.userId)
      return NextResponse.json({ ok: true })
    } catch (error) {
      return NextResponse.json({ error: "Failed to upvote", details: String(error) }, { status: 500 })
    }
  }

  if (body.action === "report" && typeof body.userId === "string") {
    try {
      await addReport(id, body.userId, typeof body.note === "string" ? body.note : undefined)
      return NextResponse.json({ ok: true })
    } catch (error) {
      return NextResponse.json({ error: "Failed to report", details: String(error) }, { status: 500 })
    }
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 })
}
