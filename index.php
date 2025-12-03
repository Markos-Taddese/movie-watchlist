<!DOCTYPE html>
<html>
<head>
    <title>Movie Watchlist</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <h1> My Movie Watchlist</h1>
        
      
        <div class="search-section">
            <h3>Search Movies</h3>
            <form id="searchForm">
                <input type="text" id="searchInput" placeholder="Search for movies..." required>
                <button type="submit">Search</button>
            </form>
        </div>

      
        <div class="results-section">
            <h3>Search Results</h3>
            <div id="searchResults">
                <p>Search for movies to see results here...</p>
            </div>
        </div>

        <div class="watchlist-section">
            <h3>My Watchlist</h3>
            <div id="watchlistContainer">
                <p> watchlist </p>
            </div>
        </div>
        <div class="filter-section">
    <h4>Filter Watchlist:</h4>
    <button class="filter-btn active" data-filter="all">All</button>
    <button class="filter-btn" data-filter="watchlist">To Watch</button>
    <button class="filter-btn" data-filter="watched">Watched</button>
    
</div>
    </div>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script>
$(document).ready(function() {
    // dynammcally load script after the page is is ready
    $.getScript('js/script.js');
});
</script>
</body>
</html>