<?php
include 'database/db.php';
$filter = $_GET['filter'] ?? 'all';

$sql = "SELECT movies.*, watchlist.id as watchlist_id, watchlist.status 
        FROM watchlist 
        JOIN movies ON watchlist.movie_id = movies.id";

if ($filter != 'all') {
    $sql .= " WHERE watchlist.status = ?";
}

$sql .= " ORDER BY watchlist.added_date DESC";

try {
    $stmt = $pdo->prepare($sql);
    if ($filter != 'all') {
        $stmt->execute([$filter]);
    } else {
        $stmt->execute();
    }
    
    $movies = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($movies)) {
        echo "<p>Your watchlist is empty. Add some movies!</p>";
    } else {
        foreach ($movies as $movie) {
            $poster = ($movie['poster_url'] != 'N/A') ? $movie['poster_url'] : 'https://via.placeholder.com/300x450/333/fff?text=No+Poster';
            echo "
            <div class='movie-card'>
                <img src='{$poster}' alt='{$movie['title']}'>
                <div class='movie-title'>{$movie['title']}</div>
                <div class='movie-year'>{$movie['year']}</div>
                <button class='mark-watched' data-id='{$movie['watchlist_id']}'>
                    " . ($movie['status'] == 'watched' ? '✓ Watched' : 'Mark as Watched') . "
                </button>
                <button class='remove-watchlist' data-id='{$movie['watchlist_id']}'>Remove</button>
            </div>
            ";
        }
    }
} catch(PDOException $e) {
    echo "<p>Error loading watchlist</p>";
}
?>