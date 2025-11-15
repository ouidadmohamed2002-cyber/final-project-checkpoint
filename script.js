// Theme toggle
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
});

// Movie data (sample)
const movies = [
  { title: "Inception", year: 2010, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXWnBnPN47nWvqWJAxw-vmchKc_2u1zkG6Bw&s" },
  { title: "The Matrix", year: 1999, img: "https://m.media-amazon.com/images/I/613ypTLZHsL._AC_UF350,350_QL50_.jpg" },
  { title: "Interstellar", year: 2014, img: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { title: "The Dark Knight", year: 2008, img: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg" }
];

// Create a reusable movie card
function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';

  const img = document.createElement('img');
  img.src = movie.img;
  img.alt = movie.title;

  const title = document.createElement('h3');
  title.textContent = movie.title;

  const year = document.createElement('p');
  year.textContent = `Year: ${movie.year}`;

  card.append(img, title, year);
  return card;
}

// Render movies
const gallery = document.getElementById('movie-gallery');
movies.forEach(movie => {
  gallery.appendChild(createMovieCard(movie));
});
