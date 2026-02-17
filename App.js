import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MovieList from "./components/MovieList";
// Import MovieDetails, AddEditMovie as needed

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MovieList />} />
        {/* <Route path="/movie/:id" element={<MovieDetails />} /> */}
        {/* <Route path="/add" element={<AddEditMovie />} /> */}
      </Routes>
    </Router>
  );
}
export default App;