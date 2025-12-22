class Book {
  constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
  }
}

const library = [];

const modal = document.getElementById("modal");
const btn = document.getElementById("newBookButton");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("bookForm");
const bookList = document.getElementById("bookshelf");

btn.addEventListener("click", function () {
  modal.style.display = "block";
});

closeBtn.addEventListener("click", function () {
  modal.style.display = "none";
});

window.addEventListener("click", function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  const newBook = new Book(title, author, pages, read);
  library.push(newBook);
  console.log(library);

  form.reset();
  modal.style.display = "none";
  displayBooks();
});

function displayBooks() {
  bookList.innerHTML = "";
  for (const book of library) {
    const bookDiv = document.createElement("div");
    bookDiv.classList.add("book");
    bookDiv.setAttribute("data-id", book.id);
    bookDiv.innerHTML = `
        <h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.pages}</p>
        <p>Read: <button class="readButton">${
          book.read ? "Yes" : "No"
        }</button></p>
        
        <button class="deleteButton">Delete</button>
        `;

    bookList.appendChild(bookDiv);
  }

  const readButtons = document.getElementsByClassName("readButton");
  for (let i = 0; i < readButtons.length; i++) {
    readButtons[i].addEventListener("click", function () {
      console.log("Read button clicked");
      const bookDiv = this.parentElement.parentElement;
      const bookId = bookDiv.getAttribute("data-id");
      const book = library.find((book) => book.id === bookId);
      if (book) {
        book.read = !book.read;
        displayBooks();
      }
    });
  }

  const deleteButtons = document.getElementsByClassName("deleteButton");
  for (let i = 0; i < deleteButtons.length; i++) {
    deleteButtons[i].addEventListener("click", function () {
      console.log("Delete button clicked");
      const bookDiv = this.parentElement;
      const bookId = bookDiv.getAttribute("data-id");
      const bookIndex = library.findIndex((book) => book.id === bookId);
      if (bookIndex !== -1) {
        library.splice(bookIndex, 1);
        displayBooks();
      }
    });
  }
}
