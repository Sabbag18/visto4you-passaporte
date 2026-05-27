import Image from 'next/image'

export default function Header() {
  return (
    <header className="border-b border-white/10 bg-black/20 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="Visto4You"
            width={120}
            height={120}
          />

          <div>
            <p className="text-[#E6DDC4] font-semibold text-lg">
              Visto4You
            </p>

            <p className="text-zinc-400 text-sm">
              

            </p>
          </div>
        </div>
      </div>
    </header>
  )

}
