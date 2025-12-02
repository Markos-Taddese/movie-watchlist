<?php
include 'database/db.php';

$id = $_POST['id'];

try {
    $stmt = $pdo->prepare("DELETE FROM watchlist WHERE id = ?");
    $stmt->execute([$id]);
    echo "success";
} catch(PDOException $e) {
    echo "error";
}
?>