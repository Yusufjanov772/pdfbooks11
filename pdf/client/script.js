window.tg = window.Telegram.WebApp;

tg.ready();
tg.expand();


const API = "http://localhost:3000/api";


let allBooks = [];

let currentCategory = "all";

let currentUser = null;



/*
========================
INIT
========================
*/


document.addEventListener(
    "DOMContentLoaded",
    async () => {

        telegramUser();

        await loadCategories();

        await loadBooks();

        setupSearch();

        setupNavigation();

        setupPDFModal();

        telegramTheme();

    }
);



/*
========================
TELEGRAM USER
========================
*/


function telegramUser() {


    const user =
        tg.initDataUnsafe?.user;


    if (!user)
        return;



    currentUser = user;



    const name =
        user.first_name || "User";


    document.getElementById(
        "userName"
    ).innerText = name;



    document.getElementById(
        "userAvatar"
    ).src =

        `https://ui-avatars.com/api/?name=${name}`;



}





/*
========================
LOAD BOOKS
========================
*/


async function loadBooks() {


    try {


        showLoader();



        const res =
            await fetch(
                `${API}/books/getAll`
            );


        const data =
            await res.json();



        hideLoader();



        if (!data.success)
            return;



        allBooks =
            data.data;



        renderBooks(
            allBooks
        );



    }
    catch (error) {

        console.log(error);

    }


}




/*
========================
RENDER BOOKS
========================
*/


function renderBooks(books) {


    const grid =
        document.getElementById(
            "booksGrid"
        );



    grid.innerHTML = "";



    if (books.length === 0) {


        grid.innerHTML = `

        <div class="empty">

            <i class="fa-solid fa-book"></i>

            <h3>
            Kitob topilmadi
            </h3>

        </div>

        `;


        return;

    }



    books.forEach(book => {


        grid.innerHTML += `


        <div class="book-card">


            <img

            class="book-cover"

            src="http://localhost:3000/uploads/covers/${book.cover_image}"

            onerror="this.src='assets/default-cover.png'"

            >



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

                    onclick="openPDF(${book.id})"

                    >

                    <i class="fa-solid fa-book-open"></i>

                    O'qish

                    </button>



                    <button

                    class="favorite-btn"

                    onclick="addFavorite(${book.id})"

                    >

                    ❤️

                    </button>


                </div>


            </div>


        </div>


        `;


    });


}



/*
========================
SEARCH
========================
*/


function setupSearch() {


    const input =
        document.getElementById(
            "searchInput"
        );



    input.addEventListener(
        "input",
        (e) => {


            const value =
                e.target.value
                    .toLowerCase();



            const result =
                allBooks.filter(book => {


                    return (

                        book.title
                            .toLowerCase()
                            .includes(value)

                        ||

                        book.author
                            .toLowerCase()
                            .includes(value)

                    );


                });



            renderBooks(result);



        });


}




/*
========================
CATEGORIES
========================
*/


async function loadCategories() {


    try {


        const res =
            await fetch(
                `${API}/categories/getAll`
            );



        const data =
            await res.json();



        const box =
            document.getElementById(
                "categories"
            );



        box.innerHTML = `

<div class="category active"
onclick="filterCategory('all')">

All

</div>

`;



        data.data.forEach(cat => {


            box.innerHTML += `


<div

class="category"

onclick="filterCategory(${cat.id})"

>

${cat.name}

</div>


`;


        });



    }
    catch (error) {

    }


}




async function filterCategory(id) {


    currentCategory = id;



    if (id === "all") {

        renderBooks(allBooks);

        return;

    }



    const filtered =
        allBooks.filter(
            book =>
                book.category_id == id
        );



    renderBooks(filtered);



}





/*
========================
OPEN PDF
========================
*/


function openPDF(id) {


    const book =
        allBooks.find(
            item => item.id === id
        );



    if (!book)
        return;



    const modal =
        document.getElementById(
            "pdfModal"
        );



    const viewer =
        document.getElementById(
            "pdfViewer"
        );



    viewer.src =

        `http://localhost:3000/uploads/pdfs/${book.pdf_file}`;



    modal.classList.add(
        "active"
    );


}





/*
========================
PDF MODAL
========================
*/


function setupPDFModal() {


    const close =
        document.getElementById(
            "closeModal"
        );



    const modal =
        document.getElementById(
            "pdfModal"
        );



    close.onclick = () => {


        modal.classList.remove(
            "active"
        );


    };



}



/*
========================
BOTTOM NAV
========================
*/


function setupNavigation() {



    const buttons =
        document.querySelectorAll(
            ".bottom-nav button"
        );



    buttons.forEach(btn => {


        btn.onclick = () => {


            buttons.forEach(
                b => b.classList.remove("active")
            );



            btn.classList.add(
                "active"
            );



        };


    });


}




/*
========================
TELEGRAM THEME
========================
*/


function telegramTheme() {


    if (
        tg.colorScheme === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );


    }


}



/*
========================
LOADER
========================
*/


function showLoader() {


    const grid =
        document.getElementById(
            "booksGrid"
        );



    grid.innerHTML = `

<div class="loader"></div>

`;


}



function hideLoader() {


}



/*
========================
FAVORITE PLACEHOLDER
========================
*/


function addFavorite(id) {


    console.log(
        "Favorite book:",
        id
    );


}