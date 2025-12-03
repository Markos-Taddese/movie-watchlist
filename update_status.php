<?php
include 'database/db.php';

$id = $_POST['id'];
$status = $_POST['status'];

$stmt = $pdo->prepare("UPDATE watchlist SET status = ? WHERE id = ?");
$stmt->execute([$status, $id]);
echo "success";
?>