import { NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase()
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search") || ""

    let query = {}
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { cpf: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } }
        ]
      }
    }

    const patients = await db.collection("patients")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json({ patients })
  } catch (error) {
    console.error("Erro ao buscar pacientes:", error)
    return NextResponse.json(
      { error: "Erro ao buscar pacientes" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    const db = await getDatabase()

    // Verificar se CPF já existe
    if (data.cpf) {
      const existing = await db.collection("patients").findOne({ cpf: data.cpf })
      if (existing) {
        return NextResponse.json(
          { error: "CPF já cadastrado" },
          { status: 400 }
        )
      }
    }

    const patient = {
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const result = await db.collection("patients").insertOne(patient)

    return NextResponse.json(
      { message: "Paciente cadastrado com sucesso", patientId: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error("Erro ao cadastrar paciente:", error)
    return NextResponse.json(
      { error: "Erro ao cadastrar paciente" },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, ...data } = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: "ID do paciente é obrigatório" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    const result = await db.collection("patients").updateOne(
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
        { error: "Paciente não encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: "Paciente atualizado com sucesso" })
  } catch (error) {
    console.error("Erro ao atualizar paciente:", error)
    return NextResponse.json(
      { error: "Erro ao atualizar paciente" },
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
        { error: "ID do paciente é obrigatório" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    const result = await db.collection("patients").deleteOne({ _id: new ObjectId(id) })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Paciente não encontrado" },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: "Paciente excluído com sucesso" })
  } catch (error) {
    console.error("Erro ao excluir paciente:", error)
    return NextResponse.json(
      { error: "Erro ao excluir paciente" },
      { status: 500 }
    )
  }
}
