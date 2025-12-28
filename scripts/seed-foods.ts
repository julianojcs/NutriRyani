import { MongoClient } from "mongodb"
import * as fs from "fs"
import * as path from "path"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/nutri"

async function seedFoods() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("Conectado ao MongoDB")

    const db = client.db("nutri")

    // Verificar se já existem alimentos
    const count = await db.collection("foods").countDocuments()

    if (count > 0) {
      console.log(`Já existem ${count} alimentos no banco de dados.`)
      const answer = process.argv.includes("--force") ? "s" : "n"
      if (answer === "n") {
        console.log("Use --force para substituir os dados existentes")
        return
      }
      console.log("Removendo dados existentes...")
      await db.collection("foods").deleteMany({})
    }

    // Ler arquivo JSON
    const jsonPath = path.join(process.cwd(), "src/data/taco-foods.json")
    const data = JSON.parse(fs.readFileSync(jsonPath, "utf-8"))

    console.log(`Inserindo ${data.length} alimentos...`)

    // Inserir em lotes
    const batchSize = 100
    for (let i = 0; i < data.length; i += batchSize) {
      const batch = data.slice(i, i + batchSize)
      await db.collection("foods").insertMany(batch)
      console.log(`Inseridos ${Math.min(i + batchSize, data.length)} de ${data.length}`)
    }

    // Criar índice para busca
    await db.collection("foods").createIndex({ name: "text" })
    await db.collection("foods").createIndex({ name: 1 })

    console.log("\n✅ Alimentos inseridos com sucesso!")
    console.log(`Total: ${data.length} alimentos da tabela TACO`)

  } catch (error) {
    console.error("Erro:", error)
  } finally {
    await client.close()
  }
}

seedFoods()
