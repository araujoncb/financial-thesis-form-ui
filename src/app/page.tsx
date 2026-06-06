'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';

interface FormData {
  nome: string;
  email: string;
  empresa: string;
  cargo: string;
  setor: string;
  faixa_faturamento: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  q7: string;
  q8: string;
  q9: string;
  q10: string;
  q11: string;
  q12: string;
  lgpd_contato: boolean;
  lgpd_dados: boolean;
}

const INITIAL: FormData = {
  nome: '',
  email: '',
  empresa: '',
  cargo: '',
  setor: '',
  faixa_faturamento: '',
  q1: '',
  q2: '',
  q3: '',
  q4: '',
  q5: '',
  q6: '',
  q7: '',
  q8: '',
  q9: '',
  q10: '',
  q11: '',
  q12: '',
  lgpd_contato: false,
  lgpd_dados: false,
};

const CARGOS = [
  'CEO / Socio(a)',
  'Diretor(a) Financeiro(a)',
  'Gerente Financeiro(a)',
  'Coordenador(a) Financeiro(a)',
  'Controller',
  'Outro',
];

const SETORES = [
  'Consultoria',
  'Agencia de Marketing',
  'Engenharia / Arquitetura',
  'Facilities / Seguranca Patrimonial',
  'RH / Staffing',
  'Escritorio Juridico',
  'Outro',
];

const FATURAMENTO = [
  'R$ 1M - 5M',
  'R$ 5M - 10M',
  'R$ 10M - 20M',
  'R$ 20M - 50M',
  'Acima de R$ 50M',
];

const STEPS = ['Identificacao', 'Contexto', 'Operacao', 'Frustracao', 'Hipotese', 'Consentimento'];
const TOTAL = STEPS.length;

const C = {
  navy: '#091D2E',
  gold: '#E7B630',
  blue: '#33A0FF',
  cream: '#FAE7C8',
  blueGray: '#BBCAD8',
  textSec: '#466683',
  white: '#F8F9FA',
};

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="mb-2 block text-sm font-semibold" style={{ color: C.navy }}>
      {children}
      {required && <span className="ml-1" style={{ color: C.gold }}>*</span>}
    </label>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  const [touched, setTouched] = useState(false);
  const invalid = required && touched && !value.trim();
  return (
    <div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        className="w-full rounded-xl border-2 px-4 py-3 text-sm outline-none"
        style={{
          borderColor: invalid ? '#e53e3e' : value ? C.gold : C.blueGray,
          background: C.white,
          color: C.navy,
        }}
      />
      {invalid && <p className="mt-1 text-xs text-red-500">Campo obrigatorio</p>}
    </div>
  );
}

function Textarea({
  value,
  onChange,
  placeholder,
  required,
  rows = 4,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}) {
  const [touched, setTouched] = useState(false);
  const invalid = required && touched && !value.trim();
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none rounded-xl border-2 px-4 py-3 text-sm outline-none"
        style={{
          borderColor: invalid ? '#e53e3e' : value ? C.gold : C.blueGray,
          background: C.white,
          color: C.navy,
        }}
      />
      {invalid && <p className="mt-1 text-xs text-red-500">Campo obrigatorio</p>}
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
  placeholder,
  required,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
  required?: boolean;
}) {
  const [touched, setTouched] = useState(false);
  const invalid = required && touched && !value;
  return (
    <div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        className="w-full cursor-pointer appearance-none rounded-xl border-2 px-4 py-3 text-sm outline-none"
        style={{
          borderColor: invalid ? '#e53e3e' : value ? C.gold : C.blueGray,
          background: C.white,
          color: value ? C.navy : '#94a3b8',
        }}
      >
        <option value="">{placeholder ?? 'Selecione...'}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {invalid && <p className="mt-1 text-xs text-red-500">Campo obrigatorio</p>}
    </div>
  );
}

function ProgressBar({ step }: { step: number }) {
  const pct = (step / TOTAL) * 100;
  return (
    <div className="mb-8">
      <div className="mb-2 flex justify-between">
        {STEPS.map((s, i) => (
          <span key={s} className="hidden text-xs font-semibold sm:block" style={{ color: i <= step ? C.navy : C.textSec }}>
            {s}
          </span>
        ))}
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: C.blueGray }}>
        <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${C.navy}, ${C.gold})` }} />
      </div>
      <p className="mt-2 text-right text-xs" style={{ color: C.textSec }}>
        Etapa {step + 1} de {TOTAL}
      </p>
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h2 className="mb-1 text-2xl font-bold" style={{ color: C.navy }}>
        {title}
      </h2>
      <p className="text-sm" style={{ color: C.textSec }}>
        {subtitle}
      </p>
      <div className="mt-3 h-1 w-14 rounded-full" style={{ background: C.gold }} />
    </div>
  );
}

function NavButtons({
  step,
  onBack,
  onNext,
  isLast,
  loading,
}: {
  step: number;
  onBack: () => void;
  onNext: () => void;
  isLast?: boolean;
  loading?: boolean;
}) {
  return (
    <div className="mt-8 flex gap-3">
      {step > 0 && (
        <button
          type="button"
          onClick={onBack}
          className="flex-1 rounded-xl border-2 px-6 py-3 text-sm font-semibold sm:flex-none"
          style={{ borderColor: C.navy, color: C.navy }}
        >
          Voltar
        </button>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={loading}
        className="flex-1 rounded-xl px-6 py-3 text-sm font-bold"
        style={{ background: loading ? '#ccc' : C.gold, color: C.navy }}
      >
        {loading ? 'Enviando...' : isLast ? 'Enviar pesquisa' : 'Continuar'}
      </button>
    </div>
  );
}

function Step0({ d, u }: { d: FormData; u: (k: keyof FormData, v: string) => void }) {
  return (
    <>
      <SectionTitle title="Sobre voce" subtitle="Contexto basico para qualificar o perfil da empresa entrevistada." />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label required>Nome completo</Label>
          <Input value={d.nome} onChange={(v) => u('nome', v)} required placeholder="Ex: Ana Souza" />
        </div>
        <div>
          <Label required>E-mail corporativo</Label>
          <Input value={d.email} onChange={(v) => u('email', v)} required type="email" placeholder="ana@empresa.com.br" />
        </div>
        <div>
          <Label required>Empresa</Label>
          <Input value={d.empresa} onChange={(v) => u('empresa', v)} required placeholder="Nome da empresa" />
        </div>
        <div>
          <Label required>Cargo</Label>
          <Select value={d.cargo} onChange={(v) => u('cargo', v)} options={CARGOS} required placeholder="Selecione seu cargo" />
        </div>
        <div>
          <Label required>Setor de servico B2B</Label>
          <Select value={d.setor} onChange={(v) => u('setor', v)} options={SETORES} required placeholder="Selecione o setor" />
        </div>
        <div className="sm:col-span-2">
          <Label required>Faixa de faturamento anual</Label>
          <Select value={d.faixa_faturamento} onChange={(v) => u('faixa_faturamento', v)} options={FATURAMENTO} required placeholder="Selecione a faixa" />
        </div>
      </div>
    </>
  );
}

function Step1({ d, u }: { d: FormData; u: (k: keyof FormData, v: string) => void }) {
  return (
    <>
      <SectionTitle title="Contexto financeiro" subtitle="Como a operacao esta estruturada hoje." />
      <div className="flex flex-col gap-6">
        <div>
          <Label required>1. Me conta um pouco sobre a empresa: faturamento, quantidade de clientes e tipo de servico.</Label>
          <Textarea value={d.q1} onChange={(v) => u('q1', v)} required placeholder="Descreva o contexto geral..." />
        </div>
        <div>
          <Label required>2. Como e a estrutura do financeiro hoje? Quantas pessoas e quem faz o que?</Label>
          <Textarea value={d.q2} onChange={(v) => u('q2', v)} required placeholder="CLT, PJ, terceirizado, responsabilidades..." />
        </div>
        <div>
          <Label required>3. Quais sistemas voces usam hoje (ERP, planilha, bancos) e como funciona a rotina?</Label>
          <Textarea value={d.q3} onChange={(v) => u('q3', v)} required placeholder="Ferramentas e processo atual..." />
        </div>
      </div>
    </>
  );
}

function Step2({ d, u }: { d: FormData; u: (k: keyof FormData, v: string) => void }) {
  return (
    <>
      <SectionTitle title="Dia a dia da operacao" subtitle="Mapeando gargalos do fechamento e risco operacional." />
      <div className="flex flex-col gap-6">
        <div>
          <Label required>4. Como funciona o fechamento do mes, da emissao de nota ate o envio ao contador?</Label>
          <Textarea value={d.q4} onChange={(v) => u('q4', v)} required placeholder="Descreva o fluxo de ponta a ponta..." />
        </div>
        <div>
          <Label required>5. Quanto tempo leva esse fechamento? Ate que dia do mes seguinte voces fecham?</Label>
          <Input value={d.q5} onChange={(v) => u('q5', v)} required placeholder="Ex: dia 12, dia 20, sem previsibilidade..." />
        </div>
        <div>
          <Label required>6. O que mais atrasa esse processo? Onde costuma travar?</Label>
          <Textarea value={d.q6} onChange={(v) => u('q6', v)} required placeholder="Pontos de gargalo..." />
        </div>
        <div>
          <Label required>7. Como voces lidam com retencoes (IRRF, PIS, COFINS, ISS)? Quem controla erros de retencao?</Label>
          <Textarea value={d.q7} onChange={(v) => u('q7', v)} required placeholder="Processo de controle e validacao..." />
        </div>
      </div>
    </>
  );
}

function Step3({ d, u }: { d: FormData; u: (k: keyof FormData, v: string) => void }) {
  return (
    <>
      <SectionTitle title="Frustracao e custo" subtitle="Entendendo impacto real em risco, caixa e produtividade." />
      <div className="flex flex-col gap-6">
        <div>
          <Label required>8. O que te tira o sono sobre o financeiro hoje?</Label>
          <Textarea value={d.q8} onChange={(v) => u('q8', v)} required placeholder="Principal dor atual..." />
        </div>
        <div>
          <Label required>9. Ja cogitou terceirizar o financeiro operacional? O que impediu?</Label>
          <Textarea value={d.q9} onChange={(v) => u('q9', v)} required placeholder="Motivos para nao avancar..." />
        </div>
        <div>
          <Label required>10. Quanto voces pagam hoje para manter o financeiro rodando (equipe + sistemas + contador)?</Label>
          <Input value={d.q10} onChange={(v) => u('q10', v)} required placeholder="Ex: R$ 18 mil/mes" />
        </div>
      </div>
    </>
  );
}

function Step4({ d, u }: { d: FormData; u: (k: keyof FormData, v: string) => void }) {
  return (
    <>
      <SectionTitle title="Proposta hipotetica" subtitle="Estas perguntas sao opcionais e ajudam na calibragem de precificacao." />
      <div className="flex flex-col gap-6">
        <div>
          <Label>11. Se entregassemos conciliacao diaria + DRE mensal + fluxo de caixa semanal por R$ 3-5K/mes, isso substituiria o que?</Label>
          <Textarea value={d.q11} onChange={(v) => u('q11', v)} placeholder="Impacto esperado em equipe e operacao..." />
        </div>
        <div>
          <Label>12. Quanto voce imagina que algo assim deveria custar por mes?</Label>
          <Input value={d.q12} onChange={(v) => u('q12', v)} placeholder="Ex: R$ 4.000/mes" />
        </div>
      </div>
    </>
  );
}

function Step5({ d, u }: { d: FormData; u: (k: keyof FormData, v: boolean) => void }) {
  return (
    <>
      <SectionTitle title="Consentimento" subtitle="Ultimo passo para concluir o envio da pesquisa." />
      <div className="rounded-2xl border p-5" style={{ background: `${C.cream}88`, borderColor: C.blueGray }}>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider" style={{ color: C.navy }}>
          LGPD
        </p>
        <div className="flex flex-col gap-3">
          <label className="flex cursor-pointer items-start gap-3">
            <button
              type="button"
              onClick={() => u('lgpd_contato', !d.lgpd_contato)}
              className="mt-0.5 h-5 w-5 rounded border-2"
              style={{ borderColor: d.lgpd_contato ? C.gold : C.blueGray, background: d.lgpd_contato ? C.gold : 'transparent' }}
            />
            <span className="text-xs" style={{ color: C.textSec }}>
              Concordo em receber contato sobre esta pesquisa e temas relacionados.
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3">
            <button
              type="button"
              onClick={() => u('lgpd_dados', !d.lgpd_dados)}
              className="mt-0.5 h-5 w-5 rounded border-2"
              style={{ borderColor: d.lgpd_dados ? C.gold : C.blueGray, background: d.lgpd_dados ? C.gold : 'transparent' }}
            />
            <span className="text-xs" style={{ color: C.textSec }}>
              Autorizo uso dos dados para pesquisa de mercado e compreendo o tratamento conforme LGPD.
            </span>
          </label>
        </div>
      </div>
    </>
  );
}

export default function Home() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formCardRef = useRef<HTMLDivElement>(null);

  const update = useCallback((key: keyof FormData, value: unknown) => {
    setData((prev) => ({ ...prev, [key]: value }));
  }, []);

  const validate = () => {
    if (step === 0) return !!(data.nome && data.email && data.empresa && data.cargo && data.setor && data.faixa_faturamento);
    if (step === 1) return !!(data.q1 && data.q2 && data.q3);
    if (step === 2) return !!(data.q4 && data.q5 && data.q6 && data.q7);
    if (step === 3) return !!(data.q8 && data.q9 && data.q10);
    if (step === 4) return true;
    if (step === 5) return !!(data.lgpd_contato && data.lgpd_dados);
    return true;
  };

  const handleNext = async () => {
    if (!validate()) {
      alert('Por favor, preencha todos os campos obrigatorios desta etapa.');
      return;
    }

    if (step < TOTAL - 1) {
      setStep((s) => s + 1);
      setTimeout(() => {
        formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_version: 'v1',
          submitted_at: new Date().toISOString(),
          nome: data.nome,
          email: data.email,
          empresa: data.empresa,
          cargo: data.cargo,
          setor: data.setor,
          faixa_faturamento: data.faixa_faturamento,
          q1: data.q1,
          q2: data.q2,
          q3: data.q3,
          q4: data.q4,
          q5: data.q5,
          q6: data.q6,
          q7: data.q7,
          q8: data.q8,
          q9: data.q9,
          q10: data.q10,
          q11: data.q11,
          q12: data.q12,
          lgpd_contato: data.lgpd_contato,
          lgpd_dados: data.lgpd_dados,
          honeypot: '',
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.error ?? 'Falha ao enviar a pesquisa.');
      }

      setSubmitted(true);
      setTimeout(() => {
        formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Falha ao enviar a pesquisa.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4" style={{ background: C.navy }}>
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: C.gold }}>
            <svg className="h-10 w-10" fill="none" stroke={C.navy} strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mb-3 text-3xl font-bold text-white">Obrigado, {data.nome.split(' ')[0]}!</h1>
          <p className="mb-2 text-base" style={{ color: C.blueGray }}>
            Suas respostas foram recebidas com sucesso.
          </p>
          <p className="text-sm" style={{ color: C.blueGray }}>
            Entraremos em contato em breve pelo e-mail <strong style={{ color: C.gold }}>{data.email}</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#F0F4F8' }}>
      <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4" style={{ background: C.navy }}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded" style={{ background: C.gold }}>
            <svg className="h-4 w-4" fill="none" stroke={C.navy} strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <Link href="https://nocobi.com/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold tracking-wide text-white">
            nocobi
          </Link>
        </div>
        <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: `${C.gold}22`, color: C.gold }}>
          Pesquisa 2026
        </span>
      </header>

      <section className="relative overflow-hidden px-6 py-12 text-center sm:py-16" style={{ background: C.navy }}>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #33A0FF 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="relative z-10 mx-auto max-w-2xl">
          <span className="mb-5 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest" style={{ background: `${C.gold}22`, color: C.gold }}>
            Pesquisa de Mercado - Tese B
          </span>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Financeiro no Piloto Automatico
            <br />
            <span style={{ color: C.gold }}>BPO Financeiro AI-First para Servicos B2B</span>
          </h1>
          <p className="text-base leading-relaxed sm:text-lg" style={{ color: C.blueGray }}>
            Pesquisa confidencial sobre operacao financeira, fechamento e terceirizacao.
            Tempo estimado: <strong className="text-white">10 a 15 minutos</strong>.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {['12 perguntas', 'Sem login', 'Resultado anonimo'].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: C.blueGray }}>
                <span style={{ color: C.gold }}>#</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 py-10">
        <div ref={formCardRef} className="rounded-3xl p-6 shadow-xl sm:p-10" style={{ background: C.white, boxShadow: `0 20px 60px ${C.navy}20` }}>
          <ProgressBar step={step} />

          <form onSubmit={(e) => e.preventDefault()}>
            {step === 0 && <Step0 d={data} u={(k, v) => update(k, v)} />}
            {step === 1 && <Step1 d={data} u={(k, v) => update(k, v)} />}
            {step === 2 && <Step2 d={data} u={(k, v) => update(k, v)} />}
            {step === 3 && <Step3 d={data} u={(k, v) => update(k, v)} />}
            {step === 4 && <Step4 d={data} u={(k, v) => update(k, v)} />}
            {step === 5 && <Step5 d={data} u={(k, v) => update(k, v)} />}

            <NavButtons
              step={step}
              onBack={() => {
                setStep((s) => s - 1);
                setTimeout(() => {
                  formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 0);
              }}
              onNext={handleNext}
              isLast={step === TOTAL - 1}
              loading={loading}
            />
          </form>
        </div>

        <p className="mt-6 text-center text-xs" style={{ color: C.textSec }}>
          Pesquisa realizada pela{' '}
          <Link href="https://nocobi.com/" target="_blank" rel="noopener noreferrer" className="font-semibold" style={{ color: C.navy }}>
            nocobi
          </Link>{' '}
          para validacao de mercado da Tese B.
        </p>
      </section>
    </div>
  );
}
