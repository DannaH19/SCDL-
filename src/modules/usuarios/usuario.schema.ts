import { z } from 'zod';

// 🛡️ REGLAS DE TEXTO ANTI-SPAM
const nameRegex = /^(?!.*(.)\1{3,})[a-zA-ZáéíóúÁÉÍÓÚñÑ]+(?: [a-zA-ZáéíóúÁÉÍÓÚñÑ]+)*$/;

export const createUsuarioSchema = z.object({
  // 👤 USERNAME (letras, números y guiones bajos, sin letras infinitas repetidas)
  username: z.string()
    .min(3, "El usuario debe tener al menos 3 caracteres")
    .max(50, "El usuario no puede superar los 50 caracteres")
    .regex(/^(?!.*(.)\1{3,})[a-zA-Z0-9_]+$/, "Usuario inválido o caracteres repetidos tipo 'jjjj'"),
  
  // 🔑 CONTRASEÑA
  contraseña: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  
  // 👤 NOMBRE COMPLETO
  Nom_comp: z.string()
    .max(80, "El nombre no puede superar los 80 caracteres")
    .regex(nameRegex, "Por favor, ingresa un nombre válido (sin caracteres repetidos)")
    .optional(),
  
  // ✉️ CORREO ELECTRÓNICO
  correo_u: z.string()
    .trim()
    .email("El formato del correo electrónico no es válido")
    .or(z.literal(''))
    .optional(),
  
  // 🇨🇴 TELÉFONO CELULAR COLOMBIANO (10 dígitos exactos, empieza con 3, sin prefijos)
  telefono_u: z.string()
    .optional()
    .transform((val) => val?.trim() || '')
    .superRefine((val, ctx) => {
      if (val === '') return; // Pasa si viene vacío
      if (val.length !== 10) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Debe tener exactamente 10 dígitos (escribiste ${val.length}). Sin prefijos.` });
        return;
      }
      if (!/^3[0-9]{9}$/.test(val)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Debe ser un celular colombiano válido (empezar con 3)." });
      }
    }),
    
  ID_rol: z.number().int().positive("El ID de rol debe ser un número positivo"),
});

// Mantiene tu lógica original: hace todo opcional y remueve la contraseña para actualizaciones
export const updateUsuarioSchema = createUsuarioSchema.partial().omit({ contraseña: true });

export type CreateUsuarioDto = z.infer<typeof createUsuarioSchema>;
export type UpdateUsuarioDto = z.infer<typeof updateUsuarioSchema>;