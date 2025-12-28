import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search") || ""
    const limit = parseInt(searchParams.get("limit") || "50")

    const db = await getDatabase()

    let query = {}
    if (search) {
      query = {
        name: { $regex: search, $options: "i" }
      }
    }

    const foods = await db.collection("foods")
      .find(query)
      .limit(limit)
      .toArray()

    return NextResponse.json({ foods })
  } catch (error) {
    console.error("Erro ao buscar alimentos:", error)
    return NextResponse.json(
      { error: "Erro ao buscar alimentos" },
      { status: 500 }
    )
  }
}
