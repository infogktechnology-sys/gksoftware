

function gkstoriesGoToPage(pageNumber) {
  const viewport = document.querySelector(".gkstories-viewport");
  const track = document.getElementById("gkstoriesTrack");

  const width = viewport.clientWidth;
  track.style.transform = `translateX(-${(pageNumber - 1) * width}px)`;
}

let gkstoriesCurrentPage = 0;

function gkstoriesGoToPage(pageIndex){
  const track = document.querySelector(".gkstories-track");
  const pages = document.querySelectorAll(".gkstories-page");

  if(!track || !pages.length) return;

  if(pageIndex < 0) pageIndex = 0;
  if(pageIndex >= pages.length) pageIndex = pages.length - 1;

  gkstoriesCurrentPage = pageIndex;
  track.style.transform = `translateX(-${pageIndex * 100}%)`;
}

function gkstoriesOpenStory(pageIndex, title){
  document.getElementById("storyTitle").textContent = title;
  gkstoriesGoToPage(pageIndex);
}

speechSynthesis.getVoices().forEach(v => console.log(v.lang, v.name));

    /* ===== CONTENT PAGE MUSIC FUNCTIONS ===== */

// function playStoryMusic(){
//   const music = document.getElementById("storyMusic");
//   music.volume = 0.4;
//   music.currentTime = 0;
//   music.play().catch(()=>{});

//   setTimeout(() => {
//     music.pause();
//   }, 10000);
//   document.querySelector(".open-book").addEventListener("click", playStoryMusic);
// }

function nextPage(){
  playChime();
  goToNextPage();   // your existing page change function
}


/* run after page loads */
// window.addEventListener("load", gkstoriesAutoPaginate);


function openWhatsApp(topic) {
  const phoneNumber = "919742234527";

  const message = `ನಮಸ್ಕಾರ, "ನನ್ನೊಳಗಿನ ಕಥೆಗಳು" ಬಗ್ಗೆ ನಿಮ್ಮ ಅಭಿಪ್ರಾಯವನ್ನು ತಿಳಿದುಕೊಳ್ಳಲು ಬಯಸುತ್ತೇನೆ, ದಯವಿಟ್ಟು ಪ್ರತಿಕ್ರಿಯಿಸಿ. Hello, I would like to know your opinion about "My Stories", please respond.`;

  const url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}



const gkpoemsTrack = document.getElementById("gkpoemsTrack");
const gkpoemsPages = document.querySelectorAll(".gkpoems-page");

let gkpoemsIndex = 0;


function gkpoemsUpdate() {
  const page = document.querySelector(".gkpoems-page");
  const width = page.offsetWidth;
  gkpoemsTrack.style.transform = `translateX(-${gkpoemsIndex * width}px)`;
}

function gkpoemsNext() {
  if (gkpoemsIndex < gkpoemsPages.length - 1) {
    gkpoemsIndex++;
    gkpoemsUpdate();
  }
}

function gkpoemsPrev() {
  if (gkpoemsIndex > 0) {
    gkpoemsIndex--;
    gkpoemsUpdate();
  }
}

function gkpoemsGoToPage(page) {
  if (page >= 0 && page < gkpoemsPages.length) {
    gkpoemsIndex = page;
    gkpoemsUpdate();
  }
}

/* Responsive resize */
window.addEventListener("resize", gkpoemsUpdate);


/* ===== CONTACT ACTIONS POEM BOOK ===== */

  window.openWhatsApp = function (topic) {
    const phoneNumber = "919742234527";
    const message = `Hello, I would like to talk to you contact me ${topic}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  window.openEnroll = function () {
    const email = "kodaginaganesh@gmail.com";
    const subject = "Comment about My Story";
    const body = "Hello, I would like to share my thoughts about your stories.";
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  /* ===== POEM BOOK NAVIGATION ===== */

