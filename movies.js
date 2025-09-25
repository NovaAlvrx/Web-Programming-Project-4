function Movie(title, duration, stars, rating, viewed) {
  this.title = title;
  this.duration = duration;
  this.stars = stars;
  this.rating = rating;
  this.viewed = viewed;
}

// Method to determine if the movie is a short film
Movie.prototype.isShortFilm = function () {
  return this.duration < 40; // Short film if duration is less than 40 minutes
};

// Method to determine if the movie is a critics' pick
Movie.prototype.criticsPick = function () {
  return this.rating > 4 && !this.viewed; // Critics' pick if rating is above 4 and not yet viewed
};

// Sample movies
const movies = [
    new Movie("Cars", 117, ["Owen Wilson", "Bonnie Hunt", "Paul Newman"], 4.1, true),
    new Movie("Toy Story", 81, ["Tom Hanks", "Tim Allen", "Don Rickles"], 4.5, false),
    new Movie("The Lion King", 88, ["Matthew Broderick", "Jeremy Irons", "James Earl Jones"], 4.7, true),
    new Movie("Bao", 8, ["Domee Shi", "Shirley Chen"], 4.9, false),
    new Movie("Paperman", 6, ["Jeffrey Wright", "Kelly Marie Tran"], 4.8, false),
    new Movie("Finding Nemo", 100, ["Albert Brooks", "Ellen DeGeneres", "Alexander Gould"], 4.6, true),
];

// Display movie information
movies.forEach((movie) => {
  console.log(`Title: ${movie.title}`);
  console.log(`Is Short Film: ${movie.isShortFilm() ? "Yes" : "No"}`);
  console.log(`Critics' Pick: ${movie.criticsPick() ? "Yes" : "No"}`);
});