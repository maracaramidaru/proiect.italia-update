

    // Canvas
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');
    setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = getRandomColor();
        ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 50 + Math.random() * 100, 50 + Math.random() * 100);
    }, 1000);

    // SVG - modificarea culorii aleatorii
    const svgCircle = document.querySelector('circle');
    setInterval(() => {
        svgCircle.setAttribute('fill', getRandomColor());
    }, 2000);

    // Funcție pentru generarea culorii aleatorii
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    //login

// Verifică sesiunea la încărcarea paginii
document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname;

    // Verificăm dacă utilizatorul e logat
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (currentPage.includes("login.html")) {
        const loginButton = document.getElementById("loginButton");
        const welcomeMessage = document.getElementById("welcomeMessage");
        const logoutButton = document.getElementById("logoutButton");

        if (loggedInUser) {
            document.getElementById("username").innerText = loggedInUser;
            loginButton.style.display = "none";
            welcomeMessage.style.display = "block";
        }

        loginButton.addEventListener("click", () => {
            window.location.href = "index.html";
        });

        logoutButton.addEventListener("click", () => {
            localStorage.removeItem("loggedInUser");
            window.location.reload();
        });
    }

    if (currentPage.includes("login.html")) {
        const loginForm = document.getElementById("loginForm");
        const errorMessage = document.getElementById("errorMessage");

        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const username = document.getElementById("usernameInput").value;
            const password = document.getElementById("passwordInput").value;

            // Cerere AJAX pentru preluarea utilizatorilor
            try {
                const response = await fetch("data.json");
                const users = await response.json();

                const user = data.find(
                    (u) => u.username === username && u.password === password
                );

                if (user) {
                    localStorage.setItem("loggedInUser", username);
                    window.location.href = "index.html";
                } else {
                    errorMessage.style.display = "block";
                }
            } catch (error) {
                console.error("Eroare la încărcarea utilizatorilor:", error);
            }
        });
    }
});


