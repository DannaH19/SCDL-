import { z } from 'zod';

const dateDMYRegex = /^(0[1-9]|[12][0-9]|3[01])[-/](0[1-9]|1[0-2])[-/]\d{4}$/;
const time24hRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;

const baseHorarioSchema = z.object({
  dia_semana: z.enum(['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const),
  hora_inicio: z.string().regex(time24hRegex, "La hora de inicio debe estar en formato 24h válido"),
  hora_fin:    z.string().regex(time24hRegex, "La hora de fin debe estar en formato 24h válido"),
  fecha_i_vigen: z.string().regex(dateDMYRegex, "Formato DD/MM/AAAA o DD-MM-AAAA").or(z.literal('')).optional(),
  fecha_f_vigen: z.string().regex(dateDMYRegex, "Formato DD/MM/AAAA o DD-MM-AAAA").or(z.literal('')).optional(),
  ID_medico:      z.number().int().positive("El ID del médico debe ser positivo"),
  ID_consultorio: z.number().int().positive("El ID del consultorio debe ser positivo"),
});

export const createHorarioSchema = baseHorarioSchema.refine((data) => {
  if (!data.hora_inicio || !data.hora_fin) return true;
  const [hIni, mIni] = data.hora_inicio.split(':').map(Number);
  const [hFin, mFin] = data.hora_fin.split(':').map(Number);
  return (hFin * 60 + mFin) > (hIni * 60 + mIni);
}, {
  message: "La hora de fin debe ser posterior a la hora de inicio",
  path: ["hora_fin"]
});

export const updateHorarioSchema = baseHorarioSchema.partial();
export type CreateHorarioDto = z.infer<typeof createHorarioSchema>;
export type UpdateHorarioDto = z.infer<typeof updateHorarioSchema>;