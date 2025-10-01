function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

const button = document.getElementById('changeColorButton');

button.addEventListener('click', () => {
    document.body.style.backgroundColor = getRandomColor();
});

const header = document.querySelector("header");
header.style.border = "5px solid #d6529b";

const createElementButton = document.getElementById("createElementButton");

createElementButton.addEventListener("click", () => {
    const newDiv = document.createElement("div");
    newDiv.classList.add("new-element");
    newDiv.textContent = "Curiozități despre Italia";

    const link = document.createElement("a");
    link.href = "https://www.libertatea.ro/lifestyle/curiozitati-despre-italia-ce-nu-stiai-despre-italia-4633965";
    link.textContent = "Citește mai mult aici!";
    link.target = "_blank";

    newDiv.appendChild(link);

    const createdSectionsContainer = document.getElementById("createdSections");
    createdSectionsContainer.appendChild(newDiv);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        alert("Ai apăsat Enter!");
        window.location.href = "roma.html";
    }
});

const inputText = document.getElementById("inputText");
inputText.addEventListener("input", () => {
    console.log(inputText.value);
});

const imageUrls = [
    "istockphoto-961393138-612x612 (1).jpg",
    "674785.webp",
    "italia-marele-tour-1krlx.jpg"
];

let currentIndex = 0;

function changeImage() {
    const imageElement = document.getElementById("rotatingImage");
    currentIndex = (currentIndex + 1) % imageUrls.length;
    imageElement.src = imageUrls[currentIndex];
}

function createImageDiv() {
    const container = document.getElementById("imageContainer");
    const imageElement = document.createElement("img");
    imageElement.id = "rotatingImage";
    imageElement.src = imageUrls[0];
    imageElement.alt = "Imagine rotativă";
    imageElement.style.width = "300px";
    imageElement.style.height = "200px";
    container.appendChild(imageElement);

    setTimeout(() => {
        setInterval(changeImage, 2000);
    }, 3000);
}

window.onload = createImageDiv;
