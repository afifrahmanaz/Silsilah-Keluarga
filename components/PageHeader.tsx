import React from 'react';

export default function PageHeader() {
    return (
        <header className="relative z-[100] w-full pt-8 pb-14 px-6 md:px-12 lg:px-20 bg-sepia-light dark:bg-[#1a160e] border-b border-primary/40 shadow-vintage pointer-events-auto">
            <div className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-6 mb-10 w-full max-w-7xl mx-auto z-10">
                <nav className="hidden md:flex items-center gap-8 lg:gap-12">
                    <a className="text-[17px] font-display font-medium italic text-primary border-b border-primary pb-0.5 transition-colors tracking-wide" href="/">Beranda</a>
                </nav>
                <div className="relative w-full md:w-72 lg:w-80 z-50 group">
                    <div className="relative transition-all duration-300">
                        <div className="relative flex items-center w-full h-10 rounded-sm bg-[#FDFBF7] dark:bg-black/30 border border-primary/50 shadow-sm hover:border-primary hover:shadow-md transition-all">
                            <div className="absolute left-3 text-primary flex items-center justify-center">
                                <span className="material-symbols-outlined text-[20px] opacity-80">search</span>
                            </div>
                            <input className="w-full h-full bg-transparent border-none focus:ring-0 text-ink-dark dark:text-[#f3efe8] placeholder:text-ink-light/50 dark:placeholder:text-[#958250]/70 pl-10 pr-4 text-sm font-body rounded-sm" placeholder="Cari leluhur..." type="text" defaultValue="Wijaya" />
                        </div>
                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#FDFBF7] dark:bg-[#2c2619] rounded-sm shadow-vintage border border-primary/30 overflow-hidden animation-fade-in origin-top scale-100 opacity-100 z-50 hidden group-hover:block hover:block">
                            <div className="px-4 py-2 bg-[#F6F1E3] dark:bg-[#322b1e] border-b border-primary/20">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-dark">Hasil Pencarian</p>
                            </div>
                            <div className="px-4 py-8 text-center text-ink-light italic text-xs">
                                Belum ada data pencarian.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mt-4 relative z-40 pointer-events-auto">
                <h1 className="text-6xl md:text-8xl font-display font-normal text-ink-dark dark:text-primary tracking-tight leading-none mb-3 drop-shadow-sm">
                    Keluarga Besar <span className="text-primary-dark/90 italic font-medium ml-1">Wijaya</span>
                </h1>
                <p className="text-lg md:text-2xl font-body italic text-ink-light dark:text-[#a8a293] mb-8 relative inline-block px-10 tracking-wide">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-primary/60"></span>
                    Silsilah &amp; Sejarah Keluarga
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-primary/60"></span>
                </p>
                <div className="flex items-center justify-center w-full max-w-md mb-8 opacity-80 text-primary">
                    <svg className="w-full max-w-[280px]" fill="none" height="24" viewBox="0 0 300 24" width="300" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 12H110" stroke="currentColor" strokeLinecap="square" strokeWidth="1"></path>
                        <path d="M110 12C105 12 100 8 100 8" stroke="currentColor" strokeWidth="1"></path>
                        <path d="M110 12C105 12 100 16 100 16" stroke="currentColor" strokeWidth="1"></path>
                        <path d="M150 4L154 9L160 12L154 15L150 20L146 15L140 12L146 9L150 4Z" fill="#8C7335" fillOpacity="0.3" stroke="currentColor" strokeWidth="1"></path>
                        <circle cx="150" cy="12" fill="currentColor" r="2.5"></circle>
                        <path d="M190 12H300" stroke="currentColor" strokeLinecap="square" strokeWidth="1"></path>
                        <path d="M190 12C195 12 200 8 200 8" stroke="currentColor" strokeWidth="1"></path>
                        <path d="M190 12C195 12 200 16 200 16" stroke="currentColor" strokeWidth="1"></path>
                    </svg>
                </div>
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-display">
                    <a className="group relative px-2 py-1" href="/silsilah">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Silsilah</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </a>
                    <span className="text-primary/40">•</span>
                    <a className="group relative px-2 py-1" href="/sejarah">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Sejarah</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </a>
                    <span className="text-primary/40">•</span>
                    <a className="group relative px-2 py-1" href="/galeri">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Arsip Foto</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </a>
                    <span className="text-primary/40">•</span>
                    <a className="group relative px-2 py-1" href="/kalender">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Kalender</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </a>
                </div>
            </div>
        </header>
    );
}
