import { Book, CatalogManagement } from "./library";

const catalog = new CatalogManagement();

const book1 = new Book(
  "Book Title 1",
  "Author 1",
  "ISBN001",
  "Fiction",
  "2021-01-01",
  true
);
const book2 = new Book(
  "Book Title 2",
  "Author 1",
  "ISBN002",
  "Non-Fiction",
  "2020-07-15",
  true
);
const book3 = new Book(
  "Book Title 3",
  "Author 2",
  "ISBN003",
  "Fiction",
  "2019-10-10",
  false
);

catalog.addBook(book1);
catalog.addBook(book2);
catalog.addBook(book3);
