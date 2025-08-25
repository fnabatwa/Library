const myLibrary = [];

function Book(title, author, pages, read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleread = function(){
    this.read = !this.read;
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    render();
}

function removeBook(id){
    const index = myLibrary.findIndex(book => book.id === id);
    if (index !== -1){
        myLibrary.splice(index, 1);
        render();
    }
}

function render() {
  const library = document.getElementById("library");
  library.innerHTML = ""; 

  myLibrary.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.setAttribute("data-id", book.id);

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>by ${book.author}</p>
      <p>${book.pages} pages</p>
      <p>Status: ${book.read ? "✅ Read" : "❌ Not Read"}</p>
      <button class="toggleBtn">Toggle Read</button>
      <button class="removeBtn">Remove</button>
    `;

    // Attach event listeners
    card.querySelector(".toggleBtn").addEventListener("click", () => {
      book.toggleRead();
      render();
    });

    card.querySelector(".removeBtn").addEventListener("click", () => {
      removeBook(book.id);
    });

    library.appendChild(card);
  });
}


// form
const form = document.getElementById("bookForm");
const newBookBtn = document.getElementById("newBookBtn");

newBookBtn.addEventListener("click", (e) => {
    form.classList.toggle("hidden");
});
form.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent page refresh

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);
  form.reset();
  form.classList.add("hidden");
});

// Add some starter books manually
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
