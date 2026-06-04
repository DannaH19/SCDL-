import { z } from 'zod';

// 🛡️ REGLAS DE TEXTO ANTI-SPAM (Nombres, Apellidos, Direcciones)
const nameRegex = /^(?!.*(.)\1{3,})[a-zA-ZáéíóúÁÉÍÓÚñÑ]+(?: [a-zA-ZáéíóúÁÉÍÓÚñÑ]+)*$/;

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

export const createMedicoSchema = z.object({
  
  // 🪪 VALIDACIÓN ESTRICTA DE DOCUMENTO (Cédula Colombiana válida y sin spam)
  num_doc_m: z.string()
    .min(5, "El documento debe tener al menos 5 dígitos")
    .max(12, "El documento no puede superar los 12 dígitos")
    .superRefine((val, ctx) => {
      // 1. Evitar números repetidos (ej: 11111111, 2222222)
      if (/^(.)\1+$/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Número de documento inválido (caracteres idénticos repetidos).",
        });
        return;
      }

      // 2. Controlar formato/edad (Filtrar menores de 10 millones para evitar > 90 años o spam)
      const numAsInt = parseInt(val, 10);
      if (isNaN(numAsInt)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El documento debe contener solo números." });
        return;
      }

      // En Colombia, los médicos activos tendrán cédulas de 8 dígitos (ej: > 10.000.000) o de 10 dígitos (ej: > 1.000.000.000)
      if (numAsInt < 10000000) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "El número de documento no corresponde a un médico en edad laboral activa.",
        });
      }
    }),

  // 👤 NOMBRES Y APELLIDOS (Protegidos contra 'jjjj')
  nom_m: z.string()
    .min(2, "El nombre es muy corto")
    .max(20, "El nombre no puede superar los 20 caracteres")
    .regex(nameRegex, "Nombre inválido o caracteres repetidos tipo 'jjjj'"),
    
  ape_m: z.string()
    .min(2, "El apellido es muy corto")
    .max(35, "El apellido no puede superar los 35 caracteres")
    .regex(nameRegex, "Apellido inválido o caracteres repetidos tipo 'jjjj'"),

  num_lic: z.string().max(20, "La licencia no puede superar los 20 caracteres").optional(),

  // 🇨🇴 TELÉFONO CELULAR COLOMBIANO
  telefono_m: z.string()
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

  // ✉️ CORREO ELECTRÓNICO LIMPIO
  correo_m: z.string()
    .trim()
    .email("El formato del correo electrónico no es válido")
    .max(50, "El correo no puede superar los 50 caracteres")
    .or(z.literal(''))
    .optional(),

  // 📍 DIRECCIÓN (Con filtro anti-teclazos)
  direc_m: z.string()
    .max(100, "La dirección no puede superar los 100 caracteres")
    .optional()
    .superRefine((val, ctx) => val ? validateExtensiveText(val, ctx) : undefined),

  ID_tipo_doc:     z.number().int().positive().optional(),
  ID_genero:       z.number().int().positive().optional(),
  ID_especialidad: z.number().int().positive().optional(),
  ID_ciudad:       z.number().int().positive().optional(),
});

export const updateMedicoSchema = createMedicoSchema.partial();
export type CreateMedicoDto = z.infer<typeof createMedicoSchema>;
export type UpdateMedicoDto = z.infer<typeof updateMedicoSchema>;