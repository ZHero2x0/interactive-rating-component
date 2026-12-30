const ratingCard = document.getElementById('rating-card');
const ratings = document.querySelectorAll('.ratings div');
const thankYouCard = document.getElementById('thank-you');
const button = document.querySelector('button');
const selectedText = document.querySelector('#selected span');

let selectedRating = null;

ratings.forEach((rating) => {
  rating.addEventListener('click', () => {
    selectedRating = rating.textContent;
    ratings.forEach((item) => {
      item.classList.remove('active');
    });
    rating.classList.add('active');
  });
});

button.addEventListener('click', () => {
  if (selectedRating !== null) {
    ratingCard.hidden = true;
    thankYouCard.hidden = false;
    selectedText.textContent = selectedRating;
  }
});
