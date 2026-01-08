import React from "react";

function ReadingTracker({ book }) {
  if (!book) return <p>Select a book to track</p>;

  return (
    <div>
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>

      {book.coverId && (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
          alt={book.title}
        />
      )}
    </div>
  );
}

export default ReadingTracker;
