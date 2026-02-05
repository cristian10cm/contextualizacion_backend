// schemas/publication.schema.ts
import { z } from "zod";

export const publicationSchema = z.object({
  img: z.string().url("La imagen debe ser una URL válida"),
  description: z
    .string()
    .min(1, "La descripción es obligatoria")
    .max(500, "Máximo 500 caracteres"),
  authorId: z.string().uuid("AuthorId inválido"),
});

export type PublicationSchema = z.infer<typeof publicationSchema>;
