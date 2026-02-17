package com.example.imdbclone.service;

import com.example.imdbclone.model.Movie;
import com.example.imdbclone.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MovieServiceImpl implements MovieService {

    @Autowired
    private MovieRepository movieRepository;

    // Implementation of methods...
}