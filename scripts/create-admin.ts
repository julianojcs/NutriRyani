import { hash } from "bcryptjs"
import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/nutri"

async function createAdmin() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Conectado ao MongoDB")

    const db = client.db("nutri")

    // Verificar se já existe um admin
    const existingAdmin = await db.collection("users").findOne({ role: "admin" })

    if (existingAdmin) {
      console.log("Usuário administrador já existe:", existingAdmin.email)
      return
    }

    // Use ADMIN_PASSWORD env var when provided; fall back to default for local/dev only
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123"
    // Criar senha hash
    const hashedPassword = await hash(adminPassword, 12)

    // Criar usuário admin
    const result = await db.collection("users").insertOne({
      name: "Ryani Antonio",
      email: "admin@ryaninutri.com",
      password: hashedPassword,
      role: "admin",
      createdAt: new Date(),
    })

    console.log("Usuário administrador criado com sucesso!")
    console.log("Email: admin@ryaninutri.com")
    if (!process.env.ADMIN_PASSWORD) {
      console.log("Aviso: `ADMIN_PASSWORD` não definido. O script usou a senha padrão 'admin123' somente para ambiente local.")
    }
    console.log("ID:", result.insertedId)

  } catch (error) {
    console.error("Erro:", error)
  } finally {
    await client.close()
  }
}

createAdmin()
