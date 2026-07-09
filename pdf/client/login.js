const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

if(!window.Telegram.WebApp.initDataUnsafe.user){

    console.log(
    "Browser mode"
    );

}


const API = "http://localhost:3000/api";


let currentUser = null;



/*
========================
TELEGRAM LOGIN
========================
*/


async function telegramLogin() {


    try {


        const telegramUser =
            tg.initDataUnsafe?.user;



        if (!telegramUser) {

            console.log(
                "Telegram user topilmadi"
            );

            return null;

        }



        const response =
            await fetch(

                `${API}/auth/login`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },


                    body: JSON.stringify({

                        telegram_id:
                            telegramUser.id,


                        first_name:
                            telegramUser.first_name || "",


                        last_name:
                            telegramUser.last_name || "",


                        username:
                            telegramUser.username || ""

                    })

                }

            );



        const data =
            await response.json();



        if (!data.success) {


            console.log(
                data.message
            );


            return null;


        }



        currentUser =
            data.data;



        window.currentUser =
            currentUser;



        localStorage.setItem(

            "telegramUser",

            JSON.stringify(
                currentUser
            )

        );



        updateProfile();



        return currentUser;



    }
    catch (error) {


        console.log(
            "Login error:",
            error
        );


    }


}





/*
========================
UPDATE PROFILE UI
========================
*/


function updateProfile() {


    const name =
        document.getElementById(
            "userName"
        );



    const avatar =
        document.getElementById(
            "userAvatar"
        );



    if (!currentUser)
        return;



    if (name) {

        name.innerText =
            currentUser.first_name ||
            "User";

    }



    if (avatar) {


        avatar.src =

            `https://ui-avatars.com/api/?name=${currentUser.first_name}`;


    }


}





/*
========================
CHECK ADMIN
========================
*/


function isAdmin() {


    if (!currentUser)
        return false;



    return currentUser.is_admin === true;


}





/*
========================
GET USER
========================
*/


function getUser() {


    return currentUser;


}





/*
========================
AUTO LOGIN
========================
*/


document.addEventListener(

    "DOMContentLoaded",

    async () => {


        const saved =
            localStorage.getItem(
                "telegramUser"
            );



        if (saved) {


            currentUser =
                JSON.parse(saved);



            window.currentUser =
                currentUser;



            updateProfile();



        }
        else {


            await telegramLogin();


        }


    });