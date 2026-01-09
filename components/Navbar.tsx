
import Link from 'next/link';

export default function Navbar() {
    return (
        <header className="relative w-full pt-8 pb-14 px-6 md:px-12 lg:px-20 bg-sepia-light dark:bg-[#1a160e] border-b border-primary/40 shadow-vintage">
            <div className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-6 mb-10 w-full max-w-7xl mx-auto z-10">
                <nav className="hidden md:flex items-center gap-8 lg:gap-12">
                    <Link className="text-[17px] font-display font-medium italic text-ink-dark dark:text-[#f3efe8]/90 hover:text-primary transition-colors tracking-wide border-b border-transparent hover:border-primary/50 pb-0.5" href="/">Beranda</Link>
                </nav>
                <div className="relative w-full md:w-72 lg:w-80 z-50 group">
                    <div className="relative transition-all duration-300">
                        <div className="relative flex items-center w-full h-10 rounded-sm bg-[#FDFBF7] dark:bg-black/30 border border-primary/50 shadow-sm hover:border-primary hover:shadow-md transition-all">
                            <div className="absolute left-3 text-primary flex items-center justify-center">
                                <span className="material-symbols-outlined text-[20px] opacity-80">search</span>
                            </div>
                            <input className="w-full h-full bg-transparent border-none focus:ring-0 text-ink-dark dark:text-[#f3efe8] placeholder:text-ink-light/50 dark:placeholder:text-[#958250]/70 pl-10 pr-4 text-sm font-body rounded-sm" placeholder="Cari leluhur..." type="text" defaultValue="Azam Toha" />
                        </div>
                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#FDFBF7] dark:bg-[#2c2619] rounded-sm shadow-vintage border border-primary/30 overflow-hidden animation-fade-in origin-top scale-100 opacity-100 z-50 hidden group-hover:block hover:block">
                            <div className="px-4 py-2 bg-[#F6F1E3] dark:bg-[#322b1e] border-b border-primary/20">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-dark">Hasil Pencarian</p>
                            </div>
                            <a className="flex items-center gap-3 px-4 py-3 hover:bg-[#F0EAD6] dark:hover:bg-[#362f22] transition-colors group/item border-b border-primary/10 last:border-0" href="#">
                                <div className="bg-center bg-no-repeat bg-cover rounded-sm h-10 w-10 shrink-0 border border-primary/30 shadow-sm sepia-[.4]" data-alt="Sepia toned portrait of an elderly man in a suit" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAdLPVIS6WQl-tFpQEEJR6VJu0nr5EQYCA3uJ67UFbU3dvmdBKrOEMIsADupsGMYKhf_NETntH2KosRuqpleBaYBdMJ6q4Jn4_D1RxGBmVb3jlordTz5n83shuXa68taMKAV4xxpYhzLfh6tX-18Hn8W0njX0CeO6mLCwJz829Z9IiHTwZle98g6kNv0Jhq3CTq_mfS_P5375fxvyM9Zahtl--blPBclc1JoBLGAGVd7UNfOkflmdw5805rP0_VmdQPv1i5Zxa9NlU")' }}>
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <p className="text-ink-dark dark:text-[#f3efe8] text-sm font-display font-bold truncate group-hover/item:text-primary-dark">Budi Azam Toha</p>
                                    <p className="text-ink-light text-xs truncate italic font-serif">1945 - 2010 • Kakek Buyut</p>
                                </div>
                            </a>
                            <a className="flex items-center gap-3 px-4 py-3 hover:bg-[#F0EAD6] dark:hover:bg-[#362f22] transition-colors group/item border-b border-primary/10 last:border-0" href="#">
                                <div className="bg-center bg-no-repeat bg-cover rounded-sm h-10 w-10 shrink-0 border border-primary/30 shadow-sm sepia-[.4]" data-alt="Black and white photo of a smiling woman in traditional dress" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfbTq7lfSQsrgP96aSLZ5TwAvZ6snEFQ6tflrlJZboEOOHMr3m_y40oMUIfzxuozRtRnmdBDY0hhDpqD7306goSdf9ujfEwoxFYJQW7l113RMfTXdwZ51-gdTKx4BYSCYeSEAqNS-T0tec6gHRJr-9wwM_TdZtLBy-EXHsOfgjSzPLPA76UIVf_ydG_Tnf0u_0SJNGsK8Z5QGENU82icA-YLUJpY8TtTSEegpJClD4Gv8pSswLdERK1DZpKz4CkjQUt2EjpUtIRjE")' }}>
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <p className="text-ink-dark dark:text-[#f3efe8] text-sm font-display font-bold truncate group-hover/item:text-primary-dark">Sarah Azam Toha</p>
                                    <p className="text-ink-light text-xs truncate italic font-serif">1978 - Sekarang • Generasi ke-3</p>
                                </div>
                            </a>
                            <div className="bg-[#F6F1E3] dark:bg-[#362f22] px-4 py-2.5 text-center border-t border-primary/20">
                                <span className="text-xs font-bold text-primary-dark cursor-pointer hover:underline tracking-wide uppercase">Lihat semua 12 hasil</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto mt-4 relative z-10">
                <h1 className="text-4xl md:text-8xl font-display font-normal text-ink-dark dark:text-primary tracking-tight leading-none mb-3 drop-shadow-sm">
                    <Link href="/">
                        Keluarga Besar <br /> <span className="text-primary-dark/90 italic font-medium ml-1">Azam Toha</span>
                    </Link>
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
                <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-x-4 md:gap-x-8 gap-y-3 font-display w-full md:w-auto">
                    <Link className="group relative px-2 py-1 text-center" href="/silsilah">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Silsilah</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </Link>
                    <span className="hidden md:inline text-primary/40">•</span>
                    <Link className="group relative px-2 py-1 text-center" href="/sejarah">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Sejarah</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </Link>
                    <span className="hidden md:inline text-primary/40">•</span>
                    <Link className="group relative px-2 py-1 text-center" href="/galeri">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Arsip Foto</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </Link>
                    <span className="hidden md:inline text-primary/40">•</span>
                    <Link className="group relative px-2 py-1 text-center" href="/kalender">
                        <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Kalender</span>
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                    </Link>
                </div>
            </div>
        </header>
    );
}
