import * as z from "zod";

export const sectionSchema = z.object({
  responsible: z
    .string()
    .min(1, "Responsável é obrigatório")
    .max(3, "Máximo 3 caracteres"),
  recipient: z
    .string()
    .min(1, "Destinatário é obrigatório")
    .max(3, "Máximo 3 caracteres"),
  quantity: z.coerce.number().min(1, "Quantidade deve ser maior que 0"),
});
