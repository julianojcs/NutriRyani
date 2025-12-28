"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import {
  Users,
  Calculator,
  Calendar,
  FileText,
  Settings,
  BarChart3,
  ChevronRight,
  Plus,
  Search,
  X,
  Trash2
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
  calcium: number
  iron: number
  sodium: number
  potassium: number
  vitaminC: number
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

type TabType = "overview" | "calculator" | "patients" | "plans" | "appointments" | "settings"

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabType>("overview")

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin")
    } else if (status === "authenticated" && session?.user?.role !== "admin") {
      router.push("/dashboard")
    }
  }, [status, session, router])

  if (status === "loading") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!session || session.user?.role !== "admin") {
    return null
  }

  const menuItems = [
    { id: "overview" as TabType, label: "Visão Geral", icon: BarChart3 },
    { id: "calculator" as TabType, label: "Calculadora Dietética", icon: Calculator },
    { id: "patients" as TabType, label: "Pacientes", icon: Users },
    { id: "plans" as TabType, label: "Planos Alimentares", icon: FileText },
    { id: "appointments" as TabType, label: "Agendamentos", icon: Calendar },
    { id: "settings" as TabType, label: "Configurações", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900">Painel Admin</h2>
            <p className="text-sm text-gray-500 mt-1">Ryani Antonio</p>
          </div>

          <nav className="mt-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                  activeTab === item.id
                    ? "bg-green-50 text-green-600 border-r-2 border-green-600"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-6 mt-8">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
            >

          {/* Alert thresholds */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Alertas de Variação (percent)</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Proteínas (%)</label>
                <input
                  type="number"
                  value={settings.thresholdProteins}
                  onChange={(e) => setSettings({ ...settings, thresholdProteins: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lipídios (%)</label>
                <input
                  type="number"
                  value={settings.thresholdLipids}
                  onChange={(e) => setSettings({ ...settings, thresholdLipids: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Carboidratos (%)</label>
                <input
                  type="number"
                  value={settings.thresholdCarbs}
                  onChange={(e) => setSettings({ ...settings, thresholdCarbs: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fibras (%)</label>
                <input
                  type="number"
                  value={settings.thresholdFiber}
                  onChange={(e) => setSettings({ ...settings, thresholdFiber: Number(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
              <ChevronRight className="h-4 w-4 rotate-180" />
              Voltar ao Dashboard
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "calculator" && <CalculatorTab />}
          {activeTab === "patients" && <PatientsTab />}
          {activeTab === "plans" && <PlansTab />}
          {activeTab === "appointments" && <AppointmentsTab />}
          {activeTab === "settings" && <SettingsTab />}
        </main>
      </div>
    </div>
  )
}

function OverviewTab() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Visão Geral</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500">Pacientes</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500">Consultas Hoje</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500">Planos Ativos</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500">Este Mês</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Atividade Recente</h2>
        <div className="text-center py-8 text-gray-500">
          <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p>Nenhuma atividade recente</p>
        </div>
      </div>
    </div>
  )
}

function CalculatorTab() {
  const [patients, setPatients] = useState<any[]>([])
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [planName, setPlanName] = useState("")
  const [planNotes, setPlanNotes] = useState("")
  const [selectedMeal, setSelectedMeal] = useState<string>("desjejum")
  const [mealPlan, setMealPlan] = useState<MealPlan>({
    desjejum: [],
    colacao: [],
    almoco: [],
    lanche: [],
    jantar: [],
    ceia: [],
  })
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<TacoFood[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [saving, setSaving] = useState(false)
  const [loadingPlan, setLoadingPlan] = useState(false)
  const [existingPlanId, setExistingPlanId] = useState<string | null>(null)

  useEffect(() => {
    fetchPatients()
  }, [])

  // Carregar plano alimentar existente quando selecionar paciente
  const loadExistingPlan = async (patientId: string) => {
    setLoadingPlan(true)
    try {
      const res = await fetch(`/api/meal-plans?patientId=${patientId}`)
      const data = await res.json()

      if (data.mealPlans && data.mealPlans.length > 0) {
        const latestPlan = data.mealPlans[0] // Já ordenado por createdAt desc
        setPlanName(latestPlan.name || "")
        setPlanNotes(latestPlan.notes || "")
        setExistingPlanId(latestPlan._id)

        // Restaurar o mealPlan se existir
        if (latestPlan.meals) {
          setMealPlan(latestPlan.meals)
        }
      } else {
        // Limpar dados se não houver plano
        clearPlan()
      }
    } catch (error) {
      console.error("Erro ao carregar plano:", error)
    } finally {
      setLoadingPlan(false)
    }
  }

  const clearPlan = () => {
    setPlanName("")
    setPlanNotes("")
    setExistingPlanId(null)
    setMealPlan({
      desjejum: [],
      colacao: [],
      almoco: [],
      lanche: [],
      jantar: [],
      ceia: [],
    })
  }

  const fetchPatients = async () => {
    try {
      const res = await fetch("/api/patients")
      const data = await res.json()
      setPatients(data.patients || [])
    } catch (error) {
      console.error("Erro ao buscar pacientes:", error)
    }
  }

  const handlePatientChange = (patientId: string) => {
    const patient = patients.find(p => p._id === patientId)
    setSelectedPatient(patient || null)

    if (patient) {
      loadExistingPlan(patientId)
    } else {
      clearPlan()
    }
  }

  const handleSavePlan = async () => {
    if (!selectedPatient) {
      alert("Selecione um paciente antes de salvar")
      return
    }

    setSaving(true)
    try {
      const res = await fetch("/api/meal-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: selectedPatient._id,
          patientName: selectedPatient.name,
          name: planName || "Plano Alimentar",
          meals: mealPlan,
          notes: planNotes
        })
      })

      if (res.ok) {
        const data = await res.json()
        setExistingPlanId(data.mealPlanId)
        alert("Plano alimentar salvo com sucesso!")
      }
    } catch (error) {
      console.error("Erro ao salvar plano:", error)
      alert("Erro ao salvar plano alimentar")
    } finally {
      setSaving(false)
    }
  }

  const handlePrint = () => {
    if (!selectedPatient) {
      alert("Selecione um paciente antes de imprimir")
      return
    }
    window.print()
  }

  const meals = [
    { id: "desjejum", label: "Desjejum", icon: "🌅" },
    { id: "colacao", label: "Colação", icon: "🍎" },
    { id: "almoco", label: "Almoço", icon: "🍽️" },
    { id: "lanche", label: "Lanche", icon: "🥪" },
    { id: "jantar", label: "Jantar", icon: "🌙" },
    { id: "ceia", label: "Ceia", icon: "🌜" },
  ]

  const searchFoods = useCallback(async (query: string) => {
    if (query.length < 2) {
      setSearchResults([])
      setShowDropdown(false)
      return
    }

    setIsSearching(true)
    try {
      const res = await fetch(`/api/foods?search=${encodeURIComponent(query)}&limit=20`)
      const data = await res.json()
      setSearchResults(data.foods || [])
      setShowDropdown(true)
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

  const addFoodToMeal = (food: TacoFood, quantity: number = 100) => {
    const factor = quantity / 100
    const newFood: MealFood = {
      id: `${food._id}-${Date.now()}`,
      food,
      quantity,
      calculatedNutrients: {
        kcal: food.energy_kcal * factor,
        protein: food.protein * factor,
        lipids: food.lipids * factor,
        carbohydrate: food.carbohydrate * factor,
        fiber: food.fiber * factor,
      }
    }

    setMealPlan(prev => ({
      ...prev,
      [selectedMeal]: [...prev[selectedMeal], newFood]
    }))

    setSearchQuery("")
    setShowDropdown(false)
  }

  const updateFoodQuantity = (mealId: string, foodId: string, quantity: number) => {
    setMealPlan(prev => ({
      ...prev,
      [mealId]: prev[mealId].map(item => {
        if (item.id === foodId) {
          const factor = quantity / 100
          return {
            ...item,
            quantity,
            calculatedNutrients: {
              kcal: item.food.energy_kcal * factor,
              protein: item.food.protein * factor,
              lipids: item.food.lipids * factor,
              carbohydrate: item.food.carbohydrate * factor,
              fiber: item.food.fiber * factor,
            }
          }
        }
        return item
      })
    }))
  }

  const removeFoodFromMeal = (mealId: string, foodId: string) => {
    setMealPlan(prev => ({
      ...prev,
      [mealId]: prev[mealId].filter(item => item.id !== foodId)
    }))
  }

  // Calculate totals for current meal
  const currentMealFoods = mealPlan[selectedMeal] || []
  const mealTotals = currentMealFoods.reduce(
    (acc, item) => ({
      kcal: acc.kcal + item.calculatedNutrients.kcal,
      protein: acc.protein + item.calculatedNutrients.protein,
      lipids: acc.lipids + item.calculatedNutrients.lipids,
      carbohydrate: acc.carbohydrate + item.calculatedNutrients.carbohydrate,
      fiber: acc.fiber + item.calculatedNutrients.fiber,
    }),
    { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0, fiber: 0 }
  )

  // Calculate daily totals
  const dailyTotals = Object.values(mealPlan).flat().reduce(
    (acc, item) => ({
      kcal: acc.kcal + item.calculatedNutrients.kcal,
      protein: acc.protein + item.calculatedNutrients.protein,
      lipids: acc.lipids + item.calculatedNutrients.lipids,
      carbohydrate: acc.carbohydrate + item.calculatedNutrients.carbohydrate,
      fiber: acc.fiber + item.calculatedNutrients.fiber,
    }),
    { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0, fiber: 0 }
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Calculadora Dietética</h1>
        <div className="text-sm text-gray-500">
          Base de dados: <span className="font-medium text-green-600">TACO (602 alimentos)</span>
        </div>
      </div>

      {/* Patient Selection and Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Paciente *
              {loadingPlan && <span className="ml-2 text-green-600 text-xs">(Carregando plano...)</span>}
              {existingPlanId && !loadingPlan && <span className="ml-2 text-blue-600 text-xs">(Plano existente carregado)</span>}
            </label>
            <select
              value={selectedPatient?._id || ""}
              onChange={(e) => handlePatientChange(e.target.value)}
              disabled={loadingPlan}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100"
            >
              <option value="">Selecione um paciente</option>
              {patients.map((patient) => (
                <option key={patient._id} value={patient._id}>
                  {patient.name} {patient.cpf ? `- CPF: ${patient.cpf}` : ""}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nome do Plano</label>
            <input
              type="text"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              placeholder="Ex: Plano de Emagrecimento"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Observações do Plano</label>
          <textarea
            rows={2}
            value={planNotes}
            onChange={(e) => setPlanNotes(e.target.value)}
            placeholder="Observações, recomendações, restrições..."
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleSavePlan}
            disabled={saving || !selectedPatient}
            className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300"
          >
            <FileText className="h-4 w-4" />
            {saving ? "Salvando..." : "Salvar Plano"}
          </button>
          <button
            onClick={handlePrint}
            disabled={!selectedPatient}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300"
          >
            <FileText className="h-4 w-4" />
            Imprimir/PDF
          </button>
        </div>
      </div>

      {/* Daily Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 text-center border-2 border-green-100">
          <div className="text-2xl font-bold text-green-600">{dailyTotals.kcal.toFixed(0)}</div>
          <div className="text-xs text-gray-500 mt-1">Kcal Total</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{dailyTotals.protein.toFixed(1)}g</div>
          <div className="text-xs text-gray-500 mt-1">Proteínas</div>
          <div className="text-xs text-blue-400">{dailyTotals.kcal > 0 ? ((dailyTotals.protein * 4 / dailyTotals.kcal) * 100).toFixed(1) : 0}%</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <div className="text-2xl font-bold text-yellow-600">{dailyTotals.lipids.toFixed(1)}g</div>
          <div className="text-xs text-gray-500 mt-1">Lipídios</div>
          <div className="text-xs text-yellow-400">{dailyTotals.kcal > 0 ? ((dailyTotals.lipids * 9 / dailyTotals.kcal) * 100).toFixed(1) : 0}%</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{dailyTotals.carbohydrate.toFixed(1)}g</div>
          <div className="text-xs text-gray-500 mt-1">Carboidratos</div>
          <div className="text-xs text-purple-400">{dailyTotals.kcal > 0 ? ((dailyTotals.carbohydrate * 4 / dailyTotals.kcal) * 100).toFixed(1) : 0}%</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">{dailyTotals.fiber.toFixed(1)}g</div>
          <div className="text-xs text-gray-500 mt-1">Fibras</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Meal Selection */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h2 className="font-semibold text-gray-900 mb-4">Refeições</h2>
          <div className="space-y-2">
            {meals.map((meal) => {
              const mealFoods = mealPlan[meal.id] || []
              const mealKcal = mealFoods.reduce((sum, f) => sum + f.calculatedNutrients.kcal, 0)
              return (
                <button
                  key={meal.id}
                  onClick={() => setSelectedMeal(meal.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center justify-between ${
                    selectedMeal === meal.id
                      ? "bg-green-100 text-green-700 ring-2 ring-green-500"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{meal.icon}</span>
                    <span>{meal.label}</span>
                  </span>
                  {mealFoods.length > 0 && (
                    <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">
                      {mealKcal.toFixed(0)} kcal
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Food Search and List */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            {meals.find(m => m.id === selectedMeal)?.icon}
            {meals.find(m => m.id === selectedMeal)?.label}
            <span className="text-sm font-normal text-gray-500">
              ({currentMealFoods.length} alimentos)
            </span>
          </h2>

          {/* Search */}
          <div className="relative mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar alimento (ex: arroz, feijão, frango...)"
                className="w-full pl-10 pr-10 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("")
                    setShowDropdown(false)
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Search Results Dropdown */}
            {showDropdown && (
              <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-80 overflow-y-auto">
                {isSearching ? (
                  <div className="p-4 text-center text-gray-500">Buscando...</div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((food) => (
                    <button
                      key={food._id}
                      onClick={() => addFoodToMeal(food)}
                      className="w-full text-left px-4 py-3 hover:bg-green-50 border-b last:border-b-0 transition-colors"
                    >
                      <div className="font-medium text-gray-900">{food.name}</div>
                      <div className="text-xs text-gray-500 mt-1 flex gap-3">
                        <span>{food.energy_kcal.toFixed(0)} kcal</span>
                        <span>PTN: {food.protein.toFixed(1)}g</span>
                        <span>LIP: {food.lipids.toFixed(1)}g</span>
                        <span>CHO: {food.carbohydrate.toFixed(1)}g</span>
                        <span className="text-gray-400">(por 100g)</span>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-gray-500">
                    Nenhum alimento encontrado
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Foods Table */}
          {currentMealFoods.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium text-gray-600">Alimento</th>
                    <th className="px-3 py-2 text-center font-medium text-gray-600 w-24">Qtd (g)</th>
                    <th className="px-3 py-2 text-right font-medium text-gray-600">Kcal</th>
                    <th className="px-3 py-2 text-right font-medium text-gray-600">PTN</th>
                    <th className="px-3 py-2 text-right font-medium text-gray-600">LIP</th>
                    <th className="px-3 py-2 text-right font-medium text-gray-600">CHO</th>
                    <th className="px-3 py-2 text-right font-medium text-gray-600">Fibra</th>
                    <th className="px-3 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {currentMealFoods.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="px-3 py-2 text-gray-900">{item.food.name}</td>
                      <td className="px-3 py-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateFoodQuantity(selectedMeal, item.id, Number(e.target.value))}
                          className="w-20 px-2 py-1 border rounded text-center focus:ring-2 focus:ring-green-500"
                          min="1"
                        />
                      </td>
                      <td className="px-3 py-2 text-right font-medium">{item.calculatedNutrients.kcal.toFixed(0)}</td>
                      <td className="px-3 py-2 text-right text-blue-600">{item.calculatedNutrients.protein.toFixed(1)}</td>
                      <td className="px-3 py-2 text-right text-yellow-600">{item.calculatedNutrients.lipids.toFixed(1)}</td>
                      <td className="px-3 py-2 text-right text-purple-600">{item.calculatedNutrients.carbohydrate.toFixed(1)}</td>
                      <td className="px-3 py-2 text-right text-orange-600">{item.calculatedNutrients.fiber.toFixed(1)}</td>
                      <td className="px-3 py-2">
                        <button
                          onClick={() => removeFoodFromMeal(selectedMeal, item.id)}
                          className="text-red-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-green-50 font-semibold">
                    <td className="px-3 py-2">Total da Refeição</td>
                    <td className="px-3 py-2 text-center">-</td>
                    <td className="px-3 py-2 text-right">{mealTotals.kcal.toFixed(0)}</td>
                    <td className="px-3 py-2 text-right text-blue-600">{mealTotals.protein.toFixed(1)}</td>
                    <td className="px-3 py-2 text-right text-yellow-600">{mealTotals.lipids.toFixed(1)}</td>
                    <td className="px-3 py-2 text-right text-purple-600">{mealTotals.carbohydrate.toFixed(1)}</td>
                    <td className="px-3 py-2 text-right text-orange-600">{mealTotals.fiber.toFixed(1)}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
              <Calculator className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>Nenhum alimento adicionado</p>
              <p className="text-sm mt-1">Busque um alimento acima para adicionar</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function PatientsTab() {
  const [patients, setPatients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingPatient, setEditingPatient] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: "",
    cpf: "",
    email: "",
    phone: "",
    birthDate: "",
    gender: "",
    address: "",
    // Dados antropométricos
    height: "",
    weight: "",
    // Anamnese
    medicalHistory: "",
    allergies: "",
    medications: "",
    nutritionalGoals: "",
    physicalActivity: "",
    // Observações
    notes: ""
  })

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      const res = await fetch("/api/patients")
      const data = await res.json()
      setPatients(data.patients || [])
    } catch (error) {
      console.error("Erro ao buscar pacientes:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const url = editingPatient ? "/api/patients" : "/api/patients"
      const method = editingPatient ? "PUT" : "POST"
      const body = editingPatient
        ? { id: editingPatient._id, ...formData }
        : formData

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      })

      if (res.ok) {
        await fetchPatients()
        setShowForm(false)
        setEditingPatient(null)
        resetForm()
      }
    } catch (error) {
      console.error("Erro ao salvar paciente:", error)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      cpf: "",
      email: "",
      phone: "",
      birthDate: "",
      gender: "",
      address: "",
      height: "",
      weight: "",
      medicalHistory: "",
      allergies: "",
      medications: "",
      nutritionalGoals: "",
      physicalActivity: "",
      notes: ""
    })
  }

  const handleEdit = (patient: any) => {
    setEditingPatient(patient)
    setFormData({
      name: patient.name || "",
      cpf: patient.cpf || "",
      email: patient.email || "",
      phone: patient.phone || "",
      birthDate: patient.birthDate || "",
      gender: patient.gender || "",
      address: patient.address || "",
      height: patient.height || "",
      weight: patient.weight || "",
      medicalHistory: patient.medicalHistory || "",
      allergies: patient.allergies || "",
      medications: patient.medications || "",
      nutritionalGoals: patient.nutritionalGoals || "",
      physicalActivity: patient.physicalActivity || "",
      notes: patient.notes || ""
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este paciente?")) return

    try {
      const res = await fetch(`/api/patients?id=${id}`, { method: "DELETE" })
      if (res.ok) {
        await fetchPatients()
      }
    } catch (error) {
      console.error("Erro ao excluir paciente:", error)
    }
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {editingPatient ? "Editar Paciente" : "Novo Paciente"}
          </h1>
          <button
            onClick={() => {
              setShowForm(false)
              setEditingPatient(null)
              resetForm()
            }}
            className="text-gray-600 hover:text-gray-800"
          >
            ← Voltar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
          <div className="space-y-6">
            {/* Dados Pessoais */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Dados Pessoais</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                  <input
                    type="text"
                    value={formData.cpf}
                    onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data de Nascimento</label>
                  <input
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sexo</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Selecione</option>
                    <option value="M">Masculino</option>
                    <option value="F">Feminino</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Dados Antropométricos */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Dados Antropométricos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Altura (cm)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Peso (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Anamnese */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Anamnese</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Histórico Médico</label>
                  <textarea
                    rows={3}
                    value={formData.medicalHistory}
                    onChange={(e) => setFormData({ ...formData, medicalHistory: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Doenças, cirurgias, condições de saúde..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alergias e Intolerâncias</label>
                  <textarea
                    rows={2}
                    value={formData.allergies}
                    onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Alergias alimentares, intolerâncias..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Medicamentos em Uso</label>
                  <textarea
                    rows={2}
                    value={formData.medications}
                    onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Medicamentos que o paciente utiliza..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Objetivos Nutricionais</label>
                  <textarea
                    rows={2}
                    value={formData.nutritionalGoals}
                    onChange={(e) => setFormData({ ...formData, nutritionalGoals: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Perda de peso, ganho de massa, melhora de saúde..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Atividade Física</label>
                  <textarea
                    rows={2}
                    value={formData.physicalActivity}
                    onChange={(e) => setFormData({ ...formData, physicalActivity: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Tipo de atividade, frequência..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Outras informações relevantes..."
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              {editingPatient ? "Atualizar" : "Cadastrar"} Paciente
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingPatient(null)
                resetForm()
              }}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pacientes</h1>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Novo Paciente
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
        </div>
      ) : patients.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">CPF</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telefone</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {patients.map((patient) => (
                <tr key={patient._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {patient.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.cpf || "-"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.email || "-"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.phone || "-"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEdit(patient)}
                      className="text-blue-600 hover:text-blue-900 mr-4"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(patient._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-center py-12 text-gray-500">
            <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">Nenhum paciente cadastrado</p>
            <p className="text-sm mt-2">Clique em "Novo Paciente" para cadastrar</p>
          </div>
        </div>
      )}
    </div>
  )
}

function PlansTab() {
  const [plans, setPlans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState<any>(null)

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    try {
      const res = await fetch("/api/meal-plans")
      const data = await res.json()
      setPlans(data.mealPlans || [])
    } catch (error) {
      console.error("Erro ao buscar planos:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este plano alimentar?")) return

    try {
      const res = await fetch(`/api/meal-plans?id=${id}`, { method: "DELETE" })
      if (res.ok) {
        await fetchPlans()
      }
    } catch (error) {
      console.error("Erro ao excluir plano:", error)
    }
  }

  if (selectedPlan) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Visualizar Plano Alimentar</h1>
          <button
            onClick={() => setSelectedPlan(null)}
            className="text-gray-600 hover:text-gray-800"
          >
            ← Voltar
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="mb-6 pb-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">{selectedPlan.name}</h2>
            <p className="text-gray-600 mt-1">Paciente: {selectedPlan.patientName}</p>
            <p className="text-sm text-gray-500 mt-1">
              Criado em: {new Date(selectedPlan.createdAt).toLocaleDateString("pt-BR")}
            </p>
            {selectedPlan.notes && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">{selectedPlan.notes}</p>
              </div>
            )}
          </div>

          {/* Display meals */}
          {Object.entries(selectedPlan.meals).map(([mealId, foods]: [string, any]) => {
            if (!foods || foods.length === 0) return null

            const mealLabels: any = {
              desjejum: "Desjejum",
              colacao: "Colação",
              almoco: "Almoço",
              lanche: "Lanche",
              jantar: "Jantar",
              ceia: "Ceia"
            }

            const mealTotals = foods.reduce(
              (acc: any, item: any) => ({
                kcal: acc.kcal + item.calculatedNutrients.kcal,
                protein: acc.protein + item.calculatedNutrients.protein,
                lipids: acc.lipids + item.calculatedNutrients.lipids,
                carbohydrate: acc.carbohydrate + item.calculatedNutrients.carbohydrate,
              }),
              { kcal: 0, protein: 0, lipids: 0, carbohydrate: 0 }
            )

            return (
              <div key={mealId} className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">{mealLabels[mealId]}</h3>
                <table className="w-full text-sm mb-2">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left">Alimento</th>
                      <th className="px-3 py-2 text-center">Qtd (g)</th>
                      <th className="px-3 py-2 text-right">Kcal</th>
                      <th className="px-3 py-2 text-right">PTN</th>
                      <th className="px-3 py-2 text-right">LIP</th>
                      <th className="px-3 py-2 text-right">CHO</th>
                    </tr>
                  </thead>
                  <tbody>
                    {foods.map((item: any, idx: number) => (
                      <tr key={idx} className="border-b">
                        <td className="px-3 py-2">{item.food.name}</td>
                        <td className="px-3 py-2 text-center">{item.quantity}</td>
                        <td className="px-3 py-2 text-right">{item.calculatedNutrients.kcal.toFixed(0)}</td>
                        <td className="px-3 py-2 text-right text-blue-600">{item.calculatedNutrients.protein.toFixed(1)}</td>
                        <td className="px-3 py-2 text-right text-yellow-600">{item.calculatedNutrients.lipids.toFixed(1)}</td>
                        <td className="px-3 py-2 text-right text-purple-600">{item.calculatedNutrients.carbohydrate.toFixed(1)}</td>
                      </tr>
                    ))}
                    <tr className="bg-green-50 font-semibold">
                      <td className="px-3 py-2">Total</td>
                      <td className="px-3 py-2 text-center">-</td>
                      <td className="px-3 py-2 text-right">{mealTotals.kcal.toFixed(0)}</td>
                      <td className="px-3 py-2 text-right text-blue-600">{mealTotals.protein.toFixed(1)}</td>
                      <td className="px-3 py-2 text-right text-yellow-600">{mealTotals.lipids.toFixed(1)}</td>
                      <td className="px-3 py-2 text-right text-purple-600">{mealTotals.carbohydrate.toFixed(1)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Planos Alimentares</h1>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
        </div>
      ) : plans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div key={plan._id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-sm text-gray-600 mb-1">Paciente: {plan.patientName}</p>
              <p className="text-xs text-gray-500 mb-4">
                {new Date(plan.createdAt).toLocaleDateString("pt-BR")}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedPlan(plan)}
                  className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                >
                  Visualizar
                </button>
                <button
                  onClick={() => handleDelete(plan._id)}
                  className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-center py-12 text-gray-500">
            <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">Nenhum plano alimentar salvo</p>
            <p className="text-sm mt-2">Crie planos na Calculadora Dietética</p>
          </div>
        </div>
      )}
    </div>
  )
}

function AppointmentsTab() {
  const [appointments, setAppointments] = useState<any[]>([])
  const [patients, setPatients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState<any>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [syncing, setSyncing] = useState(false)
  const [formData, setFormData] = useState({
    patientId: "",
    date: "",
    time: "",
    type: "Consulta",
    status: "scheduled",
    notes: ""
  })

  useEffect(() => {
    fetchAppointments()
    fetchPatients()
  }, [filterStatus])

  const fetchAppointments = async () => {
    try {
      const url = filterStatus === "all"
        ? "/api/appointments"
        : `/api/appointments?status=${filterStatus}`
      const res = await fetch(url)
      const data = await res.json()
      setAppointments(data.appointments || [])
    } catch (error) {
      console.error("Erro ao buscar agendamentos:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchPatients = async () => {
    try {
      const res = await fetch("/api/patients")
      const data = await res.json()
      setPatients(data.patients || [])
    } catch (error) {
      console.error("Erro ao buscar pacientes:", error)
    }
  }

  const syncWithCalendly = async () => {
    setSyncing(true)
    try {
      const res = await fetch("/api/calendly/sync", { method: "POST" })
      const data = await res.json()

      if (res.ok) {
        alert(`Sincronização concluída!\n${data.synced} novos agendamentos importados.\n${data.skipped} já existentes.`)
        await fetchAppointments()
      } else {
        alert(data.error || "Erro ao sincronizar com Calendly")
      }
    } catch (error) {
      console.error("Erro ao sincronizar:", error)
      alert("Erro ao sincronizar com Calendly")
    } finally {
      setSyncing(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const patient = patients.find(p => p._id === formData.patientId)
      const url = editingAppointment ? "/api/appointments" : "/api/appointments"
      const method = editingAppointment ? "PUT" : "POST"
      const body = editingAppointment
        ? { id: editingAppointment._id, ...formData }
        : { ...formData, patientName: patient?.name }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      })

      const data = await res.json()

      if (res.ok) {
        await fetchAppointments()
        setShowForm(false)
        setEditingAppointment(null)
        resetForm()
      } else {
        alert(data.error || "Erro ao salvar agendamento")
      }
    } catch (error) {
      console.error("Erro ao salvar agendamento:", error)
      alert("Erro ao salvar agendamento")
    }
  }

  const resetForm = () => {
    setFormData({
      patientId: "",
      date: "",
      time: "",
      type: "Consulta",
      status: "scheduled",
      notes: ""
    })
  }

  const handleEdit = (appointment: any) => {
    setEditingAppointment(appointment)
    setFormData({
      patientId: appointment.patientId,
      date: appointment.date,
      time: appointment.time,
      type: appointment.type || "Consulta",
      status: appointment.status,
      notes: appointment.notes || ""
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este agendamento?")) return

    try {
      const res = await fetch(`/api/appointments?id=${id}`, { method: "DELETE" })
      if (res.ok) {
        await fetchAppointments()
      }
    } catch (error) {
      console.error("Erro ao excluir agendamento:", error)
    }
  }

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/appointments", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      })

      if (res.ok) {
        await fetchAppointments()
      }
    } catch (error) {
      console.error("Erro ao atualizar status:", error)
    }
  }

  const getStatusBadge = (status: string) => {
    const badges: any = {
      scheduled: { bg: "bg-blue-100", text: "text-blue-700", label: "Agendado" },
      confirmed: { bg: "bg-green-100", text: "text-green-700", label: "Confirmado" },
      completed: { bg: "bg-gray-100", text: "text-gray-700", label: "Concluído" },
      cancelled: { bg: "bg-red-100", text: "text-red-700", label: "Cancelado" },
      noshow: { bg: "bg-orange-100", text: "text-orange-700", label: "Faltou" }
    }
    const badge = badges[status] || badges.scheduled
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    )
  }

  if (showForm) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {editingAppointment ? "Editar Agendamento" : "Novo Agendamento"}
          </h1>
          <button
            onClick={() => {
              setShowForm(false)
              setEditingAppointment(null)
              resetForm()
            }}
            className="text-gray-600 hover:text-gray-800"
          >
            ← Voltar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Paciente *</label>
              <select
                required
                value={formData.patientId}
                onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Selecione um paciente</option>
                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Data *</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Horário *</label>
              <input
                type="time"
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Consulta</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="Consulta">Consulta</option>
                <option value="Retorno">Retorno</option>
                <option value="Avaliação">Avaliação</option>
                <option value="Online">Online</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="scheduled">Agendado</option>
                <option value="confirmed">Confirmado</option>
                <option value="completed">Concluído</option>
                <option value="cancelled">Cancelado</option>
                <option value="noshow">Faltou</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Observações</label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Observações sobre o agendamento..."
              />
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              {editingAppointment ? "Atualizar" : "Agendar"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingAppointment(null)
                resetForm()
              }}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Agendamentos</h1>
        <div className="flex gap-3">
          <button
            onClick={syncWithCalendly}
            disabled={syncing}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300"
          >
            <Calendar className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Sincronizando..." : "Sincronizar Calendly"}
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Novo Agendamento
          </button>
        </div>
      </div>

      {/* Calendly Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <p className="text-sm text-blue-800">
          <strong>Integração Calendly:</strong> Configure o webhook no painel do Calendly para{" "}
          <code className="bg-blue-100 px-1 rounded">https://seu-dominio.com/api/calendly/webhook</code>{" "}
          para receber agendamentos automaticamente. Ou clique em "Sincronizar Calendly" para importar manualmente.
        </p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex gap-2">
          {[
            { value: "all", label: "Todos" },
            { value: "scheduled", label: "Agendados" },
            { value: "confirmed", label: "Confirmados" },
            { value: "completed", label: "Concluídos" },
            { value: "cancelled", label: "Cancelados" }
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => setFilterStatus(filter.value)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterStatus === filter.value
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
        </div>
      ) : appointments.length > 0 ? (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data/Hora</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paciente</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fonte</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.map((appointment) => (
                <tr key={appointment._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>{new Date(appointment.date).toLocaleDateString("pt-BR")}</div>
                    <div className="text-xs text-gray-500">{appointment.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <div>{appointment.patientName}</div>
                    {appointment.patientEmail && (
                      <div className="text-xs text-gray-500">{appointment.patientEmail}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {appointment.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(appointment.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {appointment.source === "calendly" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                        <Calendar className="h-3 w-3" />
                        Calendly
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">Manual</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex justify-end gap-2">
                      {appointment.status === "scheduled" && (
                        <button
                          onClick={() => updateStatus(appointment._id, "confirmed")}
                          className="text-green-600 hover:text-green-900"
                        >
                          Confirmar
                        </button>
                      )}
                      {appointment.status === "confirmed" && (
                        <button
                          onClick={() => updateStatus(appointment._id, "completed")}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Concluir
                        </button>
                      )}
                      <button
                        onClick={() => handleEdit(appointment)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(appointment._id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-center py-12 text-gray-500">
            <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">Nenhum agendamento encontrado</p>
            <p className="text-sm mt-2">Clique em "Novo Agendamento" para criar</p>
          </div>
        </div>
      )}
    </div>
  )
}

function SettingsTab() {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [settings, setSettings] = useState({
    name: "",
    email: "",
    phone: "",
    crnNumber: "",
    crnRegion: "",
    specialization: "",
    clinicName: "",
    clinicAddress: "",
    clinicPhone: "",
    about: "",
    // Thresholds for patient substitution alerts (percent)
    thresholdProteins: 10,
    thresholdLipids: 10,
    thresholdCarbs: 10,
    thresholdFiber: 10
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings")
      const data = await res.json()
      if (data.settings) {
        setSettings({
          name: data.settings.name || session?.user?.name || "",
          email: data.settings.email || session?.user?.email || "",
          phone: data.settings.phone || "",
          crnNumber: data.settings.crnNumber || "",
          crnRegion: data.settings.crnRegion || "",
          specialization: data.settings.specialization || "",
          clinicName: data.settings.clinicName || "",
          clinicAddress: data.settings.clinicAddress || "",
          clinicPhone: data.settings.clinicPhone || "",
          about: data.settings.about || "",
          thresholdProteins: data.settings.thresholdProteins ?? 10,
          thresholdLipids: data.settings.thresholdLipids ?? 10,
          thresholdCarbs: data.settings.thresholdCarbs ?? 10,
          thresholdFiber: data.settings.thresholdFiber ?? 10
        })
      }
    } catch (error) {
      console.error("Erro ao carregar configurações:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setSuccess(false)

    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings)
      })

      if (res.ok) {
        setSuccess(true)
        setTimeout(() => setSuccess(false), 3000)
      }
    } catch (error) {
      console.error("Erro ao salvar configurações:", error)
    } finally {
      setLoading(false)
    }
  }

  const crnRegions = [
    { value: "CRN1", label: "CRN1 - Acre, Amazonas, Distrito Federal, Mato Grosso, Rondônia, Roraima" },
    { value: "CRN2", label: "CRN2 - Rio Grande do Sul" },
    { value: "CRN3", label: "CRN3 - São Paulo, Mato Grosso do Sul" },
    { value: "CRN4", label: "CRN4 - Rio de Janeiro, Espírito Santo" },
    { value: "CRN5", label: "CRN5 - Bahia, Sergipe" },
    { value: "CRN6", label: "CRN6 - Pernambuco, Alagoas, Paraíba, Rio Grande do Norte" },
    { value: "CRN7", label: "CRN7 - Ceará, Piauí" },
    { value: "CRN8", label: "CRN8 - Paraná" },
    { value: "CRN9", label: "CRN9 - Minas Gerais" },
    { value: "CRN10", label: "CRN10 - Maranhão, Tocantins, Pará, Amapá" },
    { value: "CRN11", label: "CRN11 - Santa Catarina" },
    { value: "CRN12", label: "CRN12 - Goiás" },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Configurações</h1>

      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          ✓ Configurações salvas com sucesso!
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
        <div className="space-y-6">
          {/* Dados Pessoais */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Dados Pessoais</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  disabled
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  placeholder="(00) 00000-0000"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Dados Profissionais */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Dados Profissionais</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Número do CRN</label>
                <input
                  type="text"
                  value={settings.crnNumber}
                  onChange={(e) => setSettings({ ...settings, crnNumber: e.target.value })}
                  placeholder="12345"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Regional do CRN</label>
                <select
                  value={settings.crnRegion}
                  onChange={(e) => setSettings({ ...settings, crnRegion: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Selecione a regional</option>
                  {crnRegions.map((region) => (
                    <option key={region.value} value={region.value}>
                      {region.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Especialização</label>
                <input
                  type="text"
                  value={settings.specialization}
                  onChange={(e) => setSettings({ ...settings, specialization: e.target.value })}
                  placeholder="Ex: Nutrição Clínica, Esportiva, Estética..."
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Dados da Clínica/Consultório */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Dados da Clínica/Consultório</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Clínica</label>
                <input
                  type="text"
                  value={settings.clinicName}
                  onChange={(e) => setSettings({ ...settings, clinicName: e.target.value })}
                  placeholder="Nome do consultório ou clínica"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Endereço da Clínica</label>
                <input
                  type="text"
                  value={settings.clinicAddress}
                  onChange={(e) => setSettings({ ...settings, clinicAddress: e.target.value })}
                  placeholder="Endereço completo"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone da Clínica</label>
                <input
                  type="text"
                  value={settings.clinicPhone}
                  onChange={(e) => setSettings({ ...settings, clinicPhone: e.target.value })}
                  placeholder="(00) 0000-0000"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Sobre */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Apresentação</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sobre você</label>
              <textarea
                rows={4}
                value={settings.about}
                onChange={(e) => setSettings({ ...settings, about: e.target.value })}
                placeholder="Breve apresentação profissional (será exibida nos planos alimentares)..."
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t">
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-green-400"
          >
            {loading ? "Salvando..." : "Salvar Alterações"}
          </button>
        </div>
      </form>
    </div>
  )
}
