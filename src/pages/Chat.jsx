import React from 'react';

const Chat = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#181818] font-inter text-white">
      <header className="sticky top-0 z-10 flex h-20 items-center justify-between bg-brand-bg/80 px-4 backdrop-blur-sm">
        <button className="flex h-12 w-12 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">arrow_back</span>
        </button>
        <div className="flex items-center gap-4">
          <img src="https://picsum.photos/40/40" alt="User Avatar" className="w-10 h-10 rounded-full" />
          <h1 className="text-xl font-bold">Alex</h1>
        </div>
        <button className="flex h-12 w-12 items-center justify-center">
          <span className="material-symbols-outlined text-3xl">more_vert</span>
        </button>
      </header>
      <main className="flex-1 p-4">
        <div className="flex flex-col gap-4">
          <div className="flex justify-start">
            <div className="rounded-lg bg-white/10 p-3 max-w-xs">Hey! Vi que te gusta Muse.</div>
          </div>
          <div className="flex justify-end">
            <div className="rounded-lg bg-brand-purple p-3 max-w-xs">Si, son geniales!</div>
          </div>
        </div>
      </main>
      <footer className="sticky bottom-0 flex items-center bg-brand-bg/80 p-4 backdrop-blur-sm">
        <input type="text" placeholder="Escribe un mensaje..." className="flex-1 bg-white/10 rounded-full py-3 px-4 focus:outline-none" />
        <button className="p-3">
          <span className="material-symbols-outlined text-3xl">send</span>
        </button>
      </footer>
    </div>
  );
};

export default Chat;
