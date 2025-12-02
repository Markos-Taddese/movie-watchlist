$(document).ready(function() {
    loadWatchlist();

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
            },
            error: function() {
                $('#searchResults').html('<p>Error searching movies. Please try again.</p>');
            }
        });
    });
    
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
            data: {
                imdb_id: imdbId,
                title: title, 
                year: year,
                poster: poster
            },
            success: function(response) {
                console.log('Response:', response);
                if (response.success) {
                    button.text('Added!').prop('disabled', true);
                    loadWatchlist(); //refresh
                } else {
                    alert('Error: ' + response.error);
                }
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error:', error);
                alert('Network error saving movie');
            }
        });
    });
    
    $(document).on('click', '.remove-watchlist', function() {
        const button = $(this);
        const watchlistId = button.data('id');
        
        $.ajax({
            url: 'remove.php',
            type: 'POST',
            data: { id: watchlistId },
            success: function() {
                button.closest('.movie-card').remove();
                // If no movies left, show message
                if ($('#watchlistContainer .movie-card').length === 0) {
                    $('#watchlistContainer').html('<p>Your watchlist is empty. Add some movies!</p>');
                }
            }
        });
    });
});


function loadWatchlist() {
    $.ajax({
        url: 'load_list.php',
        type: 'GET',
        success: function(data) {
            $('#watchlistContainer').html('<div class="movie-grid">' + data + '</div>');
        }
    });
}