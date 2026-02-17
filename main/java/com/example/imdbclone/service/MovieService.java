package com.example.imdbclone.service;

import com.example.imdbclone.model.Movie;
import java.util.List;

public interface MovieService {
    Movie addMovie(Movie movie);
    List<Movie> getAllMovies();
    Movie getMovieById(Long id);
    List<Movie> searchMovies(String title, String genre, Integer year);
    Movie updateMovie(Long id, Movie movie);
    void deleteMovie(Long id);
}