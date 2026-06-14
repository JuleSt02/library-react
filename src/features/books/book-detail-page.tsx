import type { FC } from "react";
import { BookDetail } from "./components/book-detail/book-detail.tsx";

export const BookDetailPage: FC = () =>{

    return (
       <article>
        <h2>Book</h2>
        <BookDetail />
        </article>
    )

}