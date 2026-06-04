import { z } from 'zod';

const nameRegex = /^(?!.*(.)\1{3,})[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9._\s-]+$/;

const validateExtensiveText = (val: string, ctx: z.RefinementCtx) => {
  if (!val) return;
  if (/(.)\1{4,}/.test(val)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El texto contiene demasiados caracteres repetidos." });
    return;
  }
  const words = val.split(/\s+/);
  if (words.some(word => word.length > 25)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El texto contiene palabras sin sentido o demasiado largas." });
  }
};

export const createEpsSchema = z.object({
  Nom_eps: z.string()
    .min(2, "El nombre de la EPS es muy corto")
    .max(50, "El nombre de la EPS no puede superar los 50 caracteres")
    .regex(nameRegex, "Nombre inválido o caracteres repetidos tipo 'jjjj'"),

  NIT: z.string().max(20, "El NIT no puede superar los 20 caracteres").optional(),

  tip_regimen: z.enum(['Contributivo', 'Subsidiado', 'Especial'] as const),

  telefono_e: z.string()
    .optional()
    .transform((val) => val?.trim() || '')
    .superRefine((val, ctx) => {
      if (val === '') return;
      if (val.length !== 10) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Debe tener exactamente 10 dígitos (escribiste ${val.length}). Sin prefijos.` });
        return;
      }
      if (!/^3[0-9]{9}$/.test(val)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Debe ser un celular colombiano válido (empezar con 3)." });
      }
    }),

  correo_e: z.string()
    .trim()
    .email("El formato del correo electrónico no es válido")
    .or(z.literal(''))
    .optional(),

  direccion_e: z.string()
    .max(100, "La dirección no puede superar los 100 caracteres")
    .optional()
    .superRefine((val, ctx) => val ? validateExtensiveText(val, ctx) : undefined),

  ID_ciudad: z.number().int().positive("El ID de la ciudad debe ser un número positivo").optional(),
});

export const updateEpsSchema = createEpsSchema.partial();
export type CreateEpsDto = z.infer<typeof createEpsSchema>;
export type UpdateEpsDto = z.infer<typeof updateEpsSchema>;