"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"
import {
  Calendar,
  FileText,
  User,
  Calculator,
  Clock,
  CheckCircle,
  ArrowRight,
  Utensils
} from "lucide-react"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/dashboard")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const isAdmin = session.user?.role === "admin"

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Olá, {session.user?.name?.split(" ")[0]}! 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Bem-vindo(a) ao seu painel. Aqui você pode acompanhar sua jornada nutricional.
          </p>
        </div>

        {/* Admin Link */}
        {isAdmin && (
          <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-green-800">Área Administrativa</h3>
                <p className="text-sm text-green-600">Você tem acesso ao painel de administração</p>
              </div>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Acessar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}

        {/* My Diet Card - Highlight for patients */}
        {!isAdmin && (
          <div className="mb-8">
            <Link
              href="/minha-dieta"
              className="block bg-linear-to-r from-green-600 to-green-700 rounded-xl p-6 text-white hover:from-green-700 hover:to-green-800 transition-all shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                    <Utensils className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Minha Dieta</h3>
                    <p className="text-green-100">Visualize seu plano alimentar e faça substituições</p>
                  </div>
                </div>
                <ArrowRight className="h-6 w-6 text-white" />
              </div>
            </Link>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/agendamento"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Agendar Consulta</h3>
                <p className="text-sm text-gray-600">Marque sua próxima consulta</p>
              </div>
            </div>
          </Link>

          <Link
            href="/imc"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <Calculator className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Calcular IMC</h3>
                <p className="text-sm text-gray-600">Verifique seu índice de massa</p>
              </div>
            </div>
          </Link>

          <Link
            href="/contato"
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Fale Conosco</h3>
                <p className="text-sm text-gray-600">Entre em contato</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{session.user?.name}</h3>
                <p className="text-sm text-gray-600">{session.user?.email}</p>
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Informações</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Status</span>
                  <span className="text-green-600 font-medium">Ativo</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tipo de conta</span>
                  <span className="text-gray-900 font-medium capitalize">{session.user?.role === "admin" ? "Nutricionista" : "Paciente"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-600" />
              Próximas Consultas
            </h3>

            <div className="text-center py-8 text-gray-500">
              <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>Você não tem consultas agendadas</p>
              <Link
                href="/agendamento"
                className="inline-block mt-4 text-green-600 font-medium hover:text-green-700"
              >
                Agendar agora →
              </Link>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Sua Jornada
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">0</div>
              <div className="text-sm text-gray-600 mt-1">Consultas Realizadas</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">0</div>
              <div className="text-sm text-gray-600 mt-1">Planos Alimentares</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">0</div>
              <div className="text-sm text-gray-600 mt-1">Receitas Salvas</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600">0</div>
              <div className="text-sm text-gray-600 mt-1">Metas Alcançadas</div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-linear-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <h3 className="font-semibold text-lg mb-2">💡 Dica do Dia</h3>
          <p className="text-green-100">
            Manter uma alimentação equilibrada não significa fazer dietas restritivas.
            Priorize alimentos naturais e mantenha-se hidratado ao longo do dia!
          </p>
        </div>
      </div>
    </div>
  )
}
