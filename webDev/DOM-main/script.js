const bookList = document.querySelector("ul")
console.log(bookList)

bookList.addEventListener("click", (event) => {
    console.log(event)
    if(event.target.className == "delete") {
        event.target.parentElement.remove()

    }
   
})  


const addBookForm = document.querySelector("#add-book");
const searchForm = document.querySelector("#search-books");
const searchInput = searchForm.querySelector("input");

bookList.addEventListener("click", (event) => {
    if (event.target.className === "delete") {
        event.target.parentElement.remove();
    }
});



addBookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const input = addBookForm.querySelector("input");
    const bookName = input.value.trim();

  
    if (bookName === "") {
        return;
    }

   
    const li = document.createElement("li");

  
    const name = document.createElement("span");
    name.className = "name";
    name.textContent = bookName;

    const deleteButton = document.createElement("span");
    deleteButton.className = "delete";
    deleteButton.textContent = "delete";

   
    li.appendChild(name);
    li.appendChild(deleteButton);
    bookList.appendChild(li);

  
    input.value = "";
});



searchInput.addEventListener("input", (event) => {
    const searchTerm = event.target.value.toLowerCase();

    const books = bookList.querySelectorAll("li");

    books.forEach((book) => {
        const bookName = book.querySelector(".name").textContent.toLowerCase();

        if (bookName.includes(searchTerm)) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
});
    