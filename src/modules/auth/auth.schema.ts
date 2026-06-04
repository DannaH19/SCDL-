import { z } from 'zod';

const nameRegex = /^(?!.*(.)\1{3,})[a-zA-ZáéíóúÁÉÍÓÚñÑ]+(?: [a-zA-ZáéíóúÁÉÍÓÚñÑ]+)*$/;

export const loginSchema = z.object({
  username: z.string()
    .min(3, "El usuario debe tener al menos 3 caracteres")
    .max(50, "El usuario no puede superar los 50 caracteres")
    .regex(/^[a-zA-Z0-9_]+$/, "El usuario solo puede contener letras, números y guiones bajos"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export const registerSchema = z.object({
  username: loginSchema.shape.username,
  password: loginSchema.shape.password,
  
  Nom_comp: z.string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(80, "El nombre no puede superar los 80 caracteres")
    .regex(nameRegex, "Por favor, ingresa un nombre válido (sin caracteres repetidos tipo 'jjjj')"),
  
  correo_u: z.string()
    .trim()
    .email("El formato del correo no es válido")
    .or(z.literal(''))
    .optional(),
  
  // 🇨🇴 VALIDACIÓN INMUTABLE DE 10 CARACTERES PARA COLOMBIA
  telefono_u: z.string()
    .optional()
    .transform((val) => val?.trim() || '') // Solo quitamos espacios locos al inicio/final
    .superRefine((val, ctx) => {
      if (val === '') return; // Si no envió nada, pasa (es opcional)

      // 1. Validar longitud exacta de 10 caracteres (Evita errores en tu DB)
      if (val.length !== 10) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Debe tener exactamente 10 dígitos (escribiste ${val.length}). No incluyas +57 ni prefijos.`,
        });
        return;
      }

      // 2. Validar que empiece por 3 y sean SOLO números enteros
      if (!/^3[0-9]{9}$/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Número inválido. Debe comenzar con 3 y contener solo números (ej: 3123456789).",
        });
      }
    }),
    
  ID_rol: z.number().int().min(1).max(4).default(3),
  estado_u: z.boolean().default(true),
});

export type LoginDto    = z.infer<typeof loginSchema>;
export type RegisterDto = z.infer<typeof registerSchema>;