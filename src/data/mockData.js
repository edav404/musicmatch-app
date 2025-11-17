export const songs = [
  { id: 1, title: 'Starlight', artist: 'Muse', album: 'Black Holes and Revelations', genre: 'Alternative Rock', year: 2006, cover: 'https://picsum.photos/400/400' },
  { id: 2, title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', genre: 'Rock', year: 1975, cover: 'https://picsum.photos/400/400' },
  { id: 3, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', genre: 'Synth-pop', year: 2020, cover: 'https://picsum.photos/400/400' },
];

export const genres = ["Rock", "Pop", "Hip Hop", "Jazz", "Electronic", "Indie", "Classical", "Reggae", "Country", "Metal", "R&B", "Blues"];

export const users = [
  { id: 1, name: 'Alex', email: 'alex@example.com', password: 'password', favoriteGenres: ['Rock', 'Indie', 'Electronic'] },
  { id: 2, name: 'Maria', email: 'maria@example.com', password: 'password', favoriteGenres: ['Pop', 'R&B', 'Hip Hop'] },
];

export const conversations = [
  { id: 1, userId: 1, messages: [{ sender: 'Alex', text: 'Hey!' }, { sender: 'You', text: 'Hi!' }] },
  { id: 2, userId: 2, messages: [{ sender: 'Maria', text: 'Hola!' }, { sender: 'You', text: 'Que tal?' }] },
];

export const events = [
  { id: 1, name: 'Vibra Urbana Fest', artist: 'Anuel AA', date: '2025-12-10', location: 'Miami, FL', image: 'https://picsum.photos/300/150' },
  { id: 2, name: 'Cosmic Gate Live', artist: 'Cosmic Gate', date: '2025-12-15', location: 'New York, NY', image: 'https://picsum.photos/300/150' },
];
