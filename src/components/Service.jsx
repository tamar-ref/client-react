import { useState, useEffect } from "react"
import axios from "axios"

export default function Service() {

    const [books, setBooks] = useState([])
    const url = "http://localhost:3000/books";

    useEffect(() => {
        async function fetchBooks() {
            try {
                const response = await axios.get(url);
                console.log("books: ", response.data);
                setBooks(response.data);
            } catch (error) {
                console.error("Error fetching books:", error);
            }
        }
        fetchBooks();
    }, []);


    return (
        <>
            <h1>Books List</h1>
            <ul>
                {books.map((book, index) => (
                    <li key={index}>{book.name}</li>
                ))}
            </ul>
        </>
    )
}