import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Send, CheckCircle2, Loader2 } from "lucide-react";

const WEB3FORMS_KEY = "0ddd90ab-de78-4a56-9441-9d6141a87869";

export function EmailFormPage() {
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEnviando(true);
    setErro("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const nome = String(formData.get("nome") || "").trim();
    const telefone = String(formData.get("telefone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const endereco = String(formData.get("endereco") || "").trim();
    const alturaBarco = String(formData.get("altura_barco") || "").trim();
    const larguraBarco = String(formData.get("largura_barco") || "").trim();
    const comprimentoBarco = String(
      formData.get("comprimento_barco") || "",
    ).trim();
    const pesoBarco = String(formData.get("peso_barco") || "").trim();
    const modelo = String(formData.get("modelo") || "").trim();
    const valorSeguro = String(formData.get("valor_seguro") || "").trim();
    const origem = String(formData.get("origem") || "").trim();
    const destino = String(formData.get("destino") || "").trim();
    const mensagem = String(formData.get("mensagem") || "").trim();

    const payload = new FormData();
    payload.append("access_key", WEB3FORMS_KEY);
    payload.append("subject", `Cotacao Transgenic - ${modelo} (${nome})`);
    payload.append("from_name", "Site Transgenic");
    payload.append("replyto", email);
    payload.append("Nome", nome);
    payload.append("Telefone", telefone);
    payload.append("E-mail", email);
    payload.append("Endereco", endereco);
    payload.append("Altura do Barco", alturaBarco);
    payload.append("Largura do Barco", larguraBarco);
    payload.append("Comprimento do Barco", comprimentoBarco);
    payload.append("Peso do Barco", pesoBarco);
    payload.append("Modelo", modelo);
    payload.append("Valor Para Efeito do Seguro", valorSeguro);
    payload.append("Origem/Marina", origem);
    payload.append("Destino/Marina", destino);
    payload.append("Mensagem", mensagem);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Falha ao enviar o formulário.");
      }

      setEnviado(true);
      form.reset();
    } catch (err) {
      setErro(
        err instanceof Error
          ? err.message
          : "Não foi possível enviar sua solicitação agora. Tente novamente.",
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#801818] transition hover:text-[#631111]"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para a página inicial
      </Link>

      <div className="rounded-2xl border border-black bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-2xl font-extrabold text-black sm:text-3xl">
          Solicite um orçamento conosco preenchendo o{" "}
          <span className="text-[#801818]">formulário abaixo</span>
        </h1>
        <p className="mt-2 text-sm font-semibold text-neutral-700">
          Campos com (*) são obrigatórios
        </p>

        {enviado ? (
          <div className="mt-8 rounded-xl border border-emerald-700 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h2 className="mt-3 text-lg font-bold text-black">
              E-mail enviado com sucesso!
            </h2>
            <p className="mt-1 text-sm text-neutral-700">
              Recebemos os dados da sua embarcação e responderemos em breve no
              e-mail informado.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setEnviado(false)}
                className="rounded-lg border-2 border-[#801818] px-4 py-2 text-sm font-semibold text-[#801818] transition hover:bg-[#801818] hover:text-white"
              >
                Enviar outra cotação
              </button>
              <Link
                to="/"
                className="rounded-lg border-2 border-[#801818] bg-[#801818] px-4 py-2 text-sm font-semibold text-white transition hover:bg-transparent hover:text-[#801818]"
              >
                Voltar ao início
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            {erro && (
              <div className="rounded-lg border border-black bg-[#801818]/10 px-4 py-3 text-sm text-[#801818]">
                {erro}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-black">
                  Nome <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="nome"
                  required
                  placeholder="Ex.: João Silva"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black">
                  Telefone <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="tel"
                  name="telefone"
                  required
                  placeholder="Ex.: (11) 99999-9999"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-black">
                  E-mail <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="voce@exemplo.com"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black">
                  Endereço <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="endereco"
                  required
                  placeholder="Rua, número, bairro, cidade - UF"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-black">
                  Altura do Barco <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="altura_barco"
                  required
                  placeholder="Ex.: 3,20 m"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black">
                  Largura do Barco <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="largura_barco"
                  required
                  placeholder="Ex.: 3,80 m"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-black">
                  Comprimento do Barco <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="comprimento_barco"
                  required
                  placeholder="Ex.: 12,50 m (42 pés)"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black">
                  Peso do Barco <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="peso_barco"
                  required
                  placeholder="Ex.: 8.500 kg"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-black">
                  Modelo <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="modelo"
                  required
                  placeholder="Ex.: Curruíra 42"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black">
                  Valor Para Efeito do Seguro{" "}
                  <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="valor_seguro"
                  required
                  placeholder="Ex.: R$ 1.200.000,00"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-black">
                  Origem/Marina <span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="origem"
                  required
                  placeholder="Ex.: Guarujá (SP)"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-black">
                  Destino/Marina<span className="text-[#801818]">*</span>
                </label>
                <input
                  type="text"
                  name="destino"
                  required
                  placeholder="Ex.: Angra dos Reis (RJ)"
                  className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-black">
                Observações <span className="text-[#801818]">*</span>
              </label>
              <textarea
                name="mensagem"
                rows={4}
                required
                placeholder="Informe detalhes adicionais sobre a embarcação, local de retirada/entrega ou prazo..."
                className="mt-1.5 w-full rounded-lg border border-black px-3.5 py-2.5 text-sm text-black outline-none transition focus:border-[#801818] focus:ring-2 focus:ring-[#801818]/20"
              />
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#801818] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#631111] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {enviando ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Enviar e-mail
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default EmailFormPage;
