import { FC, useState } from "react";
import { bookCreateSchema } from "../../schemas/book-schema.ts";
import {createNewBook, updateBook} from "../../repositories/book-repository.ts";
import * as z from "zod";
import type { Book } from "../../entities/book-entity.ts";
import { useNavigate } from "react-router";

interface BookFormValue  {
  title: string;
  author: string;
  genre: string;
  year: string | number;
  isAvailable: boolean;
};

interface BookFormProps{
    initialBook?: Book;
    mode: "create" | "edit",
}

export const BookForm: FC<BookFormProps> = ({initialBook,mode}) => {

    const navigate = useNavigate();

    const intialBookForm: BookFormValue =  initialBook ?{

        title:initialBook.title,
        author: initialBook.author,
        genre:initialBook.genre,
        year:initialBook.year,
        isAvailable: initialBook.isAvailable
    }
    :{
        title: '',
        author: '',
        genre: '',
        year: '',
        isAvailable: true
    }

    const [formValue, setFormValue] = useState<BookFormValue>(intialBookForm);
    const [error, setError] = useState<string | null>(null);


    const handleOnSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

       //transform to number
        
       const dataToValidate = {
        ...formValue,
        year: Number(formValue.year),
           }

        //Validate with Zod
        const validatedData = bookCreateSchema.safeParse(dataToValidate);

        if (!validatedData.success) {
            setError('Book can´t be added')
            return;

        }

        //Api Call with validate data & renavigate

        if (mode ==="create"){
            await createNewBook(validatedData.data);
            navigate('/books');

        }
        if (mode ==="edit" && initialBook) {
            await updateBook(initialBook.id, validatedData.data)
            navigate('/books');
        }


    }

    const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {

        const {name, value, type, checked} = event.target

        let newValue: string | number | boolean = value;

        if (type === "checkbox") {

            newValue  = checked;
        }

         setFormValue({
            ...formValue,
            [name]: newValue
        });
    }

    
    //IF ERROR OCCURS:
    
    if(error) {
        return <p>{error}</p>
    }

    //ELSE 

    return (

        <section className="product-form">
            <form onSubmit = {handleOnSubmit}>
                <label>
                    Title:
                    <input
                        type="text"
                        name="title"
                        value={formValue.title}
                        onChange={handleOnChange}
                    >

                    </input>
                </label>


                <label>
                    Author:
                    <input
                        type="text"
                        name="author"
                        value={formValue.author}
                        onChange={handleOnChange}
                    >

                    </input>
                </label>

                <label>
                    Genre:
                    <input
                        type="text"
                        name="genre"
                        value={formValue.genre}
                        onChange={handleOnChange}
                    >

                    </input>
                </label>

                <label>
                    Year:
                    <input
                        type="text"
                        name="year"
                        value={formValue.year}
                        onChange={handleOnChange}
                    >

                    </input>

                    <label>
                        Available:
                        <input
                            type="checkbox"
                            name="isAvailable"
                            checked={formValue.isAvailable}
                            onChange={handleOnChange}
                        >

                        </input>
                    </label>

                </label>
                <button type="submit"
                >Post book </button>
            </form>
        </section>
    )

};