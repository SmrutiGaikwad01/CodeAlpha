const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const filterButtons = document.querySelectorAll(".filters button");

let currentIndex = 0;


function openLightbox(index) {
  currentIndex = index;
  lightbox.classList.add("show");
  lightboxImg.src = images[currentIndex].src;
}


function closeLightbox() {
  lightbox.classList.remove("show");
}


function changeImage(step) {
  currentIndex = (currentIndex + step + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
}


function filterImages(category) {
  images.forEach(img => {
    img.style.display =
      category === "all" || img.classList.contains(category)
        ? "block"
        : "none";
  });

 
  filterButtons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
}


document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("show")) return;

  if (e.key === "ArrowRight") changeImage(1);
  if (e.key === "ArrowLeft") changeImage(-1);
  if (e.key === "Escape") closeLightbox();
});
