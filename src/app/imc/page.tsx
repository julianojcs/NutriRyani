"use client"

import { useState } from "react"
import { Calculator, Info } from "lucide-react"

const imcCategories = [
  { min: 0, max: 18.4, label: "Abaixo do peso", color: "text-blue-600", bg: "bg-blue-100" },
  { min: 18.5, max: 24.9, label: "Peso normal", color: "text-green-600", bg: "bg-green-100" },
  { min: 25, max: 29.9, label: "Sobrepeso", color: "text-yellow-600", bg: "bg-yellow-100" },
  { min: 30, max: 34.9, label: "Obesidade Grau I", color: "text-orange-600", bg: "bg-orange-100" },
  { min: 35, max: 39.9, label: "Obesidade Grau II", color: "text-red-500", bg: "bg-red-100" },
  { min: 40, max: 100, label: "Obesidade Grau III", color: "text-red-700", bg: "bg-red-200" },
]

function getIMCCategory(imc: number) {
  return imcCategories.find((cat) => imc >= cat.min && imc <= cat.max) || imcCategories[5]
}

export default function IMCPage() {
  const [peso, setPeso] = useState("")
  const [altura, setAltura] = useState("")
  const [resultado, setResultado] = useState<{ imc: number; categoria: typeof imcCategories[0] } | null>(null)

  const calcularIMC = (e: React.FormEvent) => {
    e.preventDefault()
    const pesoNum = parseFloat(peso.replace(",", "."))
    const alturaNum = parseFloat(altura.replace(",", "."))

    if (pesoNum > 0 && alturaNum > 0) {
      const alturaMetros = alturaNum > 3 ? alturaNum / 100 : alturaNum
      const imc = pesoNum / (alturaMetros * alturaMetros)
      setResultado({
        imc: Math.round(imc * 10) / 10,
        categoria: getIMCCategory(imc),
      })
    }
  }

  const limpar = () => {
    setPeso("")
    setAltura("")
    setResultado(null)
  }

  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="bg-linear-to-br from-green-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Calculator className="h-16 w-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Calculadora de <span className="text-green-600">IMC</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            O Índice de Massa Corporal (IMC) é uma medida internacional usada para
            calcular se uma pessoa está no peso ideal.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-8">
            <form onSubmit={calcularIMC} className="space-y-6">
              <div>
                <label htmlFor="peso" className="block text-sm font-medium text-gray-700 mb-2">
                  Peso (kg)
                </label>
                <input
                  type="text"
                  id="peso"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  placeholder="Ex: 70"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="altura" className="block text-sm font-medium text-gray-700 mb-2">
                  Altura (m ou cm)
                </label>
                <input
                  type="text"
                  id="altura"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  placeholder="Ex: 1.75 ou 175"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white font-medium py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Calcular IMC
                </button>
                <button
                  type="button"
                  onClick={limpar}
                  className="px-6 border border-gray-300 text-gray-700 font-medium py-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Limpar
                </button>
              </div>
            </form>

            {resultado && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Seu IMC é:</p>
                  <p className={`text-5xl font-bold ${resultado.categoria.color}`}>
                    {resultado.imc}
                  </p>
                  <p className={`mt-4 inline-block px-4 py-2 rounded-full text-sm font-medium ${resultado.categoria.bg} ${resultado.categoria.color}`}>
                    {resultado.categoria.label}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* IMC Table */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Tabela de Classificação do IMC
          </h2>

          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-medium">IMC</th>
                  <th className="px-6 py-4 text-left font-medium">Classificação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {imcCategories.map((cat, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">
                      {cat.max === 100 ? `${cat.min} ou mais` : `${cat.min} - ${cat.max}`}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${cat.bg} ${cat.color}`}>
                        {cat.label}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-blue-50 rounded-xl p-6 flex items-start gap-4">
            <Info className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900">Importante</h3>
              <p className="mt-1 text-sm text-blue-700">
                O IMC é apenas uma referência e não considera fatores como composição corporal,
                idade, sexo e distribuição de gordura. Para uma avaliação completa,
                consulte um nutricionista.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
