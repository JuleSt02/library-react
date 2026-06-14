import type { FC} from "react";
import type { Book } from "../../entities/book-entity";
import {useEffect, useState } from "react";
import { getBookById } from "../../repositories/book-repository.ts";
import { useParams ,useNavigate} from "react-router";
import { BookCard } from "../book-card/book-card.tsx";


export const BookDetail: FC = () => {
    
    //api call to get BookID info (wrap in useEffect)
    //we want to display the informationso we also need a state
    const [error, setError] = useState<string | null>(null)
    const [bookInfo, setBookDetail] = useState<Book | null>(null);
    const [isLoading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleGoBack = (): void => {
        navigate('/books');
    };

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
        //React convention either  return JSX or null
        return null;
    }
    return (
        <article>
            <h2>{bookInfo.title}</h2>
            <p>{bookInfo.author}</p>
            <p>{bookInfo.genre}</p>
            <p>{bookInfo.year}</p>
            <p>{bookInfo.isAvailable ? "Available" : "Currently not available"}</p>
            <button onClick = {handleGoBack}>Back to books</button>
        </article>
    )



}