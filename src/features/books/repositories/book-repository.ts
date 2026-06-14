import type {Book} from '../entities/book-entity.ts'
import type { BookDTO, BookCreate , BookCreateDTO} from '../dtos/book-dto.ts';
import { mapBookDTOtoBook, mapBookToBookDTO, mapNewBookToBookDTO } from '../mappers/book-mapper.ts';

export const  getBooks = async (): Promise<Book[]> => {

    const url = 'http://localhost:8000/api/books'

    const response = await fetch(url);

    if(!response.ok) {

        const data = await response.json() 
        throw new Error(data.message ?? 'Unknown error')
    }
     
    const booksDTO: BookDTO[] = await response.json();
   
    const books: Book[] = booksDTO.map(mapBookDTOtoBook)


    return books;
}

export const getBookById = async (bookId:number):Promise<Book> => {

    const url = `http://localhost:8000/api/books/${bookId}`

    const response = await fetch(url);

    if(!response.ok) {

    const data = await response.json() 
    throw new Error(data.message ?? 'Unknown error')
}
     
    const bookDTO: BookDTO = await response.json();
   
    const bookById: Book = mapBookDTOtoBook(bookDTO)


    return bookById;



}

export const createNewBook = async (book: BookCreate) : Promise<Book> => {

    const url = "http://localhost:8000/api/books";


    //we map book to our DTO Structure
    const bookDTO: BookCreateDTO = mapNewBookToBookDTO(book);

    const response = await fetch(url, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookDTO)
    });


    const data = await response.json();
    if (!response.ok) {
        throw new Error((data.message ?? 'Unknown error'))
    }
    
    const newBookDTO: BookDTO = data;
    const newBook: Book = mapBookDTOtoBook(newBookDTO);
    return newBook;
}
    


    
    export const updateBook = async (bookId: number, book: BookCreate) : Promise<Book> =>  {

        const url = `http://localhost:8000/api/books/${bookId}`;

         //we map book to our DTO Structure
          const bookDTO: BookCreate = mapBookToBookDTO(book);

          const response = await fetch(url, {

            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookDTO)
          });
          
          const data = await response.json()
          if (!response.ok) {
            throw new Error (data.message ?? 'Unknown error')
          }

            const updatedBookDTO: BookDTO = data;
            const updatedBook: Book = mapBookDTOtoBook(updatedBookDTO)
            return updatedBook

          }    

    

    export const deleteBook = async (bookId:number):Promise<void> => {

        const url = `http://localhost:8000/api/books/${bookId}`;

        const response = await fetch (url, {

            method:'DELETE',
        }); 
         const data = await response.json()
          if (!response.ok) {
            throw new Error (data.message ?? 'Unknown error')
          }
       
    };



        

    
