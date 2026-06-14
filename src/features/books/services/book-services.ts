import { getBooks } from "../repositories/book-repository";
import type { Book } from "../entities/book-entity";


export const getAvailableBooks = async (): Promise<Book[]> => {

  const books = await getBooks();

  return books.filter((book) => book.isAvailable);
};


export const getBookByGenre = async (genre: string): Promise<Book[]> => {

    const books = await getBooks();
    return books.filter((book) => book.genre === genre)


}