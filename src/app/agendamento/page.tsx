"use client"

import { Calendar, Clock, MapPin, Video } from "lucide-react"

export default function AgendamentoPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/ryani-antonio"

  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="bg-linear-to-br from-green-50 to-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Calendar className="h-16 w-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Agende sua <span className="text-green-600">Consulta</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Escolha o melhor horário para você. Atendo presencialmente e online.
          </p>
        </div>
      </section>

      {/* Tipos de Consulta */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <MapPin className="h-7 w-7 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Consulta Presencial
              </h3>
              <p className="text-gray-600 mb-4">
                Atendimento no consultório com avaliação completa, incluindo
                bioimpedância e antropometria.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <Clock className="h-4 w-4 text-green-600 mr-2" />
                  Duração: 50-60 minutos
                </li>
                <li className="flex items-center">
                  <MapPin className="h-4 w-4 text-green-600 mr-2" />
                  Belo Horizonte, MG
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Video className="h-7 w-7 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Consulta Online
              </h3>
              <p className="text-gray-600 mb-4">
                Atendimento por videochamada, ideal para quem busca praticidade
                ou está em outra cidade.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <Clock className="h-4 w-4 text-green-600 mr-2" />
                  Duração: 50-60 minutos
                </li>
                <li className="flex items-center">
                  <Video className="h-4 w-4 text-green-600 mr-2" />
                  Via Google Meet ou Zoom
                </li>
              </ul>
            </div>
          </div>

          {/* Calendly Embed */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
              Escolha o melhor horário
            </h2>

            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="aspect-video bg-white rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center p-8">
                  <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Calendário de Agendamento
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Clique no botão abaixo para abrir o calendário e escolher seu horário
                  </p>
                  <a
                    href={calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-medium rounded-full hover:bg-green-700 transition-colors"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Abrir Calendário
                  </a>
                  <p className="mt-4 text-sm text-gray-500">
                    Você será redirecionado para o Calendly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Perguntas Frequentes
          </h2>

          <div className="space-y-4">
            {[
              {
                question: "O que levar na primeira consulta?",
                answer: "Traga exames laboratoriais recentes (se tiver), lista de medicamentos que usa e um diário alimentar dos últimos 3 dias.",
              },
              {
                question: "Como funciona o retorno?",
                answer: "Os retornos são agendados conforme a necessidade, geralmente a cada 15 ou 30 dias, para acompanhar sua evolução e ajustar o plano alimentar.",
              },
              {
                question: "Aceita convênio?",
                answer: "No momento, atendo apenas particular. Mas posso fornecer recibo para reembolso junto ao seu plano de saúde.",
              },
              {
                question: "Como funciona a consulta online?",
                answer: "Você receberá um link para videochamada no horário agendado. A consulta segue o mesmo protocolo da presencial, com anamnese completa e orientações personalizadas.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <h3 className="font-medium text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
