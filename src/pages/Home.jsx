import React from 'react';

const Home = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-brand-bg font-body text-white">
      <header className="sticky top-0 z-10 flex h-20 items-center justify-between bg-brand-bg/80 px-4 backdrop-blur-sm">
        <button className="flex h-12 w-12 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
        <h1 className="text-xl font-bold">Discover</h1>
        <button className="flex h-12 w-12 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">notifications</span>
        </button>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center p-4">
        <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden rounded-2xl bg-gray-800">
          <img src="https://picsum.photos/400/600" alt="Album Art" className="w-full h-full object-cover" />
          <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
            <h2 className="text-3xl font-bold">Song Title</h2>
            <p className="text-lg">Artist Name</p>
          </div>
        </div>
        <div className="flex w-full max-w-sm justify-around mt-8">
          <button className="p-4 rounded-full bg-white/10">
            <span className="material-symbols-outlined text-4xl">close</span>
          </button>
          <button className="p-4 rounded-full bg-white/10">
            <span className="material-symbols-outlined text-4xl text-brand-pink">favorite</span>
          </button>
        </div>
      </main>
      <footer className="sticky bottom-0 flex justify-around bg-brand-bg/80 p-2 backdrop-blur-sm">
        <button className="p-4"><span className="material-symbols-outlined text-3xl">home</span></button>
        <button className="p-4"><span className="material-symbols-outlined text-3xl">search</span></button>
        <button className="p-4"><span className="material-symbols-outlined text-3xl">chat_bubble</span></button>
        <button className="p-4"><span className="material-symbols-outlined text-3xl">person</span></button>
      </footer>
    </div>
  );
};

export default Home;
