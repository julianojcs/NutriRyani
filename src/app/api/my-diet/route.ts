import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { auth } from "@/lib/auth"

// API para buscar a dieta do paciente logado
export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Não autenticado" },
        { status: 401 }
      )
    }

    const db = await getDatabase()

    // Buscar o paciente pelo email do usuário logado
    const patient = await db.collection("patients").findOne({
      email: session.user.email
    })

    if (!patient) {
      return NextResponse.json(
        { error: "Paciente não encontrado", patient: null, mealPlan: null },
        { status: 200 }
      )
    }

    // Buscar o plano alimentar mais recente do paciente
    const mealPlan = await db.collection("meal_plans")
      .findOne(
        { patientId: patient._id.toString() },
        { sort: { createdAt: -1 } }
      )

    return NextResponse.json({
      patient: {
        _id: patient._id,
        name: patient.name,
        email: patient.email
      },
      mealPlan
    })
  } catch (error) {
    console.error("Erro ao buscar dieta:", error)
    return NextResponse.json(
      { error: "Erro ao buscar dieta" },
      { status: 500 }
    )
  }
}
