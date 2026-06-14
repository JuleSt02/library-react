import { BookForm } from "./components/book-form/book-form.tsx"
import {useEffect, useState } from "react";
import { useParams } from "react-router";
import { getBookById } from "./repositories/book-repository.ts";
import type {Book}   from "./entities/book-entity.ts";


export const BookEditPage = () => {

    const [error, setError] = useState<string | null>(null)
    const [bookInfo, setBookDetail] = useState<Book | null>(null);
    const [isLoading, setLoading] = useState(false);

    const {id} = useParams();

    const bookId = Number(id)

    useEffect( () => {

        setLoading(true);


        if (Number.isNaN(bookId) || (!bookId)) {
        setError('This book doesn´t exist');
        setLoading(false);
        return;
    }

        const loadBookDetail = async () => {
            
            try {
            const bookInfo = await getBookById(Number(bookId));
            setBookDetail(bookInfo);

            } catch {
              setError("Book can´t be displayed")
            }
            finally {
                setLoading(false)
            }

        }
        loadBookDetail();


    }, [bookId]);

    if(error) {
        return(
            <p>{error}</p>
        )
    }
    if(isLoading) {
        return (
            <p>Loading...</p>
        )
    }

    if(bookInfo === null){
        return null;
    }
    return (
        <article>
            <h3>Edit book</h3>
            <BookForm initialBook = {bookInfo} mode="edit"/>
        </article>
    )



}
    
