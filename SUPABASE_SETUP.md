# Supabase setup - Financial Thesis

## 1. Use existing Supabase project

1. Acesse seu projeto Supabase existente.
2. Abra `SQL Editor`.
3. Cole e execute o conteudo de `supabase/schema.sql`.
4. Confirme que a nova tabela `public.financial_research_submissions` foi criada.

## 2. Configure environment variables

1. Va em `Project Settings > API`.
2. Copie:
   - `Project URL` para `SUPABASE_URL`
   - `service_role` key para `SUPABASE_SERVICE_ROLE_KEY`
3. Defina `SUPABASE_TABLE_NAME=financial_research_submissions`.

## 3. Local test

1. Crie `.env.local` com base em `.env.example`.
2. Rode `npm run dev`.
3. Envie uma resposta completa.
4. Verifique o novo registro em `Table Editor`.

## 4. Security note

O frontend publico nao acessa o Supabase diretamente com segredos.
A escrita acontece somente via rota server-side do Next.js usando service role key.
