//Frontend data structure

export interface Book  {

    id: number;
    title:string;
    author: string;
    genre: string;
    year: number;
    isAvailable : boolean;

};


export type BookCreate = Omit<Book, "id">;
