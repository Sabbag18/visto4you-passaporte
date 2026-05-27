import Formulario from '../components/Formulario'
import Header from '../components/Header'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050528] text-white">
      <Header />

      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#E6DDC4] mb-4">
            Solicitação de Passaporte
          </h1>

          <p className="text-zinc-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Preencha o formulário abaixo para iniciarmos sua solicitação.
          </p>
        </div>

        <Formulario />
      </section>
    </main>
  )
}


