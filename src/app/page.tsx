import Link from "next/link"
import { ArrowRight, Calendar, Calculator, Apple, Heart, Award, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-green-50 via-white to-green-50 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
                Nutricionista Especializada
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Transforme sua{" "}
                <span className="text-green-600">saúde</span> através da{" "}
                <span className="text-green-600">alimentação</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-xl">
                Olá! Sou Ryani Antonio, nutricionista apaixonada por ajudar pessoas
                a alcançarem seus objetivos de saúde através de uma alimentação
                equilibrada e personalizada.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/agendamento"
                  className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  Agendar Consulta
                </Link>
                <Link
                  href="/imc"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-green-600 text-green-600 font-medium rounded-full hover:bg-green-50 transition-colors"
                >
                  <Calculator className="h-5 w-5 mr-2" />
                  Calcular IMC
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-full bg-linear-to-br from-green-400 to-green-600 p-2">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <div className="text-center p-8">
                    <Apple className="h-24 w-24 text-green-600 mx-auto" />
                    <p className="mt-4 text-2xl font-bold text-gray-900">Ryani Antonio</p>
                    <p className="text-gray-500">Nutricionista</p>
                    <p className="text-sm text-green-600 mt-2">CRN: XXXXX</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Como posso te ajudar?
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Ofereço acompanhamento nutricional personalizado para diferentes
              objetivos e necessidades
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Emagrecimento Saudável",
                description: "Perca peso de forma sustentável, sem dietas restritivas. Reeducação alimentar para resultados duradouros.",
              },
              {
                icon: Award,
                title: "Nutrição Esportiva",
                description: "Otimize seu desempenho nos treinos com alimentação adequada para atletas e praticantes de atividade física.",
              },
              {
                icon: Users,
                title: "Nutrição Clínica",
                description: "Tratamento nutricional para diabetes, hipertensão, intolerâncias alimentares e outras condições.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow group"
              >
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-600 transition-colors">
                  <service.icon className="h-7 w-7 text-green-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/servicos"
              className="inline-flex items-center text-green-600 font-medium hover:text-green-700"
            >
              Ver todos os serviços
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Pronto para começar sua transformação?
          </h2>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Agende sua primeira consulta e dê o primeiro passo para uma vida mais saudável
          </p>
          <Link
            href="/agendamento"
            className="mt-8 inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 font-medium rounded-full hover:bg-green-50 transition-colors"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Agendar Agora
          </Link>
        </div>
      </section>

      {/* Testimonials placeholder */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              O que dizem meus pacientes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                text: "Perdi 15kg em 6 meses de acompanhamento. A Ryani é uma profissional incrível!",
              },
              {
                name: "João Santos",
                text: "Consegui melhorar meu desempenho nos treinos com as orientações nutricionais.",
              },
              {
                name: "Ana Costa",
                text: "Finalmente aprendi a me alimentar de forma saudável sem passar fome.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <div className="flex items-center space-x-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <p className="mt-4 font-medium text-gray-900">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
