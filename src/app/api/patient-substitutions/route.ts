import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { auth } from "@/lib/auth"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

    const db = await getDatabase()
    const patient = await db.collection("patients").findOne({ email: session.user.email })
    if (!patient) return NextResponse.json({ substitutions: [] })

    const subs = await db.collection("patient_substitutions")
      .find({ patientId: patient._id.toString() })
      .sort({ dateApplied: -1 })
      .toArray()

    return NextResponse.json({ substitutions: subs })
  } catch (error) {
    console.error("Erro ao buscar substituições:", error)
    return NextResponse.json({ error: "Erro" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.email) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

    const payload = await request.json()
    const db = await getDatabase()

    const patient = await db.collection("patients").findOne({ email: session.user.email })
    if (!patient) return NextResponse.json({ error: "Paciente não encontrado" }, { status: 404 })

    const doc: any = {
      patientId: patient._id.toString(),
      patientEmail: patient.email,
      originalPlanId: payload.originalPlanId || null,
      originalMeals: payload.originalMeals || {},
      modifiedMeals: payload.modifiedMeals || {},
      totalsOriginal: payload.totalsOriginal || {},
      totalsModified: payload.totalsModified || {},
      diffs: payload.diffs || {},
      dateApplied: payload.dateApplied ? new Date(payload.dateApplied) : new Date(),
      createdAt: new Date()
    }

    const result = await db.collection("patient_substitutions").insertOne(doc)

    return NextResponse.json({ message: "Substituição salva", id: result.insertedId }, { status: 201 })
  } catch (error) {
    console.error("Erro ao salvar substituição:", error)
    return NextResponse.json({ error: "Erro" }, { status: 500 })
  }
}
