const HISTORY_API = "http://localhost:3000/api/reading-history";


let readingHistory = [];



/*
========================
SAVE READING HISTORY
========================
*/


async function saveHistory(bookId, page = 1) {


    const user =
        window.currentUser;



    if (!user)
        return;



    try {


        const response =
            await fetch(

                `${HISTORY_API}/create`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },


                    body: JSON.stringify({

                        user_id:
                            user.id,


                        book_id:
                            bookId,


                        last_page:
                            page

                    })

                }

            );



        const data =
            await response.json();



        console.log(
            data.message
        );



    }
    catch (error) {

        console.log(
            "History error:",
            error
        );

    }


}





/*
========================
UPDATE LAST PAGE
========================
*/


async function updateReadingPage(
    bookId,
    page
) {


    const user =
        window.currentUser;



    if (!user)
        return;



    try {


        await fetch(

            `${HISTORY_API}/update`,

            {

                method: "PUT",

                headers: {

                    "Content-Type":
                        "application/json"

                },


                body: JSON.stringify({

                    user_id:
                        user.id,


                    book_id:
                        bookId,


                    last_page:
                        page

                })

            }

        );


    }
    catch (error) {

        console.log(error);

    }


}





/*
========================
GET USER HISTORY
========================
*/


async function getHistory() {


    const user =
        window.currentUser;



    if (!user)
        return [];



    try {


        const response =
            await fetch(

                `${HISTORY_API}/user/${user.id}`

            );



        const data =
            await response.json();



        if (!data.success)
            return [];



        readingHistory =
            data.data;



        return readingHistory;



    }
    catch (error) {

        console.log(error);

        return [];

    }


}





/*
========================
LOAD HISTORY PAGE
========================
*/


async function loadHistoryPage() {


    const grid =
        document.getElementById(
            "booksGrid"
        );



    if (!grid)
        return;



    const history =
        await getHistory();



    grid.innerHTML = "";



    if (history.length === 0) {


        grid.innerHTML = `

        <div class="empty">

        <i class="fa-solid fa-clock"></i>

        <h3>

        Tarix bo'sh

        </h3>

        </div>

        `;


        return;

    }





    history.forEach(item => {


        const book =
            item.Book;



        grid.innerHTML += `


        <div class="book-card">


        <img

        class="book-cover"

        src="http://localhost:3000/uploads/covers/${book.cover_image}"

        >



        <div class="book-info">


        <h3>

        ${book.title}

        </h3>



        <p class="book-author">

        ${book.author}

        </p>



        <p>

        Oxirgi sahifa:

        ${item.last_page || 1}

        </p>



        <button

        class="read-btn"

        onclick="continueReading(${book.id})"

        >

        ▶ Davom ettirish

        </button>


        </div>


        </div>


        `;


    });



}





/*
========================
CONTINUE READING
========================
*/


async function continueReading(bookId) {


    const history =
        await getHistory();



    const item =
        history.find(

            h =>

                h.book_id == bookId

        );



    let page = 1;



    if (item) {

        page =
            item.last_page;

    }



    readBook(bookId);



    console.log(
        "Start page:",
        page
    );


}





/*
========================
HISTORY BUTTON
========================
*/


const historyBtn =
    document.getElementById(
        "historyBtn"
    );



if (historyBtn) {


    historyBtn.addEventListener(
        "click",

        () => {


            loadHistoryPage();


        });


}