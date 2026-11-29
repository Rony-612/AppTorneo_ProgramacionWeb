/** Fecha local en formato AAAA-MM-DD (toISOString la pasaria a UTC y podria cambiar el dia). */
export function aIso(fecha: Date): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

export function desdeIso(texto: string): Date {
  const [anio, mes, dia] = texto.split('-').map(Number);
  return new Date(anio, mes - 1, dia);
}

export function sumarDias(texto: string, dias: number): string {
  const fecha = desdeIso(texto);
  fecha.setDate(fecha.getDate() + dias);
  return aIso(fecha);
}

export function lunesDe(texto: string): string {
  const fecha = desdeIso(texto);
  const diaSemana = (fecha.getDay() + 6) % 7; // lunes = 0
  fecha.setDate(fecha.getDate() - diaSemana);
  return aIso(fecha);
}

export const DIAS_TORNEO = [
  { dia: 'martes', etiqueta: 'Martes' },
  { dia: 'miercoles', etiqueta: 'Miércoles' },
  { dia: 'jueves', etiqueta: 'Jueves' },
] as const;

export const HORAS_TORNEO = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00'];
