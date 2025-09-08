
export enum Genre {
    scifi = "Sci-Fi",
    comedy = "Comedy",
    romance = "Romance",
    fantasy = "Fantasy",
    action = "Action",
    horror = "Horror",
    drama = "Drama",
}

export type Movie = {
    id: number;
    title: String;
    genre: Genre;
    year: number;
    ratings: Array<number>;
    avgRating?: number;
}

export const sum = (numbers: number[]) => numbers.reduce((acc, i) => acc + i, 0);

export const calculateAverage = (ratings: number[]) => sum(ratings) / ratings.length;

export const filterByGenre = (genre: Genre) => (movies: Movie[]) => movies.filter((movie) => movie.genre == genre);

export const filterByYear = (minYear: number) => (movies: Movie[]) => movies.filter((movie) => movie.year >= minYear);

export const sortByRating = (movies: Movie[]) => movies.toSorted((a, b) => calculateAverage(b.ratings) - calculateAverage(a.ratings));

export const pipe = <T>(...functions: Function[]) => (arg: T) => functions.reduce((acc, fn) => fn(acc), arg);

export const compose = <T>(...functions: Function[]) => (arg: T) => functions.reduceRight((acc, fn) => fn(acc), arg);