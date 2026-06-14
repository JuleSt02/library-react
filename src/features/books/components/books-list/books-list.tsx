import { getBooks, deleteBook } from "../../repositories/book-repository.ts";
import type { Book } from "../../entities/book-entity.ts";
import { useEffect, useState } from "react";
import type { FC } from "react";
import { BookCard } from "../book-card/book-card.tsx";
import { AppNav } from "../app-nav/app-navbar.tsx";
import { getBookByGenre, getAvailableBooks } from "../../services/book-services.ts";


interface Bookfilters {
    genre: string;
    availableOnly: boolean;

}

export const BooksList: FC = () => {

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
        }
    }

        const handleOnChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = event.target;

        const checked =
            event.target instanceof HTMLInputElement  ? event.target.checked: false;
        setFilters({
            ...filters,
            [name]: type === "checkbox" ? checked : value,
        });
        };

    if (isLoading) {
        return <p>Loading....</p>;
    }
    if (error) {
        return <p>{error}</p>
    }

    return (

        <section>

            <div className="filters">

                <label>
                    Genre:
                    <select
                        name="genre"
                        value={filters.genre}
                        onChange={handleOnChange}
                        
                    >
                        <option value="all">All</option>
                        <option value="Fantasy">Fantasy</option>
                        <option value="Classic">Classic</option>
                        <option value="Science Fiction">Science Fiction</option>
                        <option value="Dystopian">Dystopian</option>
                        <option value="Biography">Biography</option>
                    </select>
                </label>

                <label>
                    <input
                        type="checkbox"
                        name="availableOnly"
                        checked={filters.availableOnly}
                        onChange={handleOnChange}
                           
                    />
                    Available only
                </label>

            </div>

            <ul>
                {books.map(book => (
                    <BookCard
                        key={book.id}
                        book={book}
                        onDelete={handleDelete}
                    />
                ))}
            </ul>

        </section>

    )

}