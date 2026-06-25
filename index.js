// https://www.omdbapi.com/?apikey=eeebfb83&s=good
const moviesHTML = document.querySelector(".movies__list");

async function renderMovies(sort) {
  const users = await fetch("https://www.omdbapi.com/?apikey=eeebfb83&s=good");
  const usersData = await users.json();
  const movies = usersData.Search;
  
  if (sort === 'A_TO_Z') {
    movies.sort((a, b) => a.Title.localeCompare(b.Title))
}
else if (sort === 'Z_TO_A') {
    movies.sort((a, b) => b.Title.localeCompare(a.Title))
}

if (sort === 'NEWEST_TO_OLDEST') {
movies.sort((a, b) =>{
    const yearA = parseInt(a.Year, 10)
    const yearB = parseInt(b.Year, 10)
    return yearB - yearA
})
}

if (sort === 'OLDEST_TO_NEWEST') {
movies.sort((a, b) =>{
    const yearA = parseInt(a.Year, 10)
    const yearB = parseInt(b.Year, 10)
    return yearA - yearB
})
}



  moviesHTML.innerHTML = movies
    .map(
      (movie) => `<div class="movie">
        <figure class="movies__img--wrapper">
            <img class="movie__img" src="${movie.Poster}" alt="">
        </figure>
        <div class="movie__title">${movie.Title}</div>
        <div class="movie__year">${movie.Year}</div>
    </div>`,
    )
    .join("");
}

function sortMovies(event) {
   renderMovies(event.target.value)
}


setTimeout(() => {
renderMovies();
})

const moviesSearch = document.getElementById("moviesSearch");

moviesSearch.addEventListener("keyup", e => {
    const currentValue = e.target.value.toLowerCase();

    const movies = document.querySelectorAll(".movie");

    movies.forEach(movie => {
        const titleElement = movie.querySelector(".movie__title");


        let title = "";

        if (titleElement && titleElement.textContent) {
            title = titleElement.textContent;
        }


        title = String(title).toLowerCase();


        if (title.indexOf(currentValue) !== -1) {
            movie.style.display = "block";
        } else {
            movie.style.display = "none";
        }
    });
});