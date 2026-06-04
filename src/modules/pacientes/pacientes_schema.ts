import { z } from 'zod';

// 🛡️ REGLAS DE TEXTO ANTI-SPAM
const nameRegex = /^(?!.*(.)\1{3,})[a-zA-ZáéíóúÁÉÍÓÚñÑ]+(?: [a-zA-ZáéíóúÁÉÍÓÚñÑ]+)*$/;

// Regex estricta para Fecha en formato DD/MM/AAAA o DD-MM-AAAA
const dateDMYRegex = /^(0[1-9]|[12][0-9]|3[01])[-/](0[1-9]|1[0-2])[-/]\d{4}$/;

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

export const createPacienteSchema = z.object({
  
  // 🪪 DOCUMENTO DEL PACIENTE (Cédula/TI/RC sin repetidos y mayor a 10 millones para adultos)
  num_doc_p: z.string()
    .min(5, "El documento debe tener al menos 5 dígitos")
    .max(12, "El documento no puede superar los 12 dígitos")
    .superRefine((val, ctx) => {
      if (/^(.)\1+$/.test(val)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Número de documento inválido (caracteres repetidos)." });
        return;
      }
      const numAsInt = parseInt(val, 10);
      if (isNaN(numAsInt)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "El documento debe contener solo números." });
        return;
      }
      // Nota: A diferencia del médico, un paciente sí podría ser un niño con Registro Civil menor a 10M, 
      // pero bloqueamos números ridículamente bajos (menores a 100.000) que son spam claro.
      if (numAsInt < 100000) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Número de documento inválido o demasiado antiguo." });
      }
    }),

  // 👤 NOMBRES Y APELLIDOS
  nom_p: z.string()
    .min(2, "El nombre es muy corto")
    .max(20, "El nombre no puede superar los 20 caracteres")
    .regex(nameRegex, "Nombre inválido o caracteres repetidos tipo 'jjjj'"),
    
  ape_p: z.string()
    .min(2, "El apellido es muy corto")
    .max(35, "El apellido no puede superar los 35 caracteres")
    .regex(nameRegex, "Apellido inválido o caracteres repetidos tipo 'jjjj'"),

  // 📅 FECHA DE NACIMIENTO (Máximo 90 años de edad)
  fecha_nac_p: z.string()
    .regex(dateDMYRegex, "El formato debe ser DD/MM/AAAA o DD-MM-AAAA")
    .superRefine((val, ctx) => {
      if (!val) return;
      
      // Extraemos el año del string (venga con / o con -)
      const parts = val.split(/[-/]/);
      const anyoNacimiento = parseInt(parts[2], 10);
      
      const anyoActual = 2026;
      const limiteEdad = 90;

      if (anyoActual - anyoNacimiento > limiteEdad) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Fecha inválida. El paciente no puede tener más de ${limiteEdad} años.`,
        });
      }
      
      // Validación extra por si ponen un año del futuro
      if (anyoNacimiento > anyoActual) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "La fecha de nacimiento no puede ser en el futuro." });
      }
    })
    .optional(),

  // 🇨🇴 TELÉFONO CELULAR COLOMBIANO
  telefono_p: z.string()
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

  // ✉️ CORREO ELECTRÓNICO
  correo_p: z.string()
    .trim()
    .email("El formato del correo electrónico no es válido")
    .max(50, "El correo no puede superar los 50 caracteres")
    .or(z.literal(''))
    .optional(),

  // 📍 DIRECCIÓN
  direc_p: z.string()
    .max(100, "La dirección no puede superar los 100 caracteres")
    .optional()
    .superRefine((val, ctx) => val ? validateExtensiveText(val, ctx) : undefined),

  ID_tipo_doc: z.number().int().positive().optional(),
  ID_genero:   z.number().int().positive().optional(),
  ID_eps:      z.number().int().positive().optional(),
  ID_ciudad:   z.number().int().positive().optional(),
});

export const updatePacienteSchema = createPacienteSchema.partial();
export type CreatePacienteDto = z.infer<typeof createPacienteSchema>;
export type UpdatePacienteDto = z.infer<typeof updatePacienteSchema>;