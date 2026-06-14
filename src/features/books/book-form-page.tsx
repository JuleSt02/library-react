import { BookForm } from "./components/book-form/book-form.tsx"

export const NewBookPage =  () => {
    

    return (
        <article>
        <h3>Add new book</h3>
        <BookForm mode ="create"/>
        </article>
    )
}