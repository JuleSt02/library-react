
import { useState, useEffect } from "react";
import  type { Book } from "../entities/book-entity";
import { getBooks, deleteBook} from "../repositories/book-repository";
import { getBookByGenre} from "../services/book-services";

export interface Bookfilters {
    genre: string;
    availableOnly: boolean;

}
export const useBooks = () => {

    const [isLoading, setLoading] = useState(true)
    const [books, setBooks] = useState<Book[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [filters, setFilters] = useState<Bookfilters>({ genre: "all", availableOnly: false })


            const loadBooks = async (): Promise<void> => {
                
                try {
                    let books: Book[];
    
                    if (filters.genre === "all") {
                        books = await getBooks();
                    } else {
                        books = await getBookByGenre(filters.genre);
                    }
                    if (filters.availableOnly) {
                        books = books.filter((book) => book.isAvailable);
                    }
                    setBooks(books);
    
                } catch {
                    setError("Could not load books");
                } finally {
                    setLoading(false);
                }
            };
    
        //First side effect caused by mounting:
        useEffect(() => {
    
            loadBooks();
    
        }, [filters]);
    
    
        const handleDelete = async (bookId: number) => {
    
            try {
                await deleteBook(bookId);
                await loadBooks();
            } catch {
                setError("Could not delete book")
            }};
        
    
            const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            const { name, value, type } = event.target;
    
            const checked =
                event.target instanceof HTMLInputElement  ? event.target.checked: false;
            setFilters({
                ...filters,
                [name]: type === "checkbox" ? checked : value,
            });
            };


                return {
                    isLoading,
                    books,
                    error,
                    filters,
                    handleFilterChange,
                    handleDelete,
                };


            



    


};