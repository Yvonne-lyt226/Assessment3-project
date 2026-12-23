const book = {
  title: "Les Misérables",
  author: "Victor Hugo",
  price: 35
};

console.log(book.title);
console.log(book.author);

book.price = 28;
book.pages = 1463;

console.log(book.title + " by " + book.author + " costs $" + book.price + " and has " + book.pages + " pages.");

console.log(book);