import { z } from 'zod';

// 24 hex-tecken för _id regex för kontroll innan databasfråga
export const objectId = z.string().regex(/^[0-9a-f]{24}$/, 'Ogiltigt id');

// Samma schema för POST och PUT, eftersom PUT ersätter hela spelet.
//Felmeddelanden som skrivs ut vid misslyckat validering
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
    .number({ error: 'måste vara ett heltal' })
    .int('måste vara ett heltal')
    .min(1, 'måste vara mellan 1 och 10')
    .max(10, 'måste vara mellan 1 och 10')
    .optional(),
  fardigspelat: z.boolean({ error: 'är obligatoriskt och måste vara true eller false' }), //boolean får ej vara textsträng
  multiplayer: z.boolean({ error: 'är obligatoriskt och måste vara true eller false' }), //boolean får ej vara textsträng
});

//Schema för Patch, alla fält valfria annars samma regler. minst ett fält måste skickas med, tom body ger 400
export const patchGameSchema = gameSchema
  .partial()
  .refine((dto) => Object.keys(dto).length > 0, 'Inget att uppdatera: skicka minst ett fält');

  //exportera zod scheman
export type GameDto = z.infer<typeof gameSchema>;
export type PatchGameDto = z.infer<typeof patchGameSchema>;