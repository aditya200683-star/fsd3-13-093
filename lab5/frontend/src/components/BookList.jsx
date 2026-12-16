import { books } from "../data.js";
import Book from "./Book";

const BookList = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
        {books.map((item, index) => (
          <li key={item.id || index} className="w-full flex justify-center">
            <Book {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;