import { Movie, Genre, calculateAverage, pipe, filterByGenre, filterByYear, sortByRating } from "./movie";


const movies: Movie[] = [
{ id: 1, title: "Inception", genre: Genre.scifi, year: 2010, ratings: [1, 8, 1, 7, 8] },
{ id: 2, title: "The Matrix", genre: Genre.scifi, year: 1999, ratings: [9, 9, 8, 9, 8] },
{ id: 3, title: "Titanic", genre: Genre.romance, year: 1997, ratings: [7, 8, 6, 7, 8] },
{ id: 4, title: "Avatar", genre: Genre.scifi, year: 2009, ratings: [8, 7, 8, 9, 7] }
];

movies.forEach((movie) => movie.avgRating = calculateAverage(movie.ratings));

const foo = pipe<Movie[]>(filterByGenre(Genre.scifi), filterByYear(1999), sortByRating);

console.log(foo(movies));