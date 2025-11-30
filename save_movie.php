<?php
header('Content-Type: application/json');

include 'database/db.php';

$imdb_id = $_POST['imdb_id'];
$title = $_POST['title']; 
$year = $_POST['year'];
$poster = $_POST['poster'];

try {
    // insert or ignore movie
    $stmt = $pdo->prepare("INSERT IGNORE INTO movies (imdb_id, title, year, poster_url) VALUES (?, ?, ?, ?)");
    $stmt->execute([$imdb_id, $title, $year, $poster]);
    
    // get movie ID
    $movie_id = $pdo->lastInsertId();
    if ($movie_id == 0) {
        $stmt = $pdo->prepare("SELECT id FROM movies WHERE imdb_id = ?");
        $stmt->execute([$imdb_id]);
        $movie_id = $stmt->fetchColumn();
    }
    
    // add to watchlist
    $stmt = $pdo->prepare("INSERT INTO watchlist (movie_id) VALUES (?)");
    $stmt->execute([$movie_id]);
    
    echo json_encode(['success' => true]);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>