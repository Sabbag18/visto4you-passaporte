'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ProgressBar from './ProgressBar'

const etapas = [
  'Dados pessoais',
  'Documentos',
  'Endereço',
  'Contato',
  'Passaporte',
]

export default function Formulario() {
  const [step, setStep] = useState(1)

  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    sexo: '',
    nascimento: '',
    cidadeNascimento: '',
    estadoNascimento: '',
    nacionalidade: 'Brasileira',
    nomeMae: '',
    nomePai: '',
    estadoCivil: '',

    menorIdade: '',
    nomeResponsavel: '',
    cpfResponsavel: '',
    tipoAutorizacao: '',

    tipoDocumento: '',
    numeroDocumento: '',
    orgaoEmissor: '',
    ufRg: '',
    dataEmissaoRg: '',

    cep: '',
    endereco: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',

    email: '',
    telefone: '',
    whatsapp: '',

    possuiPassaporte: '',
    numeroPassaporte: '',
    validadePassaporte: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async () => {
    try {

      await fetch(
        'https://script.google.com/macros/s/AKfycbwKGBUggn7ZyzxgqwtkpERly7XhfrFeMqEMY2_qbsv5o7WnSRXv-t0Sewe03hL6azlL/exec',
        {
          method: 'POST',
          body: JSON.stringify(formData),
        }
      )

      alert('Solicitação enviada com sucesso!')

    } catch (error) {

      alert('Erro ao enviar formulário.')

    }
  }

  return (
    <div className="bg-[#0D0D2B] border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl">

      <ProgressBar step={step} total={etapas.length} />

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-[#E6DDC4]">
          {etapas[step - 1]}
        </h2>

        <p className="text-zinc-400 mt-2">
          Preencha as informações abaixo.
        </p>
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >

        {step === 1 && (
          <div className="grid md:grid-cols-2 gap-5">

            <Input
              label="Nome completo"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
            />

            <Input
              label="CPF"
              name="cpf"
              value={formData.cpf}
              onChange={handleChange}
              required
            />

            <Select
              label="Sexo"
              name="sexo"
              value={formData.sexo}
              onChange={handleChange}
              options={['Masculino', 'Feminino']}
              required
            />

            <Input
              label="Data de nascimento"
              type="date"
              name="nascimento"
              value={formData.nascimento}
              onChange={handleChange}
              required
            />

            <Input
              label="Cidade de nascimento"
              name="cidadeNascimento"
              value={formData.cidadeNascimento}
              onChange={handleChange}
              required
            />

            <Input
              label="Estado de nascimento"
              name="estadoNascimento"
              value={formData.estadoNascimento}
              onChange={handleChange}
              required
            />

            <Input
              label="Nome da mãe"
              name="nomeMae"
              value={formData.nomeMae}
              onChange={handleChange}
              required
            />

            <Input
              label="Nome do pai"
              name="nomePai"
              value={formData.nomePai}
              onChange={handleChange}
            />

            <Select
              label="Estado civil"
              name="estadoCivil"
              value={formData.estadoCivil}
              onChange={handleChange}
              options={[
                'Solteiro(a)',
                'Casado(a)',
                'Divorciado(a)',
                'Viúvo(a)',
              ]}
              required
            />

            <Select
              label="Menor de idade?"
              name="menorIdade"
              value={formData.menorIdade}
              onChange={handleChange}
              options={['Sim', 'Não']}
              required
            />

            {formData.menorIdade === 'Sim' && (
              <>
                <Input
                  label="Nome do responsável"
                  name="nomeResponsavel"
                  value={formData.nomeResponsavel}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="CPF do responsável"
                  name="cpfResponsavel"
                  value={formData.cpfResponsavel}
                  onChange={handleChange}
                  required
                />

                <Select
                  label="Tipo de autorização"
                  name="tipoAutorizacao"
                  value={formData.tipoAutorizacao}
                  onChange={handleChange}
                  options={[
                    'Viaja desacompanhado',
                    'Viaja acompanhado de apenas um dos pais',
                    'Viaja acompanhado de terceiro',
                    'Sem autorização',
                    'Autorização permanente',
                    'Autorização para uma viagem',
                  ]}
                  required
                />
              </>
            )}

          </div>
        )}

        {step === 2 && (
          <div className="grid md:grid-cols-2 gap-5">

            <Select
              label="Tipo de documento"
              name="tipoDocumento"
              value={formData.tipoDocumento}
              onChange={handleChange}
              options={[
                'RG',
                'Certidão de nascimento',
              ]}
              required
            />

            <Input
              label="Número do documento"
              name="numeroDocumento"
              value={formData.numeroDocumento}
              onChange={handleChange}
              required
            />

            <Input
              label="Órgão emissor"
              name="orgaoEmissor"
              value={formData.orgaoEmissor}
              onChange={handleChange}
            />

            <Input
              label="UF do documento"
              name="ufRg"
              value={formData.ufRg}
              onChange={handleChange}
            />

            <Input
              label="Data de emissão"
              type="date"
              name="dataEmissaoRg"
              value={formData.dataEmissaoRg}
              onChange={handleChange}
            />

          </div>
        )}

        {step === 3 && (
          <div className="grid md:grid-cols-2 gap-5">

            <Input
              label="CEP"
              name="cep"
              value={formData.cep}
              onChange={handleChange}
              required
            />

            <Input
              label="Endereço"
              name="endereco"
              value={formData.endereco}
              onChange={handleChange}
              required
            />

            <Input
              label="Número"
              name="numero"
              value={formData.numero}
              onChange={handleChange}
              required
            />

            <Input
              label="Complemento"
              name="complemento"
              value={formData.complemento}
              onChange={handleChange}
            />

            <Input
              label="Bairro"
              name="bairro"
              value={formData.bairro}
              onChange={handleChange}
              required
            />

            <Input
              label="Cidade"
              name="cidade"
              value={formData.cidade}
              onChange={handleChange}
              required
            />

            <Input
              label="Estado"
              name="estado"
              value={formData.estado}
              onChange={handleChange}
              required
            />

          </div>
        )}

        {step === 4 && (
          <div className="grid md:grid-cols-2 gap-5">

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <Input
              label="Telefone"
              name="telefone"
              value={formData.telefone}
              onChange={handleChange}
            />

            <Input
              label="WhatsApp"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              required
            />

          </div>
        )}

        {step === 5 && (
          <div className="grid md:grid-cols-2 gap-5">

            <Select
              label="Já possui passaporte?"
              name="possuiPassaporte"
              value={formData.possuiPassaporte}
              onChange={handleChange}
              options={['Sim', 'Não']}
              required
            />

            {formData.possuiPassaporte === 'Sim' && (
              <>
                <Input
                  label="Número do passaporte"
                  name="numeroPassaporte"
                  value={formData.numeroPassaporte}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="Validade do passaporte"
                  type="date"
                  name="validadePassaporte"
                  value={formData.validadePassaporte}
                  onChange={handleChange}
                  required
                />
              </>
            )}

          </div>
        )}

      </motion.div>

      <div className="flex justify-between mt-10">

        <button
          onClick={() => setStep(step - 1)}
          disabled={step === 1}
          className="px-6 py-3 rounded-xl border border-white/10 text-white disabled:opacity-30"
        >
          Voltar
        </button>

        {step < etapas.length ? (
          <button
            onClick={() => setStep(step + 1)}
            className="px-6 py-3 rounded-xl bg-[#C60018] hover:opacity-90 transition"
          >
            Próximo
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl bg-[#E6DDC4] text-black font-semibold hover:opacity-90 transition"
          >
            Finalizar solicitação
          </button>
        )}

      </div>
    </div>
  )
}

function Input({ label, required, ...props }: any) {
  return (
    <div>
      <label className="block mb-2 text-sm text-[#E6DDC4]">
        {label}
        {required && (
          <span className="text-red-500 ml-1">*</span>
        )}
      </label>

      <input
        {...props}
        required={required}
        className="w-full bg-[#050528] border border-white/10 rounded-xl p-4 outline-none focus:border-[#C60018] transition"
      />
    </div>
  )
}

function Select({
  label,
  options,
  required,
  ...props
}: any) {
  return (
    <div>
      <label className="block mb-2 text-sm text-[#E6DDC4]">
        {label}
        {required && (
          <span className="text-red-500 ml-1">*</span>
        )}
      </label>

      <select
        {...props}
        required={required}
        className="w-full bg-[#050528] border border-white/10 rounded-xl p-4 outline-none focus:border-[#C60018] transition"
      >
        <option value="">Selecione</option>

        {options.map((option: string) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}
