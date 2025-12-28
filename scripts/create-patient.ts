import { hash } from "bcryptjs"
import { MongoClient, ObjectId } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/nutri"

async function createPatient() {
  const client = new MongoClient(MONGODB_URI)

  const patientEmail = "paciente.teste@ryaninutri.com"
  const patientPassword = "teste1234"

  try {
    await client.connect()
    console.log("Conectado ao MongoDB")

    const db = client.db("nutri")

    // Verificar se já existe usuário com esse email
    const existingUser = await db.collection("users").findOne({ email: patientEmail })
    if (existingUser) {
      console.log("Usuário já existe:", existingUser.email)
      return
    }

    const hashedPassword = await hash(patientPassword, 12)

    // Inserir usuário na coleção users
    const userResult = await db.collection("users").insertOne({
      name: "Paciente Teste",
      email: patientEmail,
      password: hashedPassword,
      role: "patient",
      createdAt: new Date(),
    })

    const userId = userResult.insertedId

    // Inserir registro de paciente
    const patientDoc = {
      userId: userId.toString(),
      name: "Paciente Teste",
      email: patientEmail,
      cpf: "000.000.000-00",
      phone: "(31) 90000-0000",
      birthdate: "1990-01-01",
      anthropometrics: {
        weight_kg: 70,
        height_cm: 170,
        waist_cm: null,
        hip_cm: null,
        bmi: 70 / ((1.7) * (1.7)),
      },
      anamnesis: {},
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const patientResult = await db.collection("patients").insertOne(patientDoc)

    console.log("Usuário paciente criado com sucesso:")
    console.log("Email:", patientEmail)
    console.log("Senha:", patientPassword)
    console.log("userId:", userId.toString())
    console.log("patientId:", patientResult.insertedId.toString())
  } catch (error) {
    console.error("Erro ao criar paciente:", error)
  } finally {
    await client.close()
  }
}

createPatient()
