import React from 'react';

const FavoriteGenres = () => {
  const genres = ["Rock", "Pop", "Hip Hop", "Jazz", "Electronic", "Indie", "Classical", "Reggae", "Country", "Metal", "R&B", "Blues"];

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-brand-bg font-body text-white">
      <header className="sticky top-0 z-10 flex h-20 items-center justify-between bg-brand-bg/80 px-4 backdrop-blur-sm">
        <div className="flex h-12 w-12 items-center justify-start">
          <button className="flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-3xl">arrow_back</span>
          </button>
        </div>
        <div className="flex-1 text-center">
          <h1 className="text-lg font-bold">Elige tus géneros</h1>
          <p className="text-sm text-white/70">Selecciona 3 o más</p>
        </div>
        <div className="w-12"></div>
      </header>
      <main className="flex-1 p-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {genres.map((genre) => (
            <div key={genre} className="relative aspect-square cursor-pointer overflow-hidden rounded-lg">
              <img src={`https://picsum.photos/200/200?random=${genre}`} alt={genre} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <p className="font-display text-lg font-bold">{genre}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer className="sticky bottom-0 bg-brand-bg/80 p-4 backdrop-blur-sm">
        <button className="h-14 w-full rounded-full bg-gradient-to-r from-brand-pink to-brand-purple text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-100">
          Continuar
        </button>
      </footer>
    </div>
  );
};

export default FavoriteGenres;
