const FAVORITE_API = "http://localhost:3000/api/favorites";


let favoriteBooks = [];



/*
========================
ADD FAVORITE
========================
*/


async function addToFavorite(bookId) {


    const user =
        window.currentUser;



    if (!user) {

        alert(
            "Avval login qiling"
        );

        return;

    }



    try {


        const response =
            await fetch(

                `${FAVORITE_API}/create`,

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
                            bookId

                    })

                }

            );



        const data =
            await response.json();



        alert(
            data.message
        );



        loadFavorites();



    }
    catch (error) {

        console.log(error);

    }


}




/*
========================
REMOVE FAVORITE
========================
*/


async function removeFavorite(id) {


    try {


        const response =
            await fetch(

                `${FAVORITE_API}/delete/${id}`,

                {

                    method: "DELETE"

                }

            );



        const data =
            await response.json();



        alert(
            data.message
        );



        loadFavorites();



    }
    catch (error) {

        console.log(error);

    }


}




/*
========================
GET FAVORITES
========================
*/


async function getFavorites() {


    const user =
        window.currentUser;



    if (!user)
        return [];



    try {


        const response =
            await fetch(

                `${FAVORITE_API}/user/${user.id}`

            );



        const data =
            await response.json();



        if (!data.success)
            return [];



        favoriteBooks =
            data.data;



        return favoriteBooks;



    }
    catch (error) {

        console.log(error);

        return [];

    }


}




/*
========================
CHECK FAVORITE
========================
*/


async function checkFavorite(bookId) {


    const favorites =
        await getFavorites();



    return favorites.some(

        item =>

            item.book_id ==
            bookId

    );


}




/*
========================
LOAD FAVORITE PAGE
========================
*/


async function loadFavoritePage() {


    const list =
        document.getElementById(
            "booksGrid"
        );



    if (!list)
        return;



    const favorites =
        await getFavorites();



    list.innerHTML = "";



    if (favorites.length === 0) {


        list.innerHTML = `

        <div class="empty">

        ❤️
        <h3>
        Favorite bo'sh
        </h3>

        </div>

        `;


        return;

    }



    favorites.forEach(item => {


        const book =
            item.Book;



        list.innerHTML += `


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



        <button

        class="read-btn"

        onclick="readBook(${book.id})"

        >

        📖 O'qish

        </button>



        <button

        class="favorite-btn active"

        onclick="removeFavorite(${item.id})"

        >

        ❤️

        </button>


        </div>


        </div>


        `;



    });


}




/*
========================
FAVORITE BUTTON STATUS
========================
*/


async function updateFavoriteButtons() {


    const buttons =
        document.querySelectorAll(
            ".favorite-btn"
        );



    for (const btn of buttons) {


        const id =
            btn.dataset.id;



        if (
            await checkFavorite(id)
        ) {

            btn.classList.add(
                "active"
            );

        }


    }


}





/*
========================
NAV BUTTON
========================
*/


const favoriteBtn =
    document.getElementById(
        "favoriteBtn"
    );



if (favoriteBtn) {


    favoriteBtn.addEventListener(
        "click",

        () => {


            loadFavoritePage();


        });


}