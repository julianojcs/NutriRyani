import { Award, GraduationCap, Heart, Leaf, Target, Users } from "lucide-react"

export const metadata = {
  title: "Sobre | Ryani Antonio - Nutricionista",
  description: "Conheça a trajetória e formação da nutricionista Ryani Antonio",
}

export default function SobrePage() {
  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="bg-linear-to-br from-green-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Sobre <span className="text-green-600">Mim</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600">
                Sou Ryani Antonio, nutricionista formada e apaixonada por ajudar
                pessoas a transformarem suas vidas através de uma alimentação
                consciente e equilibrada.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                Minha abordagem é baseada na individualidade de cada paciente,
                respeitando suas preferências, rotina e objetivos. Acredito que
                uma alimentação saudável deve ser prazerosa e sustentável.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                Com anos de experiência atendendo pacientes com diferentes
                objetivos - desde emagrecimento até performance esportiva -
                desenvolvi uma metodologia que combina ciência e praticidade.
              </p>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="w-80 h-80 rounded-full bg-linear-to-br from-green-400 to-green-600 p-2">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <div className="text-center">
                    <Leaf className="h-20 w-20 text-green-600 mx-auto" />
                    <p className="mt-4 text-xl font-bold text-gray-900">Ryani Antonio</p>
                    <p className="text-gray-500">Nutricionista</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formação */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Formação e <span className="text-green-600">Especialização</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: GraduationCap,
                title: "Graduação em Nutrição",
                description: "Formação completa em Nutrição por instituição de ensino reconhecida pelo MEC.",
              },
              {
                icon: Award,
                title: "Pós-Graduação",
                description: "Especialização em Nutrição Clínica e Funcional.",
              },
              {
                icon: Target,
                title: "Nutrição Esportiva",
                description: "Capacitação em nutrição para atletas e praticantes de atividade física.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <item.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Meus <span className="text-green-600">Valores</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Humanização",
                description: "Atendimento acolhedor e sem julgamentos, respeitando a história de cada paciente.",
              },
              {
                icon: Target,
                title: "Personalização",
                description: "Planos alimentares individualizados, adaptados à sua realidade e preferências.",
              },
              {
                icon: Users,
                title: "Parceria",
                description: "Acompanhamento contínuo e suporte para você alcançar seus objetivos.",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-sm"
              >
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {value.title}
                </h3>
                <p className="mt-3 text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRN */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600">
            Registro no Conselho Regional de Nutrição:{" "}
            <span className="font-semibold text-green-600">CRN-X XXXXX</span>
          </p>
        </div>
      </section>
    </div>
  )
}
