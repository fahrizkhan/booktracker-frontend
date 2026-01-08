import React, { useState } from "react";
import BookSearch from "./components/BookSearch";
import BookList from "./components/BookList";
import ReadingTracker from "./components/ReadingTracker";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  const handleSearch = async (query) => {
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${query}`
    );
    const data = await response.json();

    const results = data.docs.slice(0, 3).map((book) => ({
      title: book.title,
      author: book.author_name?.[0],
      coverId: book.cover_i
    }));

    setBooks(results);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 Book Tracker</h1>

      <BookSearch onSearch={handleSearch} />
      <BookList books={books} onSelect={setSelectedBook} />
      <ReadingTracker book={selectedBook} />
    </div>
  );
}

export default App;
