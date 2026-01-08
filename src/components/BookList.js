import React from "react";

function BookList({ books, onSelect }) {
  return (
    <ul>
      {books.map((book, index) => (
        <li key={index} style={{ marginBottom: "10px" }}>
          <button onClick={() => onSelect(book)}>
            {book.title} {book.author && `- ${book.author}`}
          </button>
        </li>
      ))}
    </ul>
  );
}

export default BookList;
