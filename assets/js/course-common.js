/* =====================================================
   COURSE COMMON JS
   Universal Popup System
===================================================== */

function openEnroll(courseName) {
  const title = document.getElementById("popupCourseTitle");
  const courseInput = document.getElementById("popupCourseInput");
  const subjectInput = document.getElementById("popupSubject");
  const modal = document.getElementById("enrollModal");

  if (title) {
    title.innerText = "Enroll for " + courseName + " Course";
  }

  if (courseInput) {
    courseInput.value = courseName;
  }

  if (subjectInput) {
    subjectInput.value =
      "New Enrollment - " + courseName + " Course";
  }

  if (modal) {
    modal.style.display = "flex";
  }
}

function closeEnroll() {
  const modal = document.getElementById("enrollModal");
  if (modal) {
    modal.style.display = "none";
  }
}

window.addEventListener("click", function (e) {
  const modal = document.getElementById("enrollModal");
  if (modal && e.target === modal) {
    closeEnroll();
  }
});

function openWhatsApp(courseName) {
  const number = "919110886581"; // Your WhatsApp number

  const message =
    "Hi, I am interested in " + courseName + " Course. Please share details.";

  const url =
    "https://wa.me/" + number + "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}

