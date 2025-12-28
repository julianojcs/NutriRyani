import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

export async function GET() {
  try {
    const db = await getDatabase()
    // Return the first settings document found (assumes single nutritionist)
    const settings = await db.collection("settings").findOne({})

    const defaults = {
      thresholdProteins: 10,
      thresholdLipids: 10,
      thresholdCarbs: 10,
      thresholdFiber: 10
    }

    return NextResponse.json({ settings: settings || defaults })
  } catch (error) {
    console.error("Erro ao buscar settings global:", error)
    return NextResponse.json({ error: "Erro ao buscar settings" }, { status: 500 })
  }
}
