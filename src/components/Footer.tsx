import Link from "next/link"
import { Leaf, Instagram, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-500" />
              <span className="text-xl font-bold">
                Ryani <span className="text-green-500">Antonio</span>
              </span>
            </Link>
            <p className="mt-4 text-gray-400 max-w-md">
              Nutricionista dedicada a transformar vidas através de uma alimentação
              saudável e personalizada. Juntos, vamos alcançar seus objetivos de saúde!
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="https://instagram.com/nutriryani"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-500 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-green-500">
              Links Rápidos
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/sobre" className="text-gray-400 hover:text-white transition-colors">
                  Sobre Mim
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="text-gray-400 hover:text-white transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/imc" className="text-gray-400 hover:text-white transition-colors">
                  Calculadora IMC
                </Link>
              </li>
              <li>
                <Link href="/agendamento" className="text-gray-400 hover:text-white transition-colors">
                  Agendar Consulta
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-green-500">
              Contato
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-green-500" />
                <span>(31) 99999-9999</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-green-500" />
                <span>contato@nutriryani.com.br</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                <span>Belo Horizonte, MG</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Ryani Antonio - Nutricionista. Todos os direitos reservados.
            <br />
            <span className="text-xs">CRN: XXXXX</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
