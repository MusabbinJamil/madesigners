import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

export const campaignSchema = z.object({
  name: z.string().min(1).max(255),
  client: z.string().min(1).max(255),
  status: z.enum(['active', 'paused', 'completed', 'draft']),
  budget: z.number().positive(),
  spend: z.number().min(0).optional(),
  impressions: z.number().int().min(0).optional(),
  clicks: z.number().int().min(0).optional(),
  conversions: z.number().int().min(0).optional(),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
});

export const campaignUpdateSchema = campaignSchema.partial();

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(6),
});

export const apiKeySchema = z.object({
  apiKey: z.string().min(10),
});

export function validateBody(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: result.error.flatten().fieldErrors,
      });
      return;
    }
    req.body = result.data;
    next();
  };
}
