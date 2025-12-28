import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const patientId = searchParams.get("patientId")

    const db = await getDatabase()

    let query: any = {}
    if (status) {
      query.status = status
    }
    if (patientId) {
      query.patientId = patientId
    }

    const appointments = await db.collection("appointments")
      .find(query)
      .sort({ date: -1, time: -1 })
      .toArray()

    return NextResponse.json({ appointments })
  } catch (error) {
    console.error("Erro ao buscar agendamentos:", error)
    return NextResponse.json(
      { error: "Erro ao buscar agendamentos" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    if (!data.patientId || !data.date || !data.time) {
      return NextResponse.json(
        { error: "Paciente, data e horário são obrigatórios" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    // Verificar conflito de horário
    const conflict = await db.collection("appointments").findOne({
      date: data.date,
      time: data.time,
      status: { $ne: "cancelled" }
    })

    if (conflict) {
      return NextResponse.json(
        { error: "Já existe um agendamento para este horário" },
        { status: 400 }
      )
    }

    const appointment = {
      patientId: data.patientId,
      patientName: data.patientName,
      date: data.date,
      time: data.time,
      type: data.type || "Consulta",
      status: data.status || "scheduled",
      notes: data.notes || "",
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection("appointments").insertOne(appointment)

    return NextResponse.json(
      { message: "Agendamento criado com sucesso", appointmentId: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error("Erro ao criar agendamento:", error)
    return NextResponse.json(
      { error: "Erro ao criar agendamento" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, ...data } = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: "ID do agendamento é obrigatório" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    const result = await db.collection("appointments").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...data,
          updatedAt: new Date()
        }
      }
    )

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: "Agendamento não encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: "Agendamento atualizado com sucesso" })
  } catch (error) {
    console.error("Erro ao atualizar agendamento:", error)
    return NextResponse.json(
      { error: "Erro ao atualizar agendamento" },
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
        { error: "ID do agendamento é obrigatório" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    const result = await db.collection("appointments").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Agendamento não encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: "Agendamento excluído com sucesso" })
  } catch (error) {
    console.error("Erro ao excluir agendamento:", error)
    return NextResponse.json(
      { error: "Erro ao excluir agendamento" },
      { status: 500 }
    )
  }
}
