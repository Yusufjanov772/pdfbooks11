const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

const API = "http://localhost:3000/api";

let currentUser = null;

/* ======================
DOM
====================== */

const pages = document.querySelectorAll(".page");

const sidebarItems = document.querySelectorAll(".sidebar li");

const bookModal = document.getElementById("bookModal");

const addBookBtn = document.getElementById("addBookBtn");

const adminName = document.getElementById("adminName");

const adminAvatar = document.getElementById("adminAvatar");

const totalBooks = document.getElementById("totalBooks");

const totalUsers = document.getElementById("totalUsers");

const totalDownloads = document.getElementById("totalDownloads");

const totalViews = document.getElementById("totalViews");

/* ======================
INIT
====================== */

document.addEventListener("DOMContentLoaded", async () => {

    await loginAdmin();

    setupSidebar();

    setupModal();

    await loadDashboard();

});

/* ======================
LOGIN
====================== */

async function loginAdmin() {

    try {

        const telegramUser = tg.initDataUnsafe?.user;

        if (!telegramUser) {
            alert("Telegram user topilmadi");
            return;
        }

        const response = await fetch(
            `${API}/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    telegram_id: telegramUser.id,
                    first_name: telegramUser.first_name,
                    last_name: telegramUser.last_name,
                    username: telegramUser.username
                })
            }
        );

        const data = await response.json();

        if (!data.success) {
            alert("Login error");
            return;
        }

        currentUser = data.data;

        adminName.textContent =
            currentUser.first_name || "Admin";

        adminAvatar.src =
            `https://ui-avatars.com/api/?name=${currentUser.first_name}`;

        if (!currentUser.is_admin) {

            alert("Siz admin emassiz");

            window.location.href = "/";

            return;
        }

    } catch (error) {

        console.log(error);

    }

}

/* ======================
SIDEBAR
====================== */

function setupSidebar() {

    sidebarItems.forEach(item => {

        item.addEventListener("click", () => {

            sidebarItems.forEach(li => {
                li.classList.remove("active");
            });

            item.classList.add("active");

            const page =
                item.getAttribute("data-page");

            showPage(page);

        });

    });

}

function showPage(pageName) {

    pages.forEach(page => {

        page.classList.remove("active");

    });

    const currentPage =
        document.getElementById(
            `${pageName}Page`
        );

    if (currentPage) {

        currentPage.classList.add("active");

    }

}

/* ======================
MODAL
====================== */

function setupModal() {

    if (addBookBtn) {

        addBookBtn.addEventListener(
            "click",
            () => {

                bookModal.classList.add(
                    "active"
                );

            }
        );

    }

    window.addEventListener(
        "click",
        (e) => {

            if (
                e.target === bookModal
            ) {

                bookModal.classList.remove(
                    "active"
                );

            }

        }
    );

}

/* ======================
DASHBOARD
====================== */

async function loadDashboard() {

    try {

        const response =
            await fetch(
                `${API}/statistics/dashboard`,
                {
                    headers: {
                        "telegram-id":
                            currentUser.telegram_id
                    }
                }
            );

        const data =
            await response.json();

        if (!data.success) return;

        totalBooks.textContent =
            data.data.totalBooks;

        totalUsers.textContent =
            data.data.totalUsers;

        totalDownloads.textContent =
            data.data.totalDownloads;

        totalViews.textContent =
            data.data.totalViews;

    } catch (error) {

        console.log(error);

    }

}

/* ======================
HELPERS
====================== */

function showLoader() {

    document.body.insertAdjacentHTML(
        "beforeend",
        `
        <div class="loader"></div>
        `
    );

}

function hideLoader() {

    const loader =
        document.querySelector(".loader");

    if (loader) {

        loader.remove();

    }

}

function notify(message) {

    alert(message);

}
/* ===========================
BOOKS
=========================== */

async function loadBooks() {

    try {

        showLoader();

        const response = await fetch(`${API}/books/getAll`);

        const data = await response.json();

        hideLoader();

        if (!data.success) return;

        renderBooks(data.data);

    } catch (error) {

        hideLoader();

        console.log(error);

    }

}

function renderBooks(books) {

    const table = document.getElementById("booksTable");

    table.innerHTML = "";

    books.forEach(book => {

        table.innerHTML += `
            <tr>

                <td>${book.id}</td>

                <td>
                    <img
                        src="/uploads/covers/${book.cover_image}"
                    >
                </td>

                <td>${book.title}</td>

                <td>${book.author}</td>

                <td>
                    ${book.Category ? book.Category.name : "-"}
                </td>

                <td>

                    <button
                        class="edit-btn"
                        onclick="editBook(${book.id})">

                        Edit

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteBook(${book.id})">

                        Delete

                    </button>

                </td>

            </tr>
        `;

    });

}

/* ===========================
CREATE BOOK
=========================== */

const bookForm =
    document.getElementById("bookForm");

bookForm.addEventListener(
    "submit",
    createBook
);

async function createBook(e) {

    e.preventDefault();

    const formData = new FormData();

    formData.append(
        "title",
        document.getElementById("title").value
    );

    formData.append(
        "author",
        document.getElementById("author").value
    );

    formData.append(
        "description",
        document.getElementById("description").value
    );

    formData.append(
        "pages",
        document.getElementById("pages").value
    );

    formData.append(
        "language",
        document.getElementById("language").value
    );

    formData.append(
        "category_id",
        document.getElementById("category").value
    );

    formData.append(
        "cover",
        document.getElementById("cover").files[0]
    );

    formData.append(
        "pdf",
        document.getElementById("pdf").files[0]
    );

    try {

        showLoader();

        const response =
            await fetch(
                `${API}/books/create`,
                {
                    method: "POST",
                    body: formData
                }
            );

        const data =
            await response.json();

        hideLoader();

        notify(data.message);

        bookModal.classList.remove(
            "active"
        );

        bookForm.reset();

        loadBooks();

    } catch (error) {

        hideLoader();

        console.log(error);

    }

}

/* ===========================
DELETE BOOK
=========================== */

async function deleteBook(id) {

    const confirmDelete =
        confirm("Delete this book?");

    if (!confirmDelete) return;

    try {

        const response =
            await fetch(
                `${API}/books/delete/${id}`,
                {
                    method: "DELETE"
                }
            );

        const data =
            await response.json();

        notify(data.message);

        loadBooks();

    } catch (error) {

        console.log(error);

    }

}

function editBook(id) {

    notify(
        "Edit module Part 3 da yoziladi"
    );

}

/* ===========================
CATEGORY
=========================== */

async function loadCategories() {

    try {

        const response =
            await fetch(
                `${API}/categories/getAll`
            );

        const data =
            await response.json();

        if (!data.success) return;

        renderCategorySelect(
            data.data
        );

        renderCategories(
            data.data
        );

    } catch (error) {

        console.log(error);

    }

}

function renderCategorySelect(
    categories
) {

    const select =
        document.getElementById(
            "category"
        );

    select.innerHTML = "";

    categories.forEach(cat => {

        select.innerHTML += `
            <option
                value="${cat.id}">
                ${cat.name}
            </option>
        `;

    });

}

function renderCategories(
    categories
) {

    const list =
        document.getElementById(
            "categoriesList"
        );

    list.innerHTML = "";

    categories.forEach(cat => {

        list.innerHTML += `

            <div class="category-card">

                <h3>
                    ${cat.name}
                </h3>

                <button
                    onclick="deleteCategory(${cat.id})">

                    Delete

                </button>

            </div>

        `;

    });

}

async function deleteCategory(id) {

    const ok =
        confirm(
            "Delete category?"
        );

    if (!ok) return;

    try {

        const response =
            await fetch(
                `${API}/categories/delete/${id}`,
                {
                    method: "DELETE"
                }
            );

        const data =
            await response.json();

        notify(
            data.message
        );

        loadCategories();

    } catch (error) {

        console.log(error);

    }

}

/* ===========================
INIT
=========================== */

loadBooks();

loadCategories();
/* ==========================================
                USERS
========================================== */

async function loadUsers() {

    try {

        showLoader();

        const response = await fetch(`${API}/users/getAll`);

        const data = await response.json();

        hideLoader();

        if (!data.success) return;

        renderUsers(data.data);

    } catch (error) {

        hideLoader();

        console.log(error);

    }

}

function renderUsers(users) {

    const table = document.getElementById("usersTable");

    table.innerHTML = "";

    users.forEach(user => {

        table.innerHTML += `

            <tr>

                <td>${user.id}</td>

                <td>
                    ${user.first_name || ""}
                    ${user.last_name || ""}
                </td>

                <td>
                    ${user.username || "-"}
                </td>

                <td>
                    ${user.telegram_id}
                </td>

            </tr>

        `;

    });

}

/* ==========================================
                FAVORITES
========================================== */

async function loadFavorites() {

    try {

        const response = await fetch(
            `${API}/favorites/getAll`
        );

        const data = await response.json();

        if (!data.success) return;

        renderFavorites(data.data);

    } catch (error) {

        console.log(error);

    }

}

function renderFavorites(favorites) {

    const list =
        document.getElementById("favoritesList");

    list.innerHTML = "";

    favorites.forEach(item => {

        list.innerHTML += `

        <div class="favorite-card">

            <img
            src="/uploads/covers/${item.Book.cover_image}"
            >

            <h3>
                ${item.Book.title}
            </h3>

            <p>

                ${item.User.first_name}

            </p>

        </div>

        `;

    });

}

/* ==========================================
            READING HISTORY
========================================== */

async function loadHistory() {

    try {

        const response = await fetch(
            `${API}/reading-history/getAll`
        );

        const data = await response.json();

        if (!data.success) return;

        renderHistory(data.data);

    } catch (error) {

        console.log(error);

    }

}

function renderHistory(history) {

    const list =
        document.getElementById("historyList");

    list.innerHTML = "";

    history.forEach(item => {

        list.innerHTML += `

        <div class="history-card">

            <img
            src="/uploads/covers/${item.Book.cover_image}"
            >

            <h3>

                ${item.Book.title}

            </h3>

            <p>

                ${item.User.first_name}

            </p>

            <p>

                Last page :
                ${item.last_page}

            </p>

        </div>

        `;

    });

}

/* ==========================================
        PAGE CHANGE EVENTS
========================================== */

sidebarItems.forEach(item => {

    item.addEventListener("click", () => {

        const page =
            item.dataset.page;

        switch (page) {

            case "books":

                loadBooks();

                break;

            case "categories":

                loadCategories();

                break;

            case "users":

                loadUsers();

                break;

            case "favorites":

                loadFavorites();

                break;

            case "history":

                loadHistory();

                break;

            case "dashboard":

                loadDashboard();

                break;

        }

    });

});
/* ==========================================
                EDIT BOOK
========================================== */

let editingBookId = null;

async function editBook(id) {

    try {

        const response = await fetch(`${API}/books/getById/${id}`);

        const data = await response.json();

        if (!data.success) {
            notify(data.message);
            return;
        }

        const book = data.data;

        editingBookId = id;

        document.getElementById("title").value = book.title;
        document.getElementById("author").value = book.author;
        document.getElementById("description").value = book.description || "";
        document.getElementById("pages").value = book.pages || "";
        document.getElementById("language").value = book.language || "";
        document.getElementById("category").value = book.category_id;

        bookModal.classList.add("active");

    } catch (error) {

        console.log(error);

    }

}

async function updateBook(formData) {

    try {

        const response = await fetch(

            `${API}/books/update/${editingBookId}`,

            {
                method: "PUT",
                body: formData
            }

        );

        const data = await response.json();

        notify(data.message);

        editingBookId = null;

        bookModal.classList.remove("active");

        bookForm.reset();

        loadBooks();

    } catch (error) {

        console.log(error);

    }

}

/* ==========================================
            SEARCH BOOK
========================================== */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", async function () {

        const value = this.value.trim();

        if (value === "") {

            loadBooks();

            return;

        }

        try {

            const response = await fetch(

                `${API}/books/search/${value}`

            );

            const data = await response.json();

            if (!data.success) return;

            renderBooks(data.data);

        } catch (error) {

            console.log(error);

        }

    });

}

/* ==========================================
                STATISTICS
========================================== */

async function loadStatistics() {

    try {

        const response = await fetch(

            `${API}/statistics/dashboard`

        );

        const data = await response.json();

        if (!data.success) return;

        drawChart(data.data);

    } catch (error) {

        console.log(error);

    }

}

let statisticsChart = null;

function drawChart(data) {

    const ctx =
        document
            .getElementById("statisticsChart")
            .getContext("2d");

    if (statisticsChart) {

        statisticsChart.destroy();

    }

    statisticsChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [

                "Books",

                "Users",

                "Downloads",

                "Views"

            ],

            datasets: [

                {

                    label: "Statistics",

                    data: [

                        data.totalBooks,

                        data.totalUsers,

                        data.totalDownloads,

                        data.totalViews

                    ]

                }

            ]

        }

    });

}

/* ==========================================
                LOGOUT
========================================== */

function logout() {

    if (!confirm("Logout?")) return;

    localStorage.clear();

    tg.close();

}

/* ==========================================
                TOAST
========================================== */

function notify(message) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 2500);

}

/* ==========================================
                INIT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadDashboard();

    loadBooks();

    loadCategories();

    loadUsers();

    loadFavorites();

    loadHistory();

    loadStatistics();

});