const STATISTICS_API =
    "http://localhost:3000/api/statistics";


let userStatistics = null;



/*
========================
GET USER STATISTICS
========================
*/


async function getUserStatistics() {


    const user =
        window.currentUser;



    if (!user)
        return null;



    try {


        const response =
            await fetch(

                `${STATISTICS_API}/user/${user.id}`

            );



        const data =
            await response.json();



        if (!data.success)
            return null;



        userStatistics =
            data.data;



        return userStatistics;



    }
    catch (error) {

        console.log(
            error
        );

        return null;

    }


}




/*
========================
LOAD STATISTICS PAGE
========================
*/


async function loadStatisticsPage() {


    const stats =
        await getUserStatistics();



    if (!stats)
        return;



    const grid =
        document.getElementById(
            "booksGrid"
        );



    if (!grid)
        return;



    grid.innerHTML = `


    <div class="stat-card">


        <i class="fa-solid fa-book"></i>


        <h2>

        ${stats.readBooks || 0}

        </h2>


        <p>

        O'qilgan kitob

        </p>


    </div>



    <div class="stat-card">


        <i class="fa-solid fa-eye"></i>


        <h2>

        ${stats.views || 0}

        </h2>


        <p>

        Ko'rishlar

        </p>


    </div>



    <div class="stat-card">


        <i class="fa-solid fa-heart"></i>


        <h2>

        ${stats.favorites || 0}

        </h2>


        <p>

        Favorite

        </p>


    </div>



    <div class="stat-card">


        <i class="fa-solid fa-download"></i>


        <h2>

        ${stats.downloads || 0}

        </h2>


        <p>

        Yuklashlar

        </p>


    </div>


    `;


}





/*
========================
ADMIN DASHBOARD
========================
*/


async function getAdminStatistics() {


    try {


        const response =
            await fetch(

                `${STATISTICS_API}/dashboard`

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
TOP BOOKS
========================
*/


async function getTopBooks() {


    try {


        const response =
            await fetch(

                `${STATISTICS_API}/top-books`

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
RENDER TOP BOOKS
========================
*/


async function renderTopBooks() {


    const books =
        await getTopBooks();



    const box =
        document.getElementById(
            "booksGrid"
        );



    if (!box)
        return;



    box.innerHTML = "";



    books.forEach(book => {


        box.innerHTML += `


        <div class="book-card">


            <img

            class="book-cover"

            src="http://localhost:3000/uploads/covers/${book.cover_image}"

            >



            <div class="book-info">


                <h3>

                ${book.title}

                </h3>


                <p>

                👀 ${book.views}

                </p>


                <p>

                ⬇️ ${book.downloads}

                </p>



            </div>


        </div>


        `;


    });


}





/*
========================
STATISTICS BUTTON
========================
*/


const profileBtn =
    document.getElementById(
        "profileBtn"
    );



if (profileBtn) {


    profileBtn.addEventListener(

        "click",

        () => {


            loadStatisticsPage();


        }

    );


}