import Image from 'next/image';
import CalendarSection from '../components/CalendarSection';

export default function Home() {
    return (
        <>
            <header className="relative w-full pt-8 pb-14 px-6 md:px-12 lg:px-20 bg-sepia-light dark:bg-[#1a160e] border-b border-primary/40 shadow-vintage">
                <div className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-6 mb-10 w-full max-w-7xl mx-auto z-10">
                    <nav className="hidden md:flex items-center gap-8 lg:gap-12">
                        <a className="text-[17px] font-display font-medium italic text-ink-dark dark:text-[#f3efe8]/90 hover:text-primary transition-colors tracking-wide border-b border-transparent hover:border-primary/50 pb-0.5" href="#">Beranda</a>
                        <a className="text-[17px] font-display font-medium italic text-ink-dark dark:text-[#f3efe8]/90 hover:text-primary transition-colors tracking-wide border-b border-transparent hover:border-primary/50 pb-0.5" href="#">Galeri</a>
                        <a className="text-[17px] font-display font-medium italic text-primary border-b border-primary pb-0.5 transition-colors tracking-wide" href="#kalender">Kalender</a>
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
                                <a className="flex items-center gap-3 px-4 py-3 hover:bg-[#F0EAD6] dark:hover:bg-[#362f22] transition-colors group/item border-b border-primary/10 last:border-0" href="#">
                                    <div className="bg-center bg-no-repeat bg-cover rounded-sm h-10 w-10 shrink-0 border border-primary/30 shadow-sm sepia-[.4]" data-alt="Sepia toned portrait of an elderly man in a suit" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAdLPVIS6WQl-tFpQEEJR6VJu0nr5EQYCA3uJ67UFbU3dvmdBKrOEMIsADupsGMYKhf_NETntH2KosRuqpleBaYBdMJ6q4Jn4_D1RxGBmVb3jlordTz5n83shuXa68taMKAV4xxpYhzLfh6tX-18Hn8W0njX0CeO6mLCwJz829Z9IiHTwZle98g6kNv0Jhq3CTq_mfS_P5375fxvyM9Zahtl--blPBclc1JoBLGAGVd7UNfOkflmdw5805rP0_VmdQPv1i5Zxa9NlU")' }}>
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <p className="text-ink-dark dark:text-[#f3efe8] text-sm font-display font-bold truncate group-hover/item:text-primary-dark">Budi Wijaya</p>
                                        <p className="text-ink-light text-xs truncate italic font-serif">1945 - 2010 • Kakek Buyut</p>
                                    </div>
                                </a>
                                <a className="flex items-center gap-3 px-4 py-3 hover:bg-[#F0EAD6] dark:hover:bg-[#362f22] transition-colors group/item border-b border-primary/10 last:border-0" href="#">
                                    <div className="bg-center bg-no-repeat bg-cover rounded-sm h-10 w-10 shrink-0 border border-primary/30 shadow-sm sepia-[.4]" data-alt="Black and white photo of a smiling woman in traditional dress" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfbTq7lfSQsrgP96aSLZ5TwAvZ6snEFQ6tflrlJZboEOOHMr3m_y40oMUIfzxuozRtRnmdBDY0hhDpqD7306goSdf9ujfEwoxFYJQW7l113RMfTXdwZ51-gdTKx4BYSCYeSEAqNS-T0tec6gHRJr-9wwM_TdZtLBy-EXHsOfgjSzPLPA76UIVf_ydG_Tnf0u_0SJNGsK8Z5QGENU82icA-YLUJpY8TtTSEegpJClD4Gv8pSswLdERK1DZpKz4CkjQUt2EjpUtIRjE")' }}>
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <p className="text-ink-dark dark:text-[#f3efe8] text-sm font-display font-bold truncate group-hover/item:text-primary-dark">Sarah Wijaya</p>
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
                        <a className="group relative px-2 py-1" href="#">
                            <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Silsilah</span>
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                        </a>
                        <span className="text-primary/40">•</span>
                        <a className="group relative px-2 py-1" href="#">
                            <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Sejarah</span>
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                        </a>
                        <span className="text-primary/40">•</span>
                        <a className="group relative px-2 py-1" href="#">
                            <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Arsip Foto</span>
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                        </a>
                        <span className="text-primary/40">•</span>
                        <a className="group relative px-2 py-1" href="#">
                            <span className="text-sm uppercase tracking-[0.2em] text-ink-dark dark:text-[#f3efe8] font-bold opacity-80 group-hover:opacity-100 transition-opacity">Kalender</span>
                            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-primary-dark transition-all duration-500 ease-out group-hover:w-full"></span>
                        </a>
                    </div>
                </div>
            </header>
            <main className="flex-grow w-full max-w-7xl mx-auto px-6 md:px-12 py-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                    <div className="bg-[#FDFBF7] dark:bg-[#211c11] p-6 md:p-8 rounded-lg border border-primary/20 shadow-vintage relative overflow-hidden group h-full">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
                        <div className="flex items-center gap-4 mb-8 border-b border-primary/10 pb-4">
                            <div className="p-2 rounded-full bg-sepia-medium/50 dark:bg-primary/10 border border-primary/10">
                                <span className="material-symbols-outlined text-3xl text-primary">event_note</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-dark dark:text-[#f3efe8]">Pengumuman Kegiatan</h2>
                        </div>
                        <div className="space-y-6">
                            <div className="flex gap-5 items-start group/item">
                                <div className="flex-shrink-0 w-16 h-16 bg-sepia-medium/40 dark:bg-black/20 border border-primary/30 rounded-sm flex flex-col items-center justify-center text-primary-dark shadow-sm">
                                    <span className="text-[10px] uppercase font-bold tracking-widest pt-1 opacity-70">Jan</span>
                                    <span className="text-2xl font-display font-bold leading-none pb-1">10</span>
                                    <span className="text-[10px] opacity-70">2026</span>
                                </div>
                                <div className="flex-grow pt-0.5">
                                    <h3 className="font-display font-bold text-lg text-ink-dark dark:text-[#f3efe8] group-hover/item:text-primary transition-colors leading-snug">Arisan Keluarga Besar</h3>
                                    <p className="text-sm font-body text-ink-light dark:text-[#a8a293] mt-1.5 italic leading-relaxed">
                                        Di kediaman Bapak Ujang, Jakarta Selatan. Diharapkan kehadiran seluruh anggota keluarga.
                                    </p>
                                    <div className="mt-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary/80">
                                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                                        09:00 WIB
                                    </div>
                                </div>
                            </div>
                            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent my-2"></div>
                            <div className="flex gap-5 items-start group/item">
                                <div className="flex-shrink-0 w-16 h-16 bg-sepia-medium/40 dark:bg-black/20 border border-primary/30 rounded-sm flex flex-col items-center justify-center text-primary-dark shadow-sm">
                                    <span className="text-[10px] uppercase font-bold tracking-widest pt-1 opacity-70">Mar</span>
                                    <span className="text-2xl font-display font-bold leading-none pb-1">15</span>
                                    <span className="text-[10px] opacity-70">2026</span>
                                </div>
                                <div className="flex-grow pt-0.5">
                                    <h3 className="font-display font-bold text-lg text-ink-dark dark:text-[#f3efe8] group-hover/item:text-primary transition-colors leading-snug">Ziarah Makam Leluhur</h3>
                                    <p className="text-sm font-body text-ink-light dark:text-[#a8a293] mt-1.5 italic leading-relaxed">
                                        Agenda tahunan jelang Ramadhan di Komplek Pemakaman Keluarga, Yogyakarta.
                                    </p>
                                    <div className="mt-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary/80">
                                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                                        08:00 WIB
                                    </div>
                                </div>
                            </div>
                            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent my-2"></div>
                            <div className="flex gap-5 items-start group/item">
                                <div className="flex-shrink-0 w-16 h-16 bg-sepia-medium/40 dark:bg-black/20 border border-primary/30 rounded-sm flex flex-col items-center justify-center text-primary-dark shadow-sm">
                                    <span className="text-[10px] uppercase font-bold tracking-widest pt-1 opacity-70">Agu</span>
                                    <span className="text-2xl font-display font-bold leading-none pb-1">20</span>
                                    <span className="text-[10px] opacity-70">2026</span>
                                </div>
                                <div className="flex-grow pt-0.5">
                                    <h3 className="font-display font-bold text-lg text-ink-dark dark:text-[#f3efe8] group-hover/item:text-primary transition-colors leading-snug">Liburan Keluarga Besar</h3>
                                    <p className="text-sm font-body text-ink-light dark:text-[#a8a293] mt-1.5 italic leading-relaxed">
                                        Menginap 3 hari 2 malam di Villa Puncak. Silahkan konfirmasi kehadiran.
                                    </p>
                                    <div className="mt-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary/80">
                                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                                        10:00 WIB
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-10 pt-6 border-t border-primary/20 text-center">
                            <button className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark hover:text-primary transition-colors group/btn">
                                Lihat Semua Agenda
                                <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                    <div className="bg-[#FDFBF7] dark:bg-[#211c11] p-6 md:p-8 rounded-lg border border-primary/20 shadow-vintage relative overflow-hidden h-full flex flex-col">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
                        <div className="flex items-center gap-4 mb-8 border-b border-primary/10 pb-4">
                            <div className="p-2 rounded-full bg-sepia-medium/50 dark:bg-primary/10 border border-primary/10">
                                <span className="material-symbols-outlined text-3xl text-primary">cake</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-dark dark:text-[#f3efe8]">Pengumuman Ulang Tahun</h2>
                        </div>
                        <div className="flex-grow grid grid-cols-1 gap-4 content-start">
                            <div className="flex items-center gap-4 p-4 rounded bg-sepia-medium/40 dark:bg-white/5 border border-primary/20 shadow-sm relative overflow-hidden">
                                <div className="absolute right-0 top-0 w-16 h-16 bg-primary/5 rounded-bl-full -mr-8 -mt-8"></div>
                                <div className="w-14 h-14 rounded-full bg-cover bg-center sepia-[.3] border-2 border-primary/20 shadow-sm flex-shrink-0" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCbJ_HR1rnDxB8ViTkoBHyTuVtDNSw3euf4t2JgpLZunONqLIDiMxKw_uBkZxFGDTlwjFekbbk7VG5gRVa0qr7p2xWWX0naCqjZuXX9T6wkY3OBjT5Adw92D1pnxwNS4MLPtBlMDcP6KXCN9t5pGT382958IV85h8mzsZ-r_OucyChSTmCg6KSqfZOQqAl_xv7ewMzfqxVkEklJ1AKOiOBUWHHSm0jaMROmcGRmCEK1OII60utKvKxXLfoCfaEtdidyLVkUOg8XcfY')" }}></div>
                                <div className="flex-grow min-w-0 z-10">
                                    <h4 className="font-display font-bold text-ink-dark dark:text-[#f3efe8] text-lg truncate">Sarah Wijaya</h4>
                                    <div className="flex items-center gap-1.5 mt-1">
                                        <span className="material-symbols-outlined text-primary text-[14px]">celebration</span>
                                        <p className="text-xs text-primary font-bold uppercase tracking-widest">Hari Ini!</p>
                                    </div>
                                </div>
                                <div className="text-right z-10 pr-2">
                                    <span className="block text-3xl font-display font-bold text-ink-dark dark:text-[#f3efe8]">28</span>
                                    <span className="text-[10px] uppercase text-ink-light tracking-wide">Tahun</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded bg-transparent hover:bg-sepia-medium/20 transition-colors border border-transparent hover:border-primary/20 group/bday">
                                <div className="w-12 h-12 rounded-full bg-cover bg-center sepia-[.4] group-hover/bday:sepia-0 transition-all border border-primary/20 shadow-sm flex-shrink-0" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfbTq7lfSQsrgP96aSLZ5TwAvZ6snEFQ6tflrlJZboEOOHMr3m_y40oMUIfzxuozRtRnmdBDY0hhDpqD7306goSdf9ujfEwoxFYJQW7l113RMfTXdwZ51-gdTKx4BYSCYeSEAqNS-T0tec6gHRJr-9wwM_TdZtLBy-EXHsOfgjSzPLPA76UIVf_ydG_Tnf0u_0SJNGsK8Z5QGENU82icA-YLUJpY8TtTSEegpJClD4Gv8pSswLdERK1DZpKz4CkjQUt2EjpUtIRjE')" }}></div>
                                <div className="flex-grow min-w-0">
                                    <h4 className="font-display font-bold text-ink-dark dark:text-[#f3efe8] text-lg truncate group-hover/bday:text-primary transition-colors">Dewi Lestari</h4>
                                    <p className="text-xs text-ink-light italic mt-1">15 Januari</p>
                                </div>
                                <div className="text-right opacity-60 group-hover/bday:opacity-100 transition-opacity">
                                    <span className="block text-xl font-display font-bold text-ink-dark/80 dark:text-[#f3efe8]/80">34</span>
                                    <span className="text-[10px] uppercase text-ink-light">Tahun</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded bg-transparent hover:bg-sepia-medium/20 transition-colors border border-transparent hover:border-primary/20 group/bday">
                                <div className="w-12 h-12 rounded-full bg-cover bg-center sepia-[.4] group-hover/bday:sepia-0 transition-all border border-primary/20 shadow-sm flex-shrink-0" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdLPVIS6WQl-tFpQEEJR6VJu0nr5EQYCA3uJ67UFbU3dvmdBKrOEMIsADupsGMYKhf_NETntH2KosRuqpleBaYBdMJ6q4Jn4_D1RxGBmVb3jlordTz5n83shuXa68taMKAV4xxpYhzLfh6tX-18Hn8W0njX0CeO6mLCwJz829Z9IiHTwZle98g6kNv0Jhq3CTq_mfS_P5375fxvyM9Zahtl--blPBclc1JoBLGAGVd7UNfOkflmdw5805rP0_VmdQPv1i5Zxa9NlU')" }}></div>
                                <div className="flex-grow min-w-0">
                                    <h4 className="font-display font-bold text-ink-dark dark:text-[#f3efe8] text-lg truncate group-hover/bday:text-primary transition-colors">Bambang S.</h4>
                                    <p className="text-xs text-ink-light italic mt-1">22 Januari</p>
                                </div>
                                <div className="text-right opacity-60 group-hover/bday:opacity-100 transition-opacity">
                                    <span className="block text-xl font-display font-bold text-ink-dark/80 dark:text-[#f3efe8]/80">52</span>
                                    <span className="text-[10px] uppercase text-ink-light">Tahun</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded bg-transparent hover:bg-sepia-medium/20 transition-colors border border-transparent hover:border-primary/20 group/bday">
                                <div className="w-12 h-12 rounded-full bg-sepia-dark border border-primary/20 shadow-sm flex-shrink-0 flex items-center justify-center text-primary-dark/50">
                                    <span className="material-symbols-outlined">person</span>
                                </div>
                                <div className="flex-grow min-w-0">
                                    <h4 className="font-display font-bold text-ink-dark dark:text-[#f3efe8] text-lg truncate group-hover/bday:text-primary transition-colors">Siti Aminah</h4>
                                    <p className="text-xs text-ink-light italic mt-1">05 Februari</p>
                                </div>
                                <div className="text-right opacity-60 group-hover/bday:opacity-100 transition-opacity">
                                    <span className="block text-xl font-display font-bold text-ink-dark/80 dark:text-[#f3efe8]/80">60</span>
                                    <span className="text-[10px] uppercase text-ink-light">Tahun</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-primary/20 text-center">
                            <button className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark hover:text-primary transition-colors group/btn">
                                Lihat Kalender Ulang Tahun
                                <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
                <CalendarSection />

            </main>
        </>
    );
}
