"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState, useCallback } from "react"
import {
  Utensils,
  Search,
  X,
  ArrowRight,
  RefreshCw,
  Info,
  ChevronDown,
  ChevronUp
} from "lucide-react"

interface TacoFood {
  _id: string
  tacoId: number
  name: string
  energy_kcal: number
  protein: number
  lipids: number
  carbohydrate: number
  fiber: number
}

interface MealFood {
  id: string
  food: TacoFood
  quantity: number
  calculatedNutrients: {
    kcal: number
    protein: number
    lipids: number
    carbohydrate: number
    fiber: number
  }
}

interface MealPlan {
  [key: string]: MealFood[]
}

interface Substitution {
  mealId: string
  originalFoodId: string
  originalFood: MealFood
  newFood: TacoFood
  newQuantity: number
}

export default function MinhaDietaPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null)
  const [modifiedMealPlan, setModifiedMealPlan] = useState<MealPlan | null>(null)
  const [planInfo, setPlanInfo] = useState<any>(null)
  const [patientInfo, setPatientInfo] = useState<any>(null)
  const [expandedMeal, setExpandedMeal] = useState<string | null>("desjejum")

  // Estado para substituições temporárias / edição
  const [substitutingFood, setSubstitutingFood] = useState<{ mealId: string; food: MealFood | null } | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<TacoFood[]>([])
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/minha-dieta")
    }
  }, [status, router])

  useEffect(() => {
    if (status === "authenticated") {
      fetchMyDiet()
    }
  }, [status])

  const fetchMyDiet = async () => {
    try {
      const res = await fetch("/api/my-diet")
      const data = await res.json()

      if (data.mealPlan) {
        setMealPlan(data.mealPlan.meals)
        // initialize modified plan as deep copy
        const copy = JSON.parse(JSON.stringify(data.mealPlan.meals))
        setModifiedMealPlan(copy)
        setPlanInfo({
          name: data.mealPlan.name,
          notes: data.mealPlan.notes,
          createdAt: data.mealPlan.createdAt
        })
      }
      if (data.patient) {
        setPatientInfo(data.patient)
      }
    } catch (error) {
      console.error("Erro ao buscar dieta:", error)
    } finally {
      setLoading(false)
    }
  }

  const searchFoods = useCallback(async (query: string) => {
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      const res = await fetch(`/api/foods?search=${encodeURIComponent(query)}&limit=15`)
      const data = await res.json()
      setSearchResults(data.foods || [])
    } catch (error) {
      console.error("Erro ao buscar alimentos:", error)
    } finally {
      setIsSearching(false)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      searchFoods(searchQuery)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery, searchFoods])

  const meals = [
    { id: "desjejum", label: "Desjejum", icon: "🌅" },
    { id: "colacao", label: "Colação", icon: "🍎" },
    { id: "almoco", label: "Almoço", icon: "🍽️" },
    { id: "lanche", label: "Lanche", icon: "🥪" },
    { id: "jantar", label: "Jantar", icon: "🌙" },
    { id: "ceia", label: "Ceia", icon: "🌜" },
  ]

  // Modification functions: add/remove/edit foods in modified plan
  const startSubstitution = (mealId: string, food?: MealFood) => {
    // reuse substitutingFood to know target when present; if not present, it's an add operation
    setSubstitutingFood(food ? { mealId, food } : { mealId, food: null })
    setSearchQuery("")
    setSearchResults([])
  }

  const cancelSubstitution = () => {
    setSubstitutingFood(null)
    setSearchQuery("")
    setSearchResults([])
  }

  const applySubstitution = (newFood: TacoFood) => {
    if (!modifiedMealPlan || !substitutingFood) return

    const mealId = substitutingFood.mealId
    // If substitutingFood.food exists -> replace that item
    if (substitutingFood.food) {
      setModifiedMealPlan(prev => {
        if (!prev) return prev
        return {
          ...prev,
          [mealId]: prev[mealId].map(item => {
            if (item.id === substitutingFood.food!.id) {
              const newItem: MealFood = {
                id: `${newFood._id}-${Date.now()}`,
                food: newFood,
                quantity: substitutingFood.food!.quantity,
                calculatedNutrients: {
                  kcal: newFood.energy_kcal * (substitutingFood.food!.quantity / 100),
                  protein: newFood.protein * (substitutingFood.food!.quantity / 100),
                  lipids: newFood.lipids * (substitutingFood.food!.quantity / 100),
                  carbohydrate: newFood.carbohydrate * (substitutingFood.food!.quantity / 100),
                  fiber: newFood.fiber * (substitutingFood.food!.quantity / 100),
                }
              }
              return newItem
            }
            return item
          })
        }
      })
    } else {
      // Add new food to meal
      setModifiedMealPlan(prev => {
        if (!prev) return prev
        const newItem: MealFood = {
          id: `${newFood._id}-${Date.now()}`,
          food: newFood,
          quantity: 100,
          calculatedNutrients: {
            kcal: newFood.energy_kcal,
            protein: newFood.protein,
            lipids: newFood.lipids,
            carbohydrate: newFood.carbohydrate,
            fiber: newFood.fiber,
          }
        }
        return {
          ...prev,
          [mealId]: [...(prev[mealId] || []), newItem]
        }
      })
    }

    setSubstitutingFood(null)
    setSearchQuery("")
    setSearchResults([])
  }

  const removeFoodFromModified = (mealId: string, foodId: string) => {
    if (!modifiedMealPlan) return
    setModifiedMealPlan(prev => ({
      ...prev!,
      [mealId]: prev![mealId].filter(f => f.id !== foodId)
    }))
  }

  const updateModifiedQuantity = (mealId: string, foodId: string, quantity: number) => {
    if (!modifiedMealPlan) return
    setModifiedMealPlan(prev => ({
      ...prev!,
      [mealId]: prev![mealId].map(item => {
        if (item.id === foodId) {
          return {
            ...item,
            quantity,
            calculatedNutrients: {
              kcal: item.food.energy_kcal * (quantity / 100),
              protein: item.food.protein * (quantity / 100),
              lipids: item.food.lipids * (quantity / 100),
              carbohydrate: item.food.carbohydrate * (quantity / 100),
              fiber: item.food.fiber * (quantity / 100),
            }
          }
        }
        return item
      })
    }))
  }

  const calculateNutrients = (food: TacoFood, quantity: number) => {
    const factor = quantity / 100
    return {
      kcal: food.energy_kcal * factor,
      protein: food.protein * factor,
      lipids: food.lipids * factor,
      carbohydrate: food.carbohydrate * factor,
      fiber: food.fiber * factor,
    }
  }

  // Calcula os totais originais do dia
  const calculateOriginalTotals = () => {
    if (!mealPlan) return { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0, fiber: 0 }

    return Object.values(mealPlan).flat().reduce(
      (acc, item) => ({
        kcal: acc.kcal + item.calculatedNutrients.kcal,
        protein: acc.protein + item.calculatedNutrients.protein,
        lipids: acc.lipids + item.calculatedNutrients.lipids,
        carbohydrate: acc.carbohydrate + item.calculatedNutrients.carbohydrate,
        fiber: acc.fiber + item.calculatedNutrients.fiber,
      }),
      { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0, fiber: 0 }
    )
  }

  // Calcula os totais considerando substituições
  const calculateModifiedTotals = () => {
    if (!modifiedMealPlan) return { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0, fiber: 0 }

    return Object.values(modifiedMealPlan).flat().reduce(
      (acc, item) => ({
        kcal: acc.kcal + item.calculatedNutrients.kcal,
        protein: acc.protein + item.calculatedNutrients.protein,
        lipids: acc.lipids + item.calculatedNutrients.lipids,
        carbohydrate: acc.carbohydrate + item.calculatedNutrients.carbohydrate,
        fiber: acc.fiber + item.calculatedNutrients.fiber,
      }),
      { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0, fiber: 0 }
    )
  }

  const originalTotals = calculateOriginalTotals()
  const modifiedTotals = calculateModifiedTotals()
  const hasChanges = mealPlan && modifiedMealPlan && JSON.stringify(mealPlan) !== JSON.stringify(modifiedMealPlan)

  const resetModifiedPlan = () => {
    if (!mealPlan) return
    const copy = JSON.parse(JSON.stringify(mealPlan))
    setModifiedMealPlan(copy)
  }

  const getDifference = (original: number, modified: number) => {
    const diff = modified - original
    if (Math.abs(diff) < 0.1) return null
    return diff
  }

  const getPercentChange = (original: number, modified: number) => {
    if (original === 0) return modified === 0 ? 0 : 100
    return ((modified - original) / original) * 100
  }

  // Save modified plan as a patient substitution
  const handleSaveChanges = async () => {
    if (!mealPlan || !modifiedMealPlan) return

    const totalsOriginal = calculateOriginalTotals()
    const modifiedTotals = Object.values(modifiedMealPlan).flat().reduce(
      (acc, item) => ({
        kcal: acc.kcal + item.calculatedNutrients.kcal,
        protein: acc.protein + item.calculatedNutrients.protein,
        lipids: acc.lipids + item.calculatedNutrients.lipids,
        carbohydrate: acc.carbohydrate + item.calculatedNutrients.carbohydrate,
        fiber: acc.fiber + item.calculatedNutrients.fiber,
      }),
      { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0, fiber: 0 }
    )

    const pctProtein = getPercentChange(totalsOriginal.protein, modifiedTotals.protein)
    const pctLipids = getPercentChange(totalsOriginal.lipids, modifiedTotals.lipids)
    const pctCarbs = getPercentChange(totalsOriginal.carbohydrate, modifiedTotals.carbohydrate)
    const pctFiber = getPercentChange(totalsOriginal.fiber, modifiedTotals.fiber)

    let thresholds: any = { thresholdProteins: 10, thresholdLipids: 10, thresholdCarbs: 10, thresholdFiber: 10 }
    try {
      const res = await fetch('/api/settings/global')
      const data = await res.json()
      if (data.settings) thresholds = data.settings
    } catch (err) {
      console.warn('Não foi possível carregar thresholds, usando padrões')
    }

    const alerts: string[] = []
    if (Math.abs(pctProtein) > (thresholds.thresholdProteins || 10)) alerts.push(`Proteínas: ${pctProtein.toFixed(1)}%`)
    if (Math.abs(pctLipids) > (thresholds.thresholdLipids || 10)) alerts.push(`Lipídios: ${pctLipids.toFixed(1)}%`)
    if (Math.abs(pctCarbs) > (thresholds.thresholdCarbs || 10)) alerts.push(`Carboidratos: ${pctCarbs.toFixed(1)}%`)
    if (Math.abs(pctFiber) > (thresholds.thresholdFiber || 10)) alerts.push(`Fibras: ${pctFiber.toFixed(1)}%`)

    if (alerts.length > 0) {
      const proceed = confirm(`Atenção: sua alteração excede os limites configurados:\n${alerts.join('\n')}\n\nDeseja prosseguir e salvar a alteração?`)
      if (!proceed) return
    }

    const dateApplied = prompt('Informe a data de aplicação (YYYY-MM-DD) ou deixe em branco para hoje:', new Date().toISOString().split('T')[0])

    try {
      const res = await fetch('/api/patient-substitutions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalPlanId: planInfo?._id || null,
          originalMeals: mealPlan,
          modifiedMeals: modifiedMealPlan,
          totalsOriginal,
          totalsModified: modifiedTotals,
          diffs: {
            protein: modifiedTotals.protein - totalsOriginal.protein,
            lipids: modifiedTotals.lipids - totalsOriginal.lipids,
            carbohydrate: modifiedTotals.carbohydrate - totalsOriginal.carbohydrate,
            fiber: modifiedTotals.fiber - totalsOriginal.fiber,
          },
          dateApplied: dateApplied || new Date().toISOString().split('T')[0]
        })
      })

      if (res.ok) {
        alert('Alteração salva com sucesso')
      } else {
        const data = await res.json()
        alert(data.error || 'Erro ao salvar alteração')
      }
    } catch (err) {
      console.error(err)
      alert('Erro ao salvar alteração')
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  if (!mealPlan) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <Utensils className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Nenhuma dieta encontrada</h1>
            <p className="text-gray-600 mb-6">
              Você ainda não possui um plano alimentar definido pela nutricionista.
            </p>
            <button
              onClick={() => router.push("/agendamento")}
              className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Agendar Consulta
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Utensils className="h-6 w-6 text-green-600" />
                Minha Dieta
              </h1>
              {planInfo && (
                <p className="text-gray-600 mt-1">
                  {planInfo.name} - Criado em {new Date(planInfo.createdAt).toLocaleDateString("pt-BR")}
                </p>
              )}
            </div>
            {hasChanges && (
              <div className="flex items-center gap-3">
                <button
                  onClick={resetModifiedPlan}
                  className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium"
                >
                  <RefreshCw className="h-4 w-4" />
                  Restaurar Original
                </button>
                <button
                  onClick={() => handleSaveChanges()}
                  className="inline-flex items-center gap-2 bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
                >Salvar Alteração</button>
              </div>
            )}
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex gap-3">
            <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Como funciona a substituição?</p>
              <p>
                Você pode substituir temporariamente alimentos para ver como isso afeta os valores nutricionais da sua dieta.
                As substituições <strong>não são salvas</strong> - sua dieta original permanece inalterada.
                Isso serve apenas como referência para ajustes esporádicos.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison Cards - Show only when there are substitutions */}
            {hasChanges && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Original Values */}
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-gray-400">
              <h3 className="text-sm font-semibold text-gray-600 mb-3">📋 Dieta Original (Nutricionista)</h3>
              <div className="grid grid-cols-5 gap-2 text-center">
                <div>
                  <div className="text-lg font-bold text-gray-700">{originalTotals.kcal.toFixed(0)}</div>
                  <div className="text-xs text-gray-500">Kcal</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-blue-600">{originalTotals.protein.toFixed(1)}g</div>
                  <div className="text-xs text-gray-500">Proteínas</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-yellow-600">{originalTotals.lipids.toFixed(1)}g</div>
                  <div className="text-xs text-gray-500">Lipídios</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-purple-600">{originalTotals.carbohydrate.toFixed(1)}g</div>
                  <div className="text-xs text-gray-500">Carboidratos</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-orange-600">{originalTotals.fiber.toFixed(1)}g</div>
                  <div className="text-xs text-gray-500">Fibras</div>
                </div>
              </div>
            </div>

            {/* Modified Values */}
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-green-500">
                <h3 className="text-sm font-semibold text-green-700 mb-3">✏️ Dieta Modificada</h3>
              <div className="grid grid-cols-5 gap-2 text-center">
                <div>
                  <div className="text-lg font-bold text-gray-700">{modifiedTotals.kcal.toFixed(0)}</div>
                  <DifferenceIndicator original={originalTotals.kcal} modified={modifiedTotals.kcal} unit="" />
                </div>
                <div>
                  <div className="text-lg font-bold text-blue-600">{modifiedTotals.protein.toFixed(1)}g</div>
                  <DifferenceIndicator original={originalTotals.protein} modified={modifiedTotals.protein} unit="g" />
                </div>
                <div>
                  <div className="text-lg font-bold text-yellow-600">{modifiedTotals.lipids.toFixed(1)}g</div>
                  <DifferenceIndicator original={originalTotals.lipids} modified={modifiedTotals.lipids} unit="g" />
                </div>
                <div>
                  <div className="text-lg font-bold text-purple-600">{modifiedTotals.carbohydrate.toFixed(1)}g</div>
                  <DifferenceIndicator original={originalTotals.carbohydrate} modified={modifiedTotals.carbohydrate} unit="g" />
                </div>
                <div>
                  <div className="text-lg font-bold text-orange-600">{modifiedTotals.fiber.toFixed(1)}g</div>
                  <DifferenceIndicator original={originalTotals.fiber} modified={modifiedTotals.fiber} unit="g" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Daily Totals (when no substitutions) */}
        {!hasChanges && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm p-4 text-center border-2 border-green-100">
              <div className="text-2xl font-bold text-green-600">{originalTotals.kcal.toFixed(0)}</div>
              <div className="text-xs text-gray-500 mt-1">Kcal Total</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{originalTotals.protein.toFixed(1)}g</div>
              <div className="text-xs text-gray-500 mt-1">Proteínas</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">{originalTotals.lipids.toFixed(1)}g</div>
              <div className="text-xs text-gray-500 mt-1">Lipídios</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{originalTotals.carbohydrate.toFixed(1)}g</div>
              <div className="text-xs text-gray-500 mt-1">Carboidratos</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{originalTotals.fiber.toFixed(1)}g</div>
              <div className="text-xs text-gray-500 mt-1">Fibras</div>
            </div>
          </div>
        )}

        {/* Substitution Modal */}
        {substitutingFood && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[80vh] overflow-hidden">
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">Substituir Alimento</h3>
                <button onClick={cancelSubstitution} className="text-gray-400 hover:text-gray-600">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-4">
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-sm text-gray-600 mb-1">Substituindo:</p>
                  <p className="font-medium text-gray-900">{substitutingFood.food ? substitutingFood.food.food.name : 'Adicionar novo alimento'}</p>
                  {substitutingFood.food && (
                    <p className="text-xs text-gray-500">
                      {substitutingFood.food.quantity}g - {substitutingFood.food.calculatedNutrients.kcal.toFixed(0)} kcal
                    </p>
                  )}
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar novo alimento..."
                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    autoFocus
                  />
                </div>

                <div className="mt-4 max-h-64 overflow-y-auto">
                  {isSearching ? (
                    <div className="text-center py-4 text-gray-500">Buscando...</div>
                  ) : searchResults.length > 0 ? (
                    <div className="space-y-2">
                      {searchResults.map((food) => {
                        const baseQty = substitutingFood?.food?.quantity ?? 100
                        const nutrients = calculateNutrients(food, baseQty)
                        const kcalDiff = substitutingFood?.food ? (nutrients.kcal - substitutingFood.food.calculatedNutrients.kcal) : nutrients.kcal

                        return (
                          <button
                            key={food._id}
                            onClick={() => applySubstitution(food)}
                            className="w-full text-left p-3 rounded-lg hover:bg-green-50 border transition-colors"
                          >
                            <div className="font-medium text-gray-900">{food.name}</div>
                            <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                              <span>{nutrients.kcal.toFixed(0)} kcal</span>
                              <span>PTN: {nutrients.protein.toFixed(1)}g</span>
                              <span>CHO: {nutrients.carbohydrate.toFixed(1)}g</span>
                              {Math.abs(kcalDiff) > 1 && (
                                <span className={kcalDiff > 0 ? "text-red-500" : "text-green-500"}>
                                  ({kcalDiff > 0 ? "+" : ""}{kcalDiff.toFixed(0)} kcal)
                                </span>
                              )}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  ) : searchQuery.length >= 2 ? (
                    <div className="text-center py-4 text-gray-500">Nenhum alimento encontrado</div>
                  ) : (
                    <div className="text-center py-4 text-gray-500">
                      Digite pelo menos 2 caracteres para buscar
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Meals List */}
        <div className="space-y-4">
          {meals.map((meal) => {
            const mealFoods = mealPlan[meal.id] || []
            if (mealFoods.length === 0) return null

            const modifiedFoods = modifiedMealPlan ? (modifiedMealPlan[meal.id] || []) : mealFoods
            const isExpanded = expandedMeal === meal.id

            const mealOriginalKcal = mealFoods.reduce((s, f) => s + f.calculatedNutrients.kcal, 0)
            const mealModifiedKcal = modifiedFoods.reduce((s, f) => s + f.calculatedNutrients.kcal, 0)

            const mealHasSubs = hasChanges && JSON.stringify(mealFoods) !== JSON.stringify(modifiedFoods)

            return (
              <div key={meal.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setExpandedMeal(isExpanded ? null : meal.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{meal.icon}</span>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">{meal.label}</h3>
                      <p className="text-sm text-gray-500">{mealFoods.length} alimentos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      {mealHasSubs ? (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-400 line-through">{mealOriginalKcal.toFixed(0)}</span>
                          <span className="font-semibold text-green-600">{mealModifiedKcal.toFixed(0)} kcal</span>
                        </div>
                      ) : (
                        <span className="font-semibold text-green-600">{mealOriginalKcal.toFixed(0)} kcal</span>
                      )}
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-6 pb-4 border-t">
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-gray-500 mb-2">Original</div>
                        <div className="divide-y">
                          {mealFoods.map((food) => (
                            <div key={food.id} className="py-2 flex items-center gap-3">
                              <div className="flex-1 text-sm text-gray-700">{food.food.name}</div>
                              <div className="text-xs text-gray-500">{food.quantity}g</div>
                              <div className="text-xs w-16 text-right text-gray-600">{food.calculatedNutrients.kcal.toFixed(0)} kcal</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500 mb-2">Modificada</div>
                          <button
                            onClick={() => startSubstitution(meal.id)}
                            className="text-xs text-blue-600 hover:text-blue-800"
                          >Adicionar alimento</button>
                        </div>

                        <div className="divide-y">
                          {modifiedFoods.map((item) => (
                            <div key={item.id} className="py-2 flex items-center gap-3">
                              <div className="flex-1 text-sm text-gray-900">{item.food.name}</div>
                              <div>
                                <input
                                  type="number"
                                  className="w-20 text-xs border rounded px-2 py-1"
                                  value={item.quantity}
                                  onChange={(e) => updateModifiedQuantity(meal.id, item.id, Number(e.target.value))}
                                />
                              </div>
                              <div className="text-xs w-20 text-right text-gray-600">{item.calculatedNutrients.kcal.toFixed(0)} kcal</div>
                              <button onClick={() => startSubstitution(meal.id, item)} className="text-xs text-blue-600">Editar</button>
                              <button onClick={() => removeFoodFromModified(meal.id, item.id)} className="text-red-500 p-1"><X className="h-4 w-4" /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Notes */}
        {planInfo?.notes && (
          <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Observações da Nutricionista</h3>
            <p className="text-gray-600 whitespace-pre-wrap">{planInfo.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}

function DifferenceIndicator({ original, modified, unit }: { original: number; modified: number; unit: string }) {
  const diff = modified - original
  if (Math.abs(diff) < 0.1) {
    return <div className="text-xs text-gray-400">(sem alteração)</div>
  }

  const isPositive = diff > 0
  return (
    <div className={`text-xs ${isPositive ? "text-red-500" : "text-green-500"}`}>
      {isPositive ? "+" : ""}{diff.toFixed(1)}{unit}
    </div>
  )
}
