const addButton = document.getElementById("addButton");
const inputElement = document.getElementById("inputElement");
const listElement = document.getElementById("listElement");

function saveListToLocalStorage() {
    const listItems = document.querySelectorAll(".list-item");
    const itemsArray = [];
    listItems.forEach(item => {
        itemsArray.push(item.textContent);
    });
    localStorage.setItem("myList", JSON.stringify(itemsArray));
}

function loadListFromLocalStorage() {
    const savedList = localStorage.getItem("myList");
    if (savedList) {
        const itemsArray = JSON.parse(savedList);
        itemsArray.forEach(itemText => {
            const newItem = document.createElement("li");
            newItem.classList.add("list-item");
            newItem.textContent = itemText;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Șterge";
            deleteButton.addEventListener("click", () => {
                newItem.remove();
                saveListToLocalStorage();
            });

            newItem.appendChild(deleteButton);
            listElement.appendChild(newItem);
        });
    }
}

window.addEventListener("load", loadListFromLocalStorage);

document.getElementById("submitDates").addEventListener("click", () => {
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;

    if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);

        if (start < end) {
            const vacationPeriod = calculatePeriod(start, end);
            document.getElementById("vacationPeriod").textContent = `Vacanța ta este programată între ${start.toDateString()} și ${end.toDateString()} (Durata: ${vacationPeriod} zile).`;
        } else {
            document.getElementById("vacationPeriod").textContent = "Data de început trebuie să fie înaintea datei de sfârșit!";
        }
    } else {
        document.getElementById("vacationPeriod").textContent = "Te rugăm să selectezi atât data de început cât și data de sfârșit!";
    }
});

function calculatePeriod(start, end) {
    const oneDay = 24 * 60 * 60 * 1000;
    const diffInTime = end - start;
    return Math.round(diffInTime / oneDay);
}

document.querySelectorAll("nav a").forEach(item => {
    item.addEventListener("click", (event) => {
        event.stopPropagation();
        item.classList.toggle("active");
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const changeStyleBtn = document.getElementById("changeStyleBtn");

    if (changeStyleBtn) {
        console.log("Butonul a fost găsit!");
        changeStyleBtn.addEventListener("click", () => {
            console.log("Butonul a fost apăsat.");
            document.body.style.backgroundColor = "green";
        });
    } else {
        console.log("Butonul nu a fost găsit.");
    }
});

const form = document.getElementById("form");
form.addEventListener("submit", (event) => {
    const email = document.getElementById("email").value;
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(email)) {
        event.preventDefault();
        alert("Email invalid!");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const errorMessage = document.getElementById("errorMessage");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = document.getElementById("usernameInput").value;
        const password = document.getElementById("passwordInput").value;

        fetch('users.json')
            .then(response => response.json())
            .then(users => {
                const user = users.find(u => u.username === username && u.password === password);

                if (user) {
                    localStorage.setItem("loggedInUser", username);
                    window.location.href = "programeaza.html";
                } else {
                    errorMessage.style.display = "block";
                }
            })
            .catch(error => {
                console.error("Eroare la încărcarea fișierului JSON:", error);
                errorMessage.innerText = "Eroare la încărcarea datelor de autentificare!";
                errorMessage.style.display = "block";
            });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signupForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const successMessage = document.getElementById("successMessage");

    const nameRegex = /^[a-zA-Z\s]+$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^\d{10}$/;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let isValid = true;

        if (!nameRegex.test(nameInput.value)) {
            nameError.textContent = "Numele trebuie să conțină doar litere și spații.";
            isValid = false;
        } else {
            nameError.textContent = "";
        }

        if (!emailRegex.test(emailInput.value)) {
            emailError.textContent = "Introduceți o adresă de email validă.";
            isValid = false;
        } else {
            emailError.textContent = "gresit";
        }

        if (!phoneRegex.test(phoneInput.value)) {
            phoneError.textContent = "Numărul de telefon trebuie să aibă exact 10 cifre.";
            isValid = false;
        } else {
            phoneError.textContent = "";
        }

        if (isValid) {
            successMessage.textContent = "Formular trimis cu succes!";
            form.reset();
        } else {
            successMessage.textContent = "";
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("functionalInputsForm");
    const resultsDiv = document.getElementById("results");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const age = document.getElementById("age").value;
        const guests = document.getElementById("guests").value;
        const gender = document.querySelector("input[name='gender']:checked").value || "Neselectat";
        const interests = Array.from(document.querySelectorAll("input[name='interests']:checked"))
            .map(checkbox => checkbox.value);
        const country = document.getElementById("country").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !age || !guests || gender === "Neselectat" || !country || !message) {
            alert("Te rog să completezi toate câmpurile!");
            return;
        }

        resultsDiv.innerHTML = `
            <h3>Rezultatele tale:</h3>
            <p><strong>Nume:</strong> ${name}</p>
            <p><strong>Vârstă:</strong> ${age}</p>
            <p><strong>Număr de invitați:</strong> ${guests}</p>
            <p><strong>Gen:</strong> ${gender}</p>
            <p><strong>Interese:</strong> ${interests.length > 0 ? interests.join(", ") : "Nicio opțiune selectată"}</p>
            <p><strong>Țara preferată:</strong> ${country}</p>
            <p><strong>Mesaj:</strong> ${message}</p>
        `;
    });
});

document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("usernameInput").value;
    const password = document.getElementById("passwordInput").value;

    try {
        const response = await fetch("users.json");
        const users = await response.json();

        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
            window.location.href = "Programeaza.html";
        } else {
            document.getElementById("errorMessage").style.display = "block";
        }
    } catch (error) {
        console.error("Eroare la încărcarea fișierului JSON:", error);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const randomBox = document.getElementById("randomBox");
    const changePropertiesButton = document.getElementById("changePropertiesButton");

    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    function getRandomValue(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    changePropertiesButton.addEventListener("click", () => {
        const randomWidth = getRandomValue(50, 200);
        const randomHeight = getRandomValue(50, 200);
        const randomTop = getRandomValue(0, 200);
        const randomLeft = getRandomValue(0, 200);
        const randomColor = getRandomColor();

        randomBox.style.width = `${randomWidth}px`;
        randomBox.style.height = `${randomHeight}px`;
        randomBox.style.backgroundColor = randomColor;
        randomBox.style.position = "absolute";
        randomBox.style.top = `${randomTop}px`;
        randomBox.style.left = `${randomLeft}px`;
    });
});

function addItem() {
    const itemInput = document.getElementById('itemInput');
    const itemValue = itemInput.value;

    if (itemValue.trim() === "") {
        alert("Te rog să introduci un text!");
        return;
    }

    let items = JSON.parse(localStorage.getItem('items')) || [];
    items.push(itemValue);
    localStorage.setItem('items', JSON.stringify(items));

    displayItems();
    itemInput.value = '';
}

function deleteItem(index) {
    let items = JSON.parse(localStorage.getItem('items')) || [];
    items.splice(index, 1);
    localStorage.setItem('items', JSON.stringify(items));
    displayItems();
}

function displayItems() {
    const itemList = document.getElementById('itemList');
    itemList.innerHTML = '';

    let items = JSON.parse(localStorage.getItem('items')) || [];

    items.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Șterge';
        deleteButton.onclick = () => deleteItem(index);

        li.appendChild(deleteButton);
        itemList.appendChild(li);
    });
}

displayItems();
