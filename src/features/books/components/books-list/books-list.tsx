import { useBooks } from "../../hooks/use-books.ts";
import { BookCard } from "../book-card/book-card.tsx";
import { FC } from "react";



export const BooksList: FC = () => {

   const {isLoading,
            books,
            error,
            filters,
            handleFilterChange,
            handleDelete} = useBooks()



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
                        onChange={handleFilterChange}
                        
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
                        onChange={handleFilterChange}
                           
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