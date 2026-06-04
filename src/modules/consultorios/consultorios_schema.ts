import { z } from 'zod';

export const createConsultorioSchema = z.object({
  Num_con:  z.string().max(10, "El número de consultorio no puede superar los 10 caracteres").optional(),
  
  // 🏢 VALIDACIÓN DEL PISO (MÁXIMO 2 DÍGITOS)
  Piso:     z.number().int()
    .min(-9, "El piso no puede tener más de 2 dígitos (mínimo -9 para sótanos)")
    .max(99, "El piso no puede tener más de 2 dígitos (máximo 99)")
    .optional(),
    
  Bloque:   z.string().max(15, "El bloque no puede superar los 15 caracteres").optional(),
  ID_sede:  z.number().int().positive("El ID de sede debe ser un número positivo").optional(),
});

export const updateConsultorioSchema = createConsultorioSchema.partial();
export type CreateConsultorioDto = z.infer<typeof createConsultorioSchema>;
export type UpdateConsultorioDto = z.infer<typeof updateConsultorioSchema>;