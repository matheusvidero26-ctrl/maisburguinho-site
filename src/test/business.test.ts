import { describe, expect, it } from "vitest";
import { openingHours, rodizioPrice } from "@/lib/business";

describe("Preço do rodízio", () => {
  it("terça a quinta custa R$ 59,90", () => {
    expect(rodizioPrice(2)).toBe(59.9);
    expect(rodizioPrice(4)).toBe(59.9);
  });
  it("sexta a domingo custa R$ 69,90", () => {
    expect(rodizioPrice(5)).toBe(69.9);
    expect(rodizioPrice(6)).toBe(69.9);
    expect(rodizioPrice(0)).toBe(69.9);
  });
  it("feriado em dia de semana custa R$ 69,90", () => {
    expect(rodizioPrice(3, true)).toBe(69.9);
  });
});

describe("Horários", () => {
  it("sexta funciona das 17h às 00h", () => {
    expect(openingHours[5]?.hours).toBe("17h às 00h");
  });
  it("sábado funciona das 12h às 00h", () => {
    expect(openingHours[6]?.hours).toBe("12h às 00h");
  });
});
