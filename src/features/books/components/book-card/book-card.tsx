
import type { Book } from "../../entities/book-entity.ts";
import type { FC } from "react";
import { Link } from 'react-router';
import './book-card.css';




interface BookCardProps {
    book: Book;
    onDelete?: (bookId: number) => Promise<void>;
}

export const BookCard: FC<BookCardProps> = ({ book, onDelete }) => {

    const handleOnClick = () => {
        if (!onDelete) return;
        console.log(`Book with id ${book.id} was deleted.`);
        onDelete(book.id);
    }

    return (
        <li className="book-card">
            <h4>
                <Link to={`/books/${book.id}`}>
                    {book.title}
                </Link>
            </h4>
            <p>{book.author}</p>
            <p>{book.genre}</p>

            <div className ="card-buttons">
                <Link className="edit-button" to={`/books/${book.id}/edit`}>Edit book</Link>
                <button type="button" onClick={handleOnClick}>Delete book</button>
            </div>
        </li>


    );
};

