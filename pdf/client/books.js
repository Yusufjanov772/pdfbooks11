const BOOK_API = "http://localhost:3000/api/books";


let booksData = [];



/*
========================
GET ALL BOOKS
========================
*/


async function getBooks() {


    try {


        const response =
            await fetch(
                `${BOOK_API}/getAll`
            );


        const data =
            await response.json();



        if (!data.success) {

            console.log(
                data.message
            );

            return [];

        }



        booksData =
            data.data;



        return booksData;



    }
    catch (error) {


        console.log(
            "Books error:",
            error
        );


        return [];

    }


}




/*
========================
GET SINGLE BOOK
========================
*/


async function getBookById(id) {


    try {


        const response =
            await fetch(

                `${BOOK_API}/getById/${id}`

            );



        const data =
            await response.json();



        if (!data.success)
            return null;



        return data.data;



    }
    catch (error) {

        console.log(error);

    }


}





/*
========================
OPEN PDF
========================
*/


async function readBook(id) {


    const book =
        await getBookById(id);



    if (!book)
        return;



    await addView(id);



    const viewer =
        document.getElementById(
            "pdfViewer"
        );



    const modal =
        document.getElementById(
            "pdfModal"
        );



    viewer.src =

        `http://localhost:3000/uploads/pdfs/${book.pdf_file}`;



    modal.classList.add(
        "active"
    );



    saveHistory(id);


}





/*
========================
DOWNLOAD PDF
========================
*/


async function downloadBook(id) {


    const book =
        await getBookById(id);



    if (!book)
        return;



    await addDownload(id);



    const link =
        document.createElement(
            "a"
        );



    link.href =

        `http://localhost:3000/uploads/pdfs/${book.pdf_file}`;



    link.download =
        book.pdf_file;



    link.click();


}





/*
========================
ADD VIEW
========================
*/


async function addView(id) {


    try {


        await fetch(

            `${BOOK_API}/view/${id}`,

            {

                method: "PUT"

            }

        );


    }
    catch (error) {

        console.log(error);

    }


}




/*
========================
ADD DOWNLOAD
========================
*/


async function addDownload(id) {


    try {


        await fetch(

            `${BOOK_API}/download/${id}`,

            {

                method: "PUT"

            }

        );


    }
    catch (error) {

        console.log(error);

    }


}





/*
========================
SEARCH BOOKS
========================
*/


async function searchBooks(text) {


    try {


        const response =
            await fetch(

                `${BOOK_API}/search?query=${text}`

            );



        const data =
            await response.json();



        if (!data.success)
            return [];



        return data.data;



    }
    catch (error) {

        console.log(error);

        return [];

    }


}




/*
========================
CATEGORY FILTER
========================
*/


function filterBooksByCategory(
    categoryId
) {


    if (categoryId === "all") {

        return booksData;

    }



    return booksData.filter(

        book =>

            book.category_id ==
            categoryId

    );


}





/*
========================
RENDER BOOK CARD
========================
*/


function createBookCard(book) {


    return `


<div class="book-card">


<img

class="book-cover"

src="http://localhost:3000/uploads/covers/${book.cover_image}"

onerror="this.src='assets/default-cover.png'"

/>



<div class="book-info">


<h3>

${book.title}

</h3>



<p class="book-author">

${book.author}

</p>



<div class="book-actions">


<button

class="read-btn"

onclick="readBook(${book.id})"

>

📖 O'qish

</button>



<button

class="favorite-btn"

onclick="addToFavorite(${book.id})"

>

❤️

</button>


</div>


</div>


</div>


`;

}





/*
========================
LOAD TO PAGE
========================
*/


async function loadBookPage() {


    const books =
        await getBooks();



    const grid =
        document.getElementById(
            "booksGrid"
        );



    if (!grid)
        return;



    grid.innerHTML = "";



    books.forEach(book => {


        grid.innerHTML +=

            createBookCard(book);


    });


}




document.addEventListener(

    "DOMContentLoaded",

    () => {


        loadBookPage();


    });