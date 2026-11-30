import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { usePrivateApi } from "@/auth/usePrivateApi";
import { Icon } from "@/components/ui/Icon";
import { mensagemErro } from "@/lib/api";
import { dataHoraFormatada, moeda } from "@/lib/booking";
import { textoBeneficio } from "@/lib/fidelidade";
import { estadosAgenda, type Agendamento } from "@/types/agenda";

const idValido = /^[1-9]\d*$/;

export function AgendamentoDetalhePage() {
  const { id = "" } = useParams();
  const request = usePrivateApi();
  const [item, setItem] = useState<Agendamento | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (!idValido.test(id)) {
      setItem(null);
      setLoading(false);
      setError("Agendamento inválido.");
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError("");
    request<Agendamento>(`/agendamentos/${Number(id)}`, { signal: controller.signal })
      .then(setItem)
      .catch((err) => {
        if (!controller.signal.aborted) setError(mensagemErro(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id, request, tentativa]);

  return (
    <main className="mx-auto w-full max-w-container-max px-margin-mobile py-12 md:px-margin-desktop">
      <Link
        to="/meu-perfil#agenda"
        className="mb-8 inline-flex min-h-11 items-center gap-2 font-label-md text-secondary hover:underline"
      >
        <Icon name="arrow_back_ios" />
        Voltar ao perfil
      </Link>

      {loading && <p role="status">Carregando agendamento…</p>}

      {!loading && error && (
        <div role="alert" className="rounded-xl bg-error-container p-6 text-on-error-container">
          <p>{error}</p>
          {error !== "Agendamento inválido." && (
            <button
              type="button"
              onClick={() => setTentativa((value) => value + 1)}
              className="mt-4 rounded-full bg-primary px-5 py-2.5 font-bold text-on-primary"
            >
              Tentar novamente
            </button>
          )}
        </div>
      )}

      {!loading && !error && item && (
        <article className="rounded-2xl border border-surface-variant bg-surface-container-lowest p-6 soft-shadow">
          <h1 className="mb-2 font-headline-lg text-2xl font-bold text-on-surface">
            {item.servico.nome}
          </h1>
          <p className="mb-6 text-on-surface-variant">
            {estadosAgenda[item.status]} • {dataHoraFormatada(item.dataHoraIni)}
          </p>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase text-on-surface-variant">Pet</dt>
              <dd className="font-bold text-primary">{item.animal.nome}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-on-surface-variant">Profissional</dt>
              <dd>{item.funcionario.nome}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-on-surface-variant">Duração</dt>
              <dd>{item.duracaoContratadaMin} min</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-on-surface-variant">Valor</dt>
              <dd>{moeda(item.precoContratado)}</dd>
            </div>
            {item.situacaoBeneficio && (
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase text-on-surface-variant">Fidelidade</dt>
                <dd className="font-bold text-primary">{textoBeneficio(item.situacaoBeneficio)}</dd>
              </div>
            )}
            {item.observacoes && (
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase text-on-surface-variant">Observações</dt>
                <dd>{item.observacoes}</dd>
              </div>
            )}
          </dl>
          {item.podeReagendar && item.servico.categoria && (
            <Link
              to={`${item.servico.categoria === "CONSULTA" ? "/consultas" : "/servicos"}?reagendar=${item.id}`}
              className="mt-8 inline-flex rounded-full bg-primary px-5 py-2.5 font-bold text-on-primary"
            >
              Reagendar
            </Link>
          )}
        </article>
      )}
    </main>
  );
}
