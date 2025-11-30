$(document).ready(function() {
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
    
    // add to watchlist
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
});