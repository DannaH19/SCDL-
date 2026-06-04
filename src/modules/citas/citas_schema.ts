import { z } from 'zod';

const validateExtensiveText = (val: string, ctx: z.RefinementCtx) => {
  if (!val) return;
  if (/(.)\1{4,}/.test(val)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'El texto contiene demasiados caracteres repetidos.' });
    return;
  }
  const words = val.split(/\s+/);
  if (words.some(word => word.length > 25)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'El texto contiene palabras sin sentido o demasiado largas.' });
  }
};

export const createCitaSchema = z.object({
  fecha_c:         z.string().min(1, 'La fecha es requerida'),
  hora_c:          z.string().min(1, 'La hora es requerida'),
  estado_c:        z.enum(['Agendada', 'Confirmada', 'Cancelada', 'Atendida', 'Inasistencia'] as const).optional(),
  Motivo_consulta: z.string().max(150).superRefine(validateExtensiveText).optional(),
  observaciones:   z.string().max(1000).superRefine(validateExtensiveText).optional(),
  ID_medico:       z.number().int().positive(),
  ID_paciente:     z.number().int().positive(),
  ID_horario:      z.number().int().positive(),
  ID_usuario:      z.number().int().positive().optional(),
});

export const updateCitaSchema = createCitaSchema.partial();
export type CreateCitaDto = z.infer<typeof createCitaSchema>;
export type UpdateCitaDto = z.infer<typeof updateCitaSchema>;
