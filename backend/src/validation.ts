import { z } from 'zod';

const loc = z.object({ en: z.string().trim().min(1).max(200), hi: z.string().trim().min(1).max(200) });
export const credentialsSchema = z.object({ email: z.string().email().max(200), password: z.string().min(10).max(200) });
export const setupSchema = credentialsSchema.extend({ setupToken: z.string().min(1) });
export const categorySchema = z.object({ slug: z.string().regex(/^[a-z0-9-]{2,40}$/), title: loc, icon: z.string().max(8).optional(), published: z.boolean().optional() });
export const contentSchema = z.object({
  category: z.string().regex(/^[a-f0-9]{24}$/),
  kind: z.enum(['item', 'rhyme', 'story']).optional(),
  title: loc,
  body: z.object({ en: z.string().max(5000), hi: z.string().max(5000) }).optional(),
  art: z.string().max(16).optional(),
  imageUrl: z.string().max(300).regex(/^(\/uploads\/[\w.-]+)?$/).optional(),
  audioUrl: z.string().max(300).regex(/^(\/uploads\/[\w.-]+)?$/).optional(),
  minAge: z.number().int().min(0).max(3).optional(),
  license: z.string().max(300).optional(),
  published: z.boolean().optional(),
});
export const objectIdSchema = z.string().regex(/^[a-f0-9]{24}$/);
