//Backend data structure 
//import * as z from "zod";

//import { bookCreateSchema , bookDTOSchema, bookUpdateSchema} from "../schemas/book-schema.ts";

  //Could be inferred from our schema
//export type BookDTO = z.infer<typeof bookDTOSchema>;

export interface BookDTO {
  id: number;
  book_title: string;
  book_author: string;
  book_genre: string;
  book_year: number;
  book_is_available: boolean;
}

//DTO shape but without ID because backend will create it
export type BookCreateDTO = Omit<BookDTO, "id">;



//export type BookUpdateDTO = z.infer<typeof bookUpdateSchema>;



