-- Database Schema for MusicMatch

-- Users Table
CREATE TABLE Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Genres Table
CREATE TABLE Genres (
    genre_id INT PRIMARY KEY AUTO_INCREMENT,
    genre_name VARCHAR(255) UNIQUE NOT NULL
);

-- User_Favorite_Genres Table (Many-to-Many)
CREATE TABLE User_Favorite_Genres (
    user_id INT,
    genre_id INT,
    PRIMARY KEY (user_id, genre_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (genre_id) REFERENCES Genres(genre_id)
);

-- Songs Table
CREATE TABLE Songs (
    song_id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    artist VARCHAR(255) NOT NULL,
    album VARCHAR(255),
    genre_id INT,
    release_year INT,
    cover_image_url VARCHAR(255),
    FOREIGN KEY (genre_id) REFERENCES Genres(genre_id)
);

-- Swipes Table
CREATE TABLE Swipes (
    swipe_id INT PRIMARY KEY AUTO_INCREMENT,
    swiper_user_id INT,
    swiped_song_id INT,
    liked BOOLEAN NOT NULL,
    swipe_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (swiper_user_id) REFERENCES Users(user_id),
    FOREIGN KEY (swiped_song_id) REFERENCES Songs(song_id)
);

-- Matches Table
CREATE TABLE Matches (
    match_id INT PRIMARY KEY AUTO_INCREMENT,
    user1_id INT,
    user2_id INT,
    song_id INT,
    match_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user1_id) REFERENCES Users(user_id),
    FOREIGN KEY (user2_id) REFERENCES Users(user_id),
    FOREIGN KEY (song_id) REFERENCES Songs(song_id)
);

-- Chat_Messages Table
CREATE TABLE Chat_Messages (
    message_id INT PRIMARY KEY AUTO_INCREMENT,
    match_id INT,
    sender_id INT,
    message_text TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (match_id) REFERENCES Matches(match_id),
    FOREIGN KEY (sender_id) REFERENCES Users(user_id)
);

-- Events Table
CREATE TABLE Events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    event_name VARCHAR(255) NOT NULL,
    artist_name VARCHAR(255),
    event_date DATE,
    location VARCHAR(255),
    image_url VARCHAR(255)
);

-- User_Interested_Events Table
CREATE TABLE User_Interested_Events (
    user_id INT,
    event_id INT,
    PRIMARY KEY (user_id, event_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (event_id) REFERENCES Events(event_id)
);

-- Sample Inserts
INSERT INTO Users (name, email, password_hash) VALUES ('Alex', 'alex@example.com', 'hashed_password');
INSERT INTO Genres (genre_name) VALUES ('Alternative Rock'), ('Pop'), ('Hip Hop');
INSERT INTO Songs (title, artist, album, genre_id, release_year, cover_image_url) VALUES ('Starlight', 'Muse', 'Black Holes and Revelations', 1, 2006, 'http://example.com/cover.jpg');
INSERT INTO Events (event_name, artist_name, event_date, location, image_url) VALUES ('Vibra Urbana Fest', 'Anuel AA', '2025-12-10', 'Miami, FL', 'http://example.com/event.jpg');
