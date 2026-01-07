const API_KEY = "821a01c6";
let movieList = [];

function searchMovie() {
  const name = document.getElementById("movieName").value;

  if (name === "") {
    alert("Please enter movie name");
    return;
  }

  fetch("https://www.omdbapi.com/?apikey=" + API_KEY + "&s=" + name)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "False") {
        document.getElementById("msg").innerText = "No movie found";
        return;
      }

      document.getElementById("msg").innerText = "";
      movieList = data.Search;
      showMovies(movieList);
    });
}

function showMovies(list) {
  const div = document.getElementById("movies");
  div.innerHTML = "";

  list.forEach(movie => {
    const poster = movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Image";

    div.innerHTML += `
      <div class="card">
        <img src="${poster}">
        <h3>${movie.Title}</h3>
        <p>Year: ${movie.Year}</p>
      </div>
    `;
  });
}

function sortMovies() {
  movieList.sort((a, b) => b.Year - a.Year);
  showMovies(movieList);
}

