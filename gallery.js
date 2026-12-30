const photos = Array.from(document.querySelectorAll('.gallery-item img'));
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCount = document.getElementById('lb-count');
let current = 0;

function show(i) {
  current = (i + photos.length) % photos.length;
  lbImg.src = photos[current].src;
  lbImg.alt = photos[current].alt;
  lbCount.textContent = (current + 1) + ' / ' + photos.length;
}

function openBox(i) {
  show(i);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

photos.forEach(function (img, i) {
  img.addEventListener('click', function () { openBox(i); });
});

document.getElementById('lb-close').addEventListener('click', closeBox);
document.getElementById('lb-prev').addEventListener('click', function () { show(current - 1); });
document.getElementById('lb-next').addEventListener('click', function () { show(current + 1); });

lightbox.addEventListener('click', function (e) {
  if (e.target === lightbox) closeBox();
});

document.addEventListener('keydown', function (e) {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeBox();
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});