import { z } from 'zod';

// 24 hex-tecken. Allt annat skulle ge ett CastError i Mongoose, alltså ett 500-fel.
export const objectId = z.string().regex(/^[0-9a-f]{24}$/, 'Ogiltigt id');

// Samma schema för POST och PUT, eftersom PUT ersätter hela spelet.
export const gameSchema = z.object({
  namn: z
    .string({ error: 'är obligatoriskt och måste vara en text' })
    .trim()
    .min(1, 'får inte vara tomt'),
  plattform: z
    .string({ error: 'är obligatoriskt och måste vara en text' })
    .trim()
    .min(1, 'får inte vara tomt'),
  speltid_timmar: z
    .number({ error: 'är obligatoriskt och måste vara ett heltal' })
    .int('måste vara ett heltal')
    .min(0, 'får inte vara negativt'),
  betyg: z
    .number({ error: 'är obligatoriskt och måste vara ett heltal' })
    .int('måste vara ett heltal')
    .min(1, 'måste vara mellan 1 och 10')
    .max(10, 'måste vara mellan 1 och 10'),
  fardigspelat: z.boolean({ error: 'är obligatoriskt och måste vara true eller false' }),
  multiplayer: z.boolean({ error: 'är obligatoriskt och måste vara true eller false' }),
});

export type GameDto = z.infer<typeof gameSchema>;