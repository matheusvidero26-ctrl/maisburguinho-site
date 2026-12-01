// Dados oficiais da unidade Imirim do Mais Burguinho.
export const business = {
  name: "Mais Burguinho",
  unit: "Imirim",
  address: "Av. Eng. Caetano Álvares, 5706 – Imirim, São Paulo – SP, 02413-100",
  phone: "(11) 2339-6006",
  phoneHref: "tel:+551123396006",
  whatsapp: "(11) 94593-1890",
  whatsappHref: "https://wa.me/5511945931890",
  instagram: "@maisburguinho",
  instagramHref: "https://instagram.com/maisburguinho",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Av.+Eng.+Caetano+%C3%81lvares,+5706+-+Imirim,+S%C3%A3o+Paulo+-+SP,+02413-100",
  mapsEmbed:
    "https://www.google.com/maps?q=Av.+Eng.+Caetano+%C3%81lvares,+5706+-+Imirim,+S%C3%A3o+Paulo+-+SP,+02413-100&output=embed",
} as const;

// Índice = Date.getDay() (0 = domingo). null = fechado.
export const openingHours: ReadonlyArray<{ day: string; hours: string | null }> = [
  { day: "Domingo", hours: "12h às 23h" },
  { day: "Segunda", hours: null },
  { day: "Terça", hours: "17h às 23h" },
  { day: "Quarta", hours: "17h às 23h" },
  { day: "Quinta", hours: "17h às 23h" },
  { day: "Sexta", hours: "17h às 00h" },
  { day: "Sábado", hours: "12h às 00h" },
];

export const WEEKDAY_PRICE = 59.9;
export const WEEKEND_PRICE = 69.9;

/** Preço do rodízio: ter–qui R$ 59,90; sex–dom e feriados R$ 69,90. */
export function rodizioPrice(dayOfWeek: number, isHoliday = false): number | null {
  if (isHoliday) return WEEKEND_PRICE;
  if (dayOfWeek === 1) return null; // segunda: fechado
  if (dayOfWeek >= 2 && dayOfWeek <= 4) return WEEKDAY_PRICE;
  return WEEKEND_PRICE;
}

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
