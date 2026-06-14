import type { BookCreateDTO, BookDTO } from "../dtos/book-dto.ts"
import  type {Book, BookCreate} from "../entities/book-entity.ts"

export const mapBookDTOtoBook = (dto:BookDTO): Book => ({
    //implicit return

    id: dto.id,
    title: dto.book_title,
    author: dto.book_author,
    genre: dto.book_genre,
    year: dto.book_year,
    isAvailable: dto.book_is_available,


});

export const mapBookToBookDTO = (int: Book): BookCreateDTO => ({

    book_title: int.title,
    book_author: int.author,
    book_genre: int.genre,
    book_year: int.year,
    book_is_available: int.isAvailable,
});


export const mapNewBookToBookDTO = (book: BookCreate): BookCreateDTO => ({

  book_title: book.title,
  book_author: book.author,
  book_genre: book.genre,
  book_year: book.year,
  book_is_available: book.isAvailable,
});