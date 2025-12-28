import Link from "next/link"
import { Calendar, Heart, Award, Users, Baby, Apple, Dumbbell, Stethoscope } from "lucide-react"

export const metadata = {
  title: "Serviços | Ryani Antonio - Nutricionista",
  description: "Conheça os serviços de nutrição oferecidos pela nutricionista Ryani Antonio",
}

const services = [
  {
    icon: Heart,
    title: "Emagrecimento Saudável",
    description: "Programa personalizado para perda de peso de forma sustentável, sem dietas restritivas. Foco em reeducação alimentar para resultados duradouros e melhora da qualidade de vida.",
    features: [
      "Plano alimentar individualizado",
      "Acompanhamento semanal",
      "Estratégias para controle da ansiedade",
      "Educação nutricional",
    ],
  },
  {
    icon: Dumbbell,
    title: "Nutrição Esportiva",
    description: "Otimize seu desempenho nos treinos com alimentação adequada. Atendimento para atletas profissionais e amadores, praticantes de musculação, corrida e outros esportes.",
    features: [
      "Periodização nutricional",
      "Suplementação adequada",
      "Estratégias pré e pós-treino",
      "Composição corporal",
    ],
  },
  {
    icon: Stethoscope,
    title: "Nutrição Clínica",
    description: "Tratamento nutricional para diversas condições de saúde como diabetes, hipertensão, doenças cardiovasculares, intolerâncias e alergias alimentares.",
    features: [
      "Avaliação clínica completa",
      "Dietas terapêuticas",
      "Acompanhamento de exames",
      "Integração com equipe médica",
    ],
  },
  {
    icon: Apple,
    title: "Reeducação Alimentar",
    description: "Aprenda a se alimentar de forma saudável e equilibrada. Transforme sua relação com a comida e desenvolva hábitos alimentares que durarão a vida toda.",
    features: [
      "Sem restrições extremas",
      "Alimentação consciente",
      "Planejamento de refeições",
      "Lista de compras saudáveis",
    ],
  },
  {
    icon: Baby,
    title: "Nutrição Materno-Infantil",
    description: "Acompanhamento nutricional para gestantes, lactantes e crianças. Garantindo o melhor desenvolvimento e saúde para mães e filhos.",
    features: [
      "Nutrição na gestação",
      "Alimentação na amamentação",
      "Introdução alimentar",
      "Nutrição infantil",
    ],
  },
  {
    icon: Users,
    title: "Nutrição Empresarial",
    description: "Programas de saúde e qualidade de vida para empresas. Palestras, workshops e atendimento para colaboradores.",
    features: [
      "Palestras educativas",
      "Avaliação nutricional",
      "Programas de bem-estar",
      "Consultoria em alimentação",
    ],
  },
]

export default function ServicosPage() {
  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="bg-linear-to-br from-green-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Meus <span className="text-green-600">Serviços</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Ofereço acompanhamento nutricional personalizado para diferentes
            objetivos e necessidades. Cada plano é desenvolvido especialmente para você.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-600 transition-colors">
                  <service.icon className="h-7 w-7 text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-600 text-sm">{service.description}</p>
                <ul className="mt-4 space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <svg
                        className="h-4 w-4 text-green-600 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-green-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Pronto para começar?
          </h2>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Agende sua consulta e descubra qual o melhor plano para você
          </p>
          <Link
            href="/agendamento"
            className="mt-8 inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 font-medium rounded-full hover:bg-green-50 transition-colors"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Agendar Consulta
          </Link>
        </div>
      </section>
    </div>
  )
}
