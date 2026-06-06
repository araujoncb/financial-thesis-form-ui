import { z } from 'zod';

export const submissionSchema = z.object({
  form_version: z.string().min(1).default('v1'),
  submitted_at: z.string().datetime(),
  nome: z.string().min(1).max(200),
  email: z.string().email().max(320),
  empresa: z.string().min(1).max(200),
  cargo: z.string().min(1).max(100),
  setor: z.string().min(1).max(100),
  faixa_faturamento: z.string().min(1).max(100),
  q1: z.string().min(1).max(8000),
  q2: z.string().min(1).max(8000),
  q3: z.string().min(1).max(8000),
  q4: z.string().min(1).max(8000),
  q5: z.string().min(1).max(1000),
  q6: z.string().min(1).max(8000),
  q7: z.string().min(1).max(8000),
  q8: z.string().min(1).max(8000),
  q9: z.string().min(1).max(8000),
  q10: z.string().min(1).max(1000),
  q11: z.string().max(8000).default(''),
  q12: z.string().max(2000).default(''),
  lgpd_contato: z.literal(true),
  lgpd_dados: z.literal(true),
  honeypot: z.string().max(100).default(''),
});

export type SubmissionInput = z.infer<typeof submissionSchema>;
