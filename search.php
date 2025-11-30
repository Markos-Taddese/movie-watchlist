<?php
require_once 'config.php';
$api_key = $omdb_api_key;
$search = urlencode($_GET['search']);
$url = "http://www.omdbapi.com/?apikey=$api_key&s=$search";
$response = file_get_contents($url);
$data = json_decode($response, true);
if ($data['Response'] == 'True') {
    foreach ($data['Search'] as $movie) {
        $poster = ($movie['Poster'] != 'N/A') ? $movie['Poster'] : 'https://via.placeholder.com/300x450/333/fff?text=No+Poster';
        
        echo "
        <div class='movie-card'>
            <img src='{$poster}' alt='{$movie['Title']}'>
            <div class='movie-title'>{$movie['Title']}</div>
            <div class='movie-year'>{$movie['Year']}</div>
            <button class='add-watchlist' data-imdb='{$movie['imdbID']}'>Add to Watchlist</button>
        </div>
        ";
    }
} else {
    echo "<p>No movies found. Try another search!</p>";
}
?>