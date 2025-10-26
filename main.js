// LOCAL STORAGE "jan ampe ilang"
const STORAGE_BOOK_DONE = "BOOKS_COMPLETED";
const STORAGE_BOOK_UNDONE = "BOOKS_UNCOMPLETED";

// NEW BOOK FORM
const bookFormTitleIn = document.getElementById('bookFormTitle');
const bookFormAuthorIn = document.getElementById('bookFormAuthor');
const bookFormYearIn = document.getElementById('bookFormYear');
const isbookFormComplete = document.getElementById('bookFormIsComplete');
const bookFormSubmitBtn = document.getElementById('bookFormSubmit');

// SEARCH BOOK FORM
const searchBookTitle = document.getElementById('searchBookTitle');
const searchBookBtn = document.getElementById('searchSubmit');

function renderBook(book, isComplete) {
    const bookList = isComplete ? document.getElementById('completeBookList') : document.getElementById('incompleteBookList');

    /*  template of element
    <div data-bookid="{{ ID_buku }}" data-testid="bookItem">
      <h3 data-testid="bookItemTitle">{{ judul_buku }}</h3>
      <p data-testid="bookItemAuthor">Penulis: {{ penulis_buku }}</p>
      <p data-testid="bookItemYear">Tahun: {{ tahun_rilis_buku }}</p>
      <div>
        <button data-testid="bookItemIsCompleteButton">{{ tombol_untuk_ubah_kondisi }}</button>
        <button data-testid="bookItemDeleteButton">{{ tombol_untuk_hapus }}</button>
        <button data-testid="bookItemEditButton">{{ tombol_untuk_edit }}</button>
      </div>
    </div>
    */

    const bookItem = document.createElement('div');
    bookItem.setAttribute('data-bookid', book.id);
    bookItem.setAttribute('data-testid', 'bookItem');

    const bookTitle = document.createElement('h3');
    bookTitle.setAttribute('data-testid', 'bookItemTitle');
    bookTitle.innerText = book.title;

    const bookAuthor = document.createElement('p');
    bookAuthor.setAttribute('data-testid', 'bookItemAuthor');
    bookAuthor.innerText = `Penulis: ${book.author}`;

    const bookYear = document.createElement('p');
    bookYear.setAttribute('data-testid', 'bookItemYear');
    bookYear.innerText = `Tahun: ${book.year}`;

    const buttonContainer = document.createElement('div');

    const toggleCompleteBtn = document.createElement('button');
    toggleCompleteBtn.setAttribute('data-testid', 'bookItemIsCompleteButton');
    toggleCompleteBtn.innerText = 'Selesai dibaca';  /* isComplete ? 'Mark as Incomplete' : 'Mark as Complete */
    toggleCompleteBtn.onclick = () => {
        if (book.isComplete) return;
        bookItem.remove();
        renderBook(book, true);
        deleteBook(book);
        book.isComplete = true;
        saveBook(book);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.setAttribute('data-testid', 'bookItemDeleteButton');
    deleteBtn.innerText = 'Hapus Buku';
    deleteBtn.onclick = () => {
        bookItem.remove();
        deleteBook(book);
    }

    const editBtn = document.createElement('button');
    editBtn.setAttribute('data-testid', 'bookItemEditButton');
    editBtn.innerText = 'Edit buku';
    editBtn.onclick = () => {
        bookFormTitleIn.value = book.title;
        bookFormAuthorIn.value = book.author;
        bookFormYearIn.value = book.year;
        isbookFormComplete.checked = book.isComplete;
        bookItem.remove();
        deleteBook(book);
    }

    buttonContainer.appendChild(toggleCompleteBtn);
    buttonContainer.appendChild(deleteBtn);
    buttonContainer.appendChild(editBtn);

    bookItem.appendChild(bookTitle);
    bookItem.appendChild(bookAuthor);
    bookItem.appendChild(bookYear);
    bookItem.appendChild(buttonContainer);

    bookList.appendChild(bookItem);
}

function saveBook(book) {
    const storageKey = book.isComplete ? STORAGE_BOOK_DONE : STORAGE_BOOK_UNDONE;
    const existingBooks = JSON.parse(localStorage.getItem(storageKey)) || [];
    existingBooks.push(book);
    localStorage.setItem(storageKey, JSON.stringify(existingBooks));
}

function deleteBook(book) {
    const storageKey = book.isComplete ? STORAGE_BOOK_DONE : STORAGE_BOOK_UNDONE;
    const existingBooks = JSON.parse(localStorage.getItem(storageKey)) || [];
    const updatedBooks = existingBooks.filter(b => b.id !== book.id);
    localStorage.setItem(storageKey, JSON.stringify(updatedBooks));
}

function clearBookForm() {
    bookFormTitleIn.value = '';
    bookFormAuthorIn.value = '';
    bookFormYearIn.value = '';
    isbookFormComplete.checked = false;
}

function loadStorage() {
    const bookDone = JSON.parse(localStorage.getItem(STORAGE_BOOK_DONE)) || [];
    const bookUndone = JSON.parse(localStorage.getItem(STORAGE_BOOK_UNDONE)) || [];
    for (const book of bookDone) {
        renderBook(book, true);
    }
    for (const book of bookUndone) {
        renderBook(book, false);
    }
}

function addBook() {
    const title = bookFormTitleIn.value;
    const author = bookFormAuthorIn.value;
    const year = bookFormYearIn.value;
    const isComplete = isbookFormComplete.checked;

    const book = {
        id: +new Date(),
        title,
        author,
        year,
        isComplete
    };

    renderBook(book, isComplete);
    saveBook(book);
    clearBookForm();
}

function searchBook() {
    /*  template of the element
        <div data-bookid="{{ ID_buku }}" data-testid="bookItem">
          <h3 data-testid="bookItemTitle">{{ judul_buku }}</h3>
          <p data-testid="bookItemAuthor">Penulis: {{ penulis_buku }}</p>
          <p data-testid="bookItemYear">Tahun: {{ tahun_rilis_buku }}</p>
          <div>
    */

    const titleToSearch = searchBookTitle.value.toLowerCase();
    const allBooks = [
        ...JSON.parse(localStorage.getItem(STORAGE_BOOK_DONE)) || [],
        ...JSON.parse(localStorage.getItem(STORAGE_BOOK_UNDONE)) || []
    ];

    const filteredBooks = allBooks.filter(book => book.title.toLowerCase().includes(titleToSearch));

    // Clear current book lists
    document.getElementById('completeBookList').innerHTML = '';
    document.getElementById('incompleteBookList').innerHTML = '';

    // Render filtered books
    for (const book of filteredBooks) {
        renderBook(book, book.isComplete);
    }
}

addEventListener('DOMContentLoaded', function () {
    loadStorage();
});

searchBookTitle.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        searchBook();
    }
});

searchBookTitle.addEventListener("input", function (event) {
    event.preventDefault();
    searchBook()
})

searchBookBtn.addEventListener('click', function (event) {
    event.preventDefault();
    searchBook();
})

bookFormSubmitBtn.addEventListener('click', function (event) {
    event.preventDefault();
    addBook();
})