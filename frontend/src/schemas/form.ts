import * as z from "zod";
import { sectionSchema } from "./section";

export const formSchema = z.object({
  responsibles: z
    .array(sectionSchema)
    .min(1, "Pelo menos uma seção é obrigatória"),
  date: z.date({ required_error: "Data é obrigatória" }),
  edition: z.string().min(1, "Edição JAV é obrigatória"),
  fortnight: z.enum(["primeira", "segunda"], {
    required_error: "Selecione a quinzena",
  }),
});
