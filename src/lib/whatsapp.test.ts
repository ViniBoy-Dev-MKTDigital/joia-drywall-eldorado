import { describe, expect, it } from "vitest";

import { quoteMessage, whatsappUrl } from "@/lib/whatsapp";

describe("WhatsApp", () => {
  it("usa o número da empresa", () => {
    expect(new URL(whatsappUrl()).pathname).toBe("/553133954832");
  });

  it("monta a mensagem do formulário com a metragem e sem os campos vazios", () => {
    const text = quoteMessage({
      nome: "Ana",
      telefone: "(31) 99999-9999",
      servico: "Parede divisória",
      quantidade: { label: "Metragem aproximada", value: "8 m²" },
    });
    expect(new URL(whatsappUrl(text)).searchParams.get("text")).toBe(
      "Olá! Vim pelo site e quero um orçamento de drywall.\nNome: Ana\nTelefone: (31) 99999-9999\nServiço: Parede divisória\nMetragem aproximada: 8 m²",
    );
  });
});
