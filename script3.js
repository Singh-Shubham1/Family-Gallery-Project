// Images Array
const images = [
    "didi.jpeg",
    "Mummy.jpeg",
    "papa.jpeg",
    "shubham.jpeg",
    "family.jpeg"
];

// Family Member Information
const familyMembers = [
    {
        name: "Didi",
        age: "23 Years"
    },
    {
        name: "Mummy",
        age: "49 Years"
    },
    {
        name: "Papa",
        age: "52 Years"
    },
    {
        name: "Shubham",
        age: "21 Years"
    },
    {
        name: "Family",
        age: "Together Forever ❤️"
    }
];

let currentIndex = 0;

// Elements
const image = document.getElementById("carouselImage");
const dots = document.querySelectorAll(".dot");
const thumbs = document.querySelectorAll(".thumb");

const current = document.getElementById("current");
const total = document.getElementById("total");
const progressBar = document.getElementById("progressBar");

const memberName =
document.getElementById("memberName");

const memberAge =
document.getElementById("memberAge");

// Total Images
total.textContent = images.length;

// Update Gallery
function updateGallery(){

    image.src = images[currentIndex];

    current.textContent =
    currentIndex + 1;

    progressBar.style.width =
    ((currentIndex + 1) / images.length) * 100 + "%";

    memberName.innerHTML =
    familyMembers[currentIndex].name;

    memberAge.innerHTML =
    "Age: " +
    familyMembers[currentIndex].age;

    dots.forEach(dot =>
        dot.classList.remove("active"));

    dots[currentIndex]
        .classList.add("active");

    thumbs.forEach(thumb =>
        thumb.classList.remove("active-thumb"));

    thumbs[currentIndex]
        .classList.add("active-thumb");
}

// Next Button
document.querySelector(".next")
.addEventListener("click",()=>{

    currentIndex =
    (currentIndex + 1) %
    images.length;

    updateGallery();

});

// Previous Button
document.querySelector(".prev")
.addEventListener("click",()=>{

    currentIndex =
    (currentIndex - 1 + images.length)
    % images.length;

    updateGallery();

});

// Thumbnail Click
thumbs.forEach((thumb,index)=>{

    thumb.addEventListener("click",()=>{

        currentIndex = index;

        updateGallery();

    });

});

// Auto Slide (7 Seconds)
setInterval(()=>{

    currentIndex =
    (currentIndex + 1)
    % images.length;

    updateGallery();

},7000);

// Keyboard Navigation
document.addEventListener("keydown",(e)=>{

    if(e.key === "ArrowRight"){

        currentIndex =
        (currentIndex + 1)
        % images.length;

        updateGallery();
    }

    if(e.key === "ArrowLeft"){

        currentIndex =
        (currentIndex - 1 + images.length)
        % images.length;

        updateGallery();
    }

});

// Fullscreen Button
document.getElementById("fullscreenBtn")
.addEventListener("click",()=>{

    image.requestFullscreen();

});

// Favorite Button
document.getElementById("favoriteBtn")
.addEventListener("click",()=>{

    document.getElementById("message")
    .innerHTML =
    "✅ Added To Favorites Successfully";

});

// Dark Mode
const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(
        document.body.classList.contains("dark")
    ){

        themeBtn.innerHTML = "☀️";

    }else{

        themeBtn.innerHTML = "🌙";
    }

});

// Age Calculator
document.getElementById("calculateAge")
.addEventListener("click",()=>{

    const dob =
    document.getElementById("dob").value;

    if(!dob){

        document.getElementById("ageResult")
        .innerHTML =
        "Please select your date of birth";

        return;
    }

    const birthDate =
    new Date(dob);

    const today =
    new Date();

    let age =
    today.getFullYear() -
    birthDate.getFullYear();

    const monthDiff =
    today.getMonth() -
    birthDate.getMonth();

    if(
        monthDiff < 0 ||
        (
            monthDiff === 0 &&
            today.getDate() <
            birthDate.getDate()
        )
    ){
        age--;
    }

    document.getElementById("ageResult")
    .innerHTML =
    `🎉 Your Age is ${age} Years`;

});

// Age Predictor API (Agify API)
document.getElementById("predictAge")
.addEventListener("click", async ()=>{

    const name =
    document.getElementById("nameInput")
    .value;

    if(!name){

        document.getElementById("apiResult")
        .innerHTML =
        "Please enter a name";

        return;
    }

    try{

        document.getElementById("apiResult")
        .innerHTML =
        "Predicting Age...";

        const response =
        await fetch(
        `https://api.agify.io/?name=${name}`
        );

        const data =
        await response.json();

        document.getElementById("apiResult")
        .innerHTML =
        `🎂 Predicted Age of <b>${data.name}</b>
        is <b>${data.age}</b> years`;

    }

    catch(error){

        document.getElementById("apiResult")
        .innerHTML =
        "Unable to fetch age prediction";

    }

});

// Initialize Gallery
updateGallery();