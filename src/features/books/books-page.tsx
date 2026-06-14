 import { BooksList } from "./components/books-list/books-list.tsx";

//render title and product-list 

export const BooksPage:React.FC = () => (
    
    <section>
    <h2>Books</h2>
    <BooksList />
    </section>
);