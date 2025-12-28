import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get("patientId")

    const db = await getDatabase()

    let query = {}
    if (patientId) {
      query = { patientId }
    }

    const mealPlans = await db.collection("meal_plans")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json({ mealPlans })
  } catch (error) {
    console.error("Erro ao buscar planos alimentares:", error)
    return NextResponse.json(
      { error: "Erro ao buscar planos alimentares" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    if (!data.patientId) {
      return NextResponse.json(
        { error: "ID do paciente é obrigatório" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    const mealPlan = {
      patientId: data.patientId,
      patientName: data.patientName,
      name: data.name || "Plano Alimentar",
      meals: data.meals,
      notes: data.notes || "",
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection("meal_plans").insertOne(mealPlan)

    return NextResponse.json(
      { message: "Plano alimentar salvo com sucesso", mealPlanId: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error("Erro ao salvar plano alimentar:", error)
    return NextResponse.json(
      { error: "Erro ao salvar plano alimentar" },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json(
        { error: "ID do plano alimentar é obrigatório" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    const result = await db.collection("meal_plans").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Plano alimentar não encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: "Plano alimentar excluído com sucesso" })
  } catch (error) {
    console.error("Erro ao excluir plano alimentar:", error)
    return NextResponse.json(
      { error: "Erro ao excluir plano alimentar" },
      { status: 500 }
    )
  }
}
