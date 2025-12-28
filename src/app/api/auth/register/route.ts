import { NextRequest, NextResponse } from "next/server"
import { hash } from "bcryptjs"
import { getDatabase } from "@/lib/mongodb"

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json()

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Nome, email e senha são obrigatórios" },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "A senha deve ter pelo menos 6 caracteres" },
        { status: 400 }
      )
    }

    const db = await getDatabase()

    // Verificar se o email já existe
    const existingUser = await db.collection("users").findOne({ email })

    if (existingUser) {
      return NextResponse.json(
        { error: "Este email já está cadastrado" },
        { status: 400 }
      )
    }

    // Hash da senha
    const hashedPassword = await hash(password, 12)

    // Criar usuário
    const result = await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      role: "client",
      createdAt: new Date(),
    })

    return NextResponse.json(
      { message: "Usuário criado com sucesso", userId: result.insertedId },
      { status: 201 }
    )
  } catch (error) {
    console.error("Erro ao registrar usuário:", error)
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}
