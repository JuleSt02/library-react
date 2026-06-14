import * as z from "zod";

export const bookCreateSchema = z.object({
  title: z.string(),
  author: z.string(),
  genre: z.string(),
  year: z.number(),
  isAvailable: z.boolean(),
});

export const bookUpdateSchema = bookCreateSchema.partial();

export const bookDTOSchema = z.object({
  id: z.number(),
  book_title: z.string(),
  book_author: z.string(),
  book_genre: z.string(),
  year: z.number(),
  book_is_available: z.boolean(),
});

