class Book {
  constructor(title, author, ISBN, genre, publicationDate, isAvailable) {
    this.title = title;
    this.author = author;
    this.ISBN = ISBN;
    this.genre = genre;
    this.publicationDate = publicationDate;
    this.isAvailable = isAvailable;
  }
}

class CatalogManagement {
  constructor() {
    this.booksByISBN = new Map();
    this.booksByAuthor = new Map();
    this.booksByGenre = new Map();
    this.booksByTitle = new Map();
  }

  // Search functionality
  searchByTitle(title) {
    return this.booksByTitle.get(title) || [];
  }

  searchByAuthor(author) {
    return this.booksByAuthor.get(author) || [];
  }

  searchByGenre(genre) {
    return this.booksByGenre.get(genre) || [];
  }

  // Add/Edit/Delete functionality
  addBook(book) {
    const author = book.author;
    const genre = book.genre;
    const ISBN = book.ISBN;
    const title = book.title;

    this.booksByISBN.set(ISBN, book);

    if (!this.booksByAuthor.has(author)) {
      this.booksByAuthor.set(author, []);
    }
    this.booksByAuthor.get(author).push(book);

    if (!this.booksByGenre.has(genre)) {
      this.booksByGenre.set(genre, []);
    }
    this.booksByGenre.get(genre).push(book);

    if (!this.booksByTitle.has(title)) {
      this.booksByTitle.set(title, []);
    }
    this.booksByTitle.get(title).push(book);
  }

  deleteBook(ISBN) {
    const book = this.booksByISBN.get(ISBN);
    if (book) {
      this.booksByISBN.delete(ISBN);
      this.booksByAuthor
        .get(book.author)
        .splice(this.booksByAuthor.get(book.author).indexOf(book), 1);
      this.booksByGenre
        .get(book.genre)
        .splice(this.booksByGenre.get(book.genre).indexOf(book), 1);
      this.booksByTitle
        .get(book.title)
        .splice(this.booksByTitle.get(book.title).indexOf(book), 1);
    }
  }

  editBook(ISBN, updatedBook) {
    this.deleteBook(ISBN);
    this.addBook(updatedBook);
  }

  // Book information
  getBookByISBN(ISBN) {
    return this.booksByISBN.get(ISBN);
  }
}

export default {
  Book,
  CatalogManagement,
};
