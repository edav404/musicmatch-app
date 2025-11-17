import React from 'react';

const Events = () => {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col">
        <header className="sticky top-0 z-10 bg-background-dark/80 backdrop-blur-sm">
          <div className="flex items-center p-4">
            <div className="flex size-12 shrink-0 items-center justify-start">
              <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>arrow_back_ios_new</span>
            </div>
            <h1 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em]">Próximos Eventos</h1>
            <div className="flex w-12 items-center justify-end">
              <button className="flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-transparent">
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>search</span>
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1">
          <div className="flex gap-3 overflow-x-auto p-4 [-ms-scrollbar-style:none] [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden">
            <div className="flex h-10 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4">
              <span className="material-symbols-outlined text-[#F366FF]" style={{ fontSize: '20px' }}>location_on</span>
              <p className="text-sm font-medium leading-normal">Por Ubicación</p>
            </div>
            <div className="flex h-10 shrink-0 cursor-pointer items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4">
              <span className="material-symbols-outlined text-[#F366FF]" style={{ fontSize: '20px' }}>calendar_month</span>
              <p className="text-sm font-medium leading-normal">Por Fecha</p>
            </div>
          </div>
          <h2 className="golos-text px-4 pb-3 pt-5 text-2xl font-bold leading-tight tracking-[-0.015em]">Eventos recomendados para Ti</h2>
          <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden">
            <div className="flex items-stretch gap-4 px-4 pb-4">
              <div className="flex h-full min-w-72 flex-1 flex-col gap-4 overflow-hidden rounded-xl bg-[#2a2a2a] shadow-lg">
                <div className="w-full aspect-video bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("https://picsum.photos/300/150")' }}></div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-4 pt-0">
                  <div>
                    <h3 className="golos-text text-lg font-bold">Vibra Urbana Fest</h3>
                    <p className="text-sm font-normal leading-normal text-white/70">Anuel AA</p>
                  </div>
                  <button className="flex h-10 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#F366FF] to-[#8A2BE2] px-4 text-sm font-bold leading-normal tracking-[0.015em]">
                    <span className="truncate">Me Interesa</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Events;
