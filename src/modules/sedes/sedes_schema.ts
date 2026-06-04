import { z } from 'zod';

// 🛡️ REGLAS DE TEXTO ANTI-SPAM (Nombres y Direcciones)
// Permitimos letras, números, puntos y guiones para nombres de sedes (ej: "Sede Norte Cl. 100")
const nameRegex = /^(?!.*(.)\1{3,})[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9._\s-]+$/;

const validateExtensiveText = (val: string, ctx: z.RefinementCtx) => {
  if (!val) return;
  // Frena caracteres idénticos repetidos más de 4 veces (ej: jjjjj)
  if (/(.)\1{4,}/.test(val)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El texto contiene demasiados caracteres repetidos." });
    return;
  }
  // Frena cadenas infinitas de texto sin espacios (ej: akmdjansdn)
  const words = val.split(/\s+/);
  if (words.some(word => word.length > 25)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El texto contiene palabras sin sentido o demasiado largas." });
  }
};

export const createSedeSchema = z.object({
  
  // 🏢 NOMBRE DE LA SEDE
  Nom_sede: z.string()
    .min(2, "El nombre de la sede es muy corto")
    .max(60, "El nombre de la sede no puede superar los 60 caracteres")
    .regex(nameRegex, "Nombre inválido o caracteres repetidos tipo 'jjjj'"),

  // 📍 DIRECCIÓN DE LA SEDE
  Direc_s: z.string()
    .max(100, "La dirección no puede superar los 100 caracteres")
    .optional()
    .superRefine((val, ctx) => val ? validateExtensiveText(val, ctx) : undefined),

  // 🇨🇴 TELÉFONO CELULAR COLOMBIANO (10 dígitos exactos, empieza con 3, sin prefijos)
  Telefono_s: z.string()
    .optional()
    .transform((val) => val?.trim() || '')
    .superRefine((val, ctx) => {
      if (val === '') return; // Pasa si no se envía (es opcional)
      if (val.length !== 10) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Debe tener exactamente 10 dígitos (escribiste ${val.length}). Sin prefijos.` });
        return;
      }
      if (!/^3[0-9]{9}$/.test(val)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Debe ser un celular colombiano válido (empezar con 3)." });
      }
    }),

  // ✉️ CORREO ELECTRÓNICO DE LA SEDE
  Correo_s: z.string()
    .trim()
    .email("El formato del correo electrónico no es válido")
    .or(z.literal(''))
    .optional(),

  ID_ciudad: z.number().int().positive("El ID de la ciudad debe ser un número positivo").optional(),
});

export const updateSedeSchema = createSedeSchema.partial();
export type CreateSedeDto = z.infer<typeof createSedeSchema>;
export type UpdateSedeDto = z.infer<typeof updateSedeSchema>;