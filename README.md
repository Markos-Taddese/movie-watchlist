# Movie Watchlist App

A traditional PHP/jQuery monolithic application for tracking movies you want to watch.

## Features
- Search movies via OMDb API with real-time results
- Add/remove from personal watchlist with one click
- Filter watchlist by status (All/To Watch/Watched)
- Mark movies as watched/unwatched
- Real-time updates using jQuery AJAX
- MySQL database persistence with normalized schema

## Tech Stack
- **PHP** with server-side rendering (Vanilla PHP, no frameworks)
- **MySQL** with PDO prepared statements(via MySQL Workbench)
- **jQuery** for DOM manipulation and AJAX
- **XAMPP Apache** for PHP web server
- **Traditional LAMP stack architecture**

## Project Structure
```
movie-watchlist/
├── index.php              # Main application page
├── search.php            # OMDb API search handler
├── save_movie.php        # Save to watchlist
├── load_list.php         # Load watchlist with filtering
├── update_status.php     # Update watched status
├── remove.php           # Remove from watchlist
├── database/
│   └── db.php           # Database connection
├── config.php           # Configuration (API keys, DB credentials)
├── css/
│   └── style.css        # Custom styles
└── js/
    └── script.js        # jQuery interactions
```

## Local Development Setup
1. **Install XAMPP** and start Apache only
2. **Install MySQL Workbench** for database management
4. **Create database** in MySQL Workbench:
   ```sql
   CREATE DATABASE movie_watchlist;
   USE movie_watchlist;
   Run your SQL schema creation script to build the tables.
   ```
5. **Get OMDb API key** from [omdbapi.com](http://www.omdbapi.com/apikey.aspx)
6. **Create `config.php`**  Use the following template, substituting the **placeholder values** with the required local credentials (Note: These values are **NOT** committed to Git):
   ```php
   <?php
   $db_host = 'localhost';
   $db_name = 'movie_watchlist';
   $db_user = 'root';
   $db_pass = '';
   $omdb_api_key = 'your_api_key_here';
   ?>
   ```
7. **Place files** in `C:\xampp\htdocs\movie_watchlist\`
8. **Visit** `http://localhost/movie_watchlist/`

## Key Implementation Details
- **Monolithic architecture** with server-side rendering
- **Normalized database schema** (movies ↔ watchlist)
- **jQuery event delegation** for dynamic content
- **PDO prepared statements** for SQL security
- **AJAX-based UI updates** without page reloads

