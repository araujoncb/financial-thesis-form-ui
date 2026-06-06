# Pesquisa Financeiro no Piloto Automatico

Formulario publico da Tese B para pesquisa de mercado sobre BPO financeiro AI-first em empresas brasileiras de servicos B2B.

## O que este projeto faz

- Exibe um formulario publico, mobile-first e sem login.
- Coleta respostas da pesquisa e envia para rota server-side do Next.js.
- Persiste respostas no Supabase em tabela dedicada da Tese B.
- Segue o design-guide da Nocobi para identidade visual.

## Estrutura principal

- `src/app/page.tsx` - formulario e fluxo visual
- `src/app/api/submissions/route.ts` - envio server-side para Supabase
- `src/lib/submission.ts` - schema de validacao do payload
- `src/lib/supabase-admin.ts` - cliente Supabase com service role no servidor
- `supabase/schema.sql` - SQL para criar tabela da Tese B
- `SUPABASE_SETUP.md` - passo a passo para setup no Supabase

## Requisitos

- Node.js 20+
- Conta no Supabase (projeto existente)
- Conta no Vercel (projeto novo para financial-thesis)
- Conta no GitHub (repositorio novo para financial-thesis)

## Rodando localmente

1. Instale as dependencias:

```bash
npm install
```

2. Crie `.env.local` com base em `.env.example`.

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Abra http://localhost:3000.

## Variaveis de ambiente

Use apenas `.env.local` para segredos locais. Nunca envie esse arquivo ao GitHub.

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_TABLE_NAME=financial_research_submissions
```

## Supabase

1. Use o projeto Supabase existente.
2. Execute o SQL de `supabase/schema.sql` para criar tabela nova da Tese B.
3. Mantenha RLS habilitado.
4. Teste um envio real e valide no Table Editor.

Guia completo em `SUPABASE_SETUP.md`.

## Seguranca

- Nunca commite `.env.local`.
- Nunca coloque service role key ou dados pessoais no GitHub.
- O frontend nao escreve direto no Supabase.
- O insert acontece somente pela rota server-side.

## Deploy no Vercel

1. Crie repositorio novo no GitHub para `financial-thesis`.
2. Importe esse repositorio em projeto novo no Vercel.
3. Adicione variaveis de ambiente em preview e production.
4. Faça deploy da branch principal.
5. Teste uma submissao na URL publicada e confira no Supabase.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Observacao

Este projeto foi montado para validacao de tese de mercado. Trate os dados coletados com cuidado e conforme LGPD.
