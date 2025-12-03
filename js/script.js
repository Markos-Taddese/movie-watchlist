$(document).ready(function() {
    // initial load
    loadWatchlist();

    // Search form
    $('#searchForm').submit(function(e) {
        e.preventDefault();
        const searchTerm = $('#searchInput').val().trim();
        
        if (searchTerm.length < 2) {
            alert('Please enter at least 2 characters');
            return;
        }
        
        $('#searchResults').html('<p>Searching movies...</p>');
        
        $.ajax({
            url: 'search.php',
            type: 'GET', 
            data: { search: searchTerm },
            success: function(data) {
                $('#searchResults').html('<div class="movie-grid">' + data + '</div>');
            }
        });
    });
    
    // Add to watchlist
    $(document).on('click', '.add-watchlist', function() {
        const button = $(this);
        const card = button.closest('.movie-card');
        const imdbId = button.data('imdb');
        const title = card.find('.movie-title').text();
        const year = card.find('.movie-year').text(); 
        const poster = card.find('img').attr('src');
        
        $.ajax({
            url: 'save_movie.php',
            type: 'POST',
            dataType: 'json',
            data: { imdb_id: imdbId, title: title, year: year, poster: poster },
            success: function(response) {
                if (response.success) {
                    button.text('Added!').prop('disabled', true);
                    loadWatchlist();
                }
            }
        });
    });
    
    // Remove from watchlist
    $(document).on('click', '.remove-watchlist', function() {
        const button = $(this);
        const watchlistId = button.data('id');
        
        $.ajax({
            url: 'remove.php',
            type: 'POST',
            data: { id: watchlistId },
            success: function() {
                button.closest('.movie-card').remove();
                if ($('#watchlistContainer .movie-card').length === 0) {
                    $('#watchlistContainer').html('<p>Your watchlist is empty</p>');
                }
            }
        });
    });
    
    // Filter buttons
    $(document).on('click', '.filter-btn', function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        const filter = $(this).data('filter');
        loadWatchlist(filter);
    });
    
    // watched, mark
    $(document).on('click', '.mark-watched', function() {
        const button = $(this);
        const watchlistId = button.data('id');
        const newStatus = button.text().includes('✓') ? 'watchlist' : 'watched';
        
        $.ajax({
            url: 'update_status.php',
            type: 'POST',
            data: { id: watchlistId, status: newStatus },
            success: function() {
                const filter = $('.filter-btn.active').data('filter');
                loadWatchlist(filter);
            }
        });
    });
});

// load watchlist function (outside document.ready)
function loadWatchlist(filter = 'all') {
    $.ajax({
        url: 'load_list.php',
        type: 'GET',
        data: { filter: filter },
        success: function(data) {
            $('#watchlistContainer').html('<div class="movie-grid">' + data + '</div>');
        }
    });
}