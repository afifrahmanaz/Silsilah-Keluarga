"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import NextImage from "next/image";

export default function AzwaniFamilyPage() {
    const [zoomLevel, setZoomLevel] = useState(1);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            // Only force zoom on mobile. On desktop, we want natural size (scale 1).
            if (mobile) {
                setZoomLevel(0.6);
            } else {
                setZoomLevel(1);
            }
        };

        handleResize(); // Initial check
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <main className="flex-1 flex flex-col w-full max-w-[1920px] mx-auto px-4 py-8">
            <div className="flex flex-col items-center justify-center gap-3 py-6 text-center mb-10 animate-[fadeIn_1s_ease-out]">
                <div className="flex items-center gap-3 mb-2 opacity-60">
                    <div className="h-px w-12 bg-vintage-brown"></div>
                    <span className="material-symbols-outlined text-vintage-brown text-sm">photo_album</span>
                    <div className="h-px w-12 bg-vintage-brown"></div>
                </div>
                <h1 className="text-vintage-ink text-5xl md:text-6xl font-medium tracking-tight font-display italic drop-shadow-sm">Keluarga Azwani</h1>
                <p className="text-vintage-brown text-base font-serif tracking-wide mt-2 italic max-w-lg">"Kenangan manis bersama keluarga tercinta"</p>
                <p className="md:hidden text-primary/60 text-xs mt-4 animate-pulse flex items-center gap-1"><span className="material-symbols-outlined text-sm">swipe</span> Geser untuk melihat silsilah</p>
            </div>

            <div className="relative w-full overflow-x-auto pb-10 md:pb-20 pt-4 min-h-[450px] md:min-h-[800px] flex justify-center no-scrollbar">
                <div
                    className="relative min-w-[350px] md:min-w-[1300px] flex flex-col items-center origin-top transition-transform duration-200 ease-out"
                    style={{ transform: `scale(${zoomLevel})` }}
                >
                    {/* Visual Diagram Lines - MOBILE (2x2 Grid) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible md:hidden" preserveAspectRatio="xMidYMin slice" viewBox="0 0 420 800" xmlns="http://www.w3.org/2000/svg">
                        {/* Parent Connection */}
                        <path className="diagram-line" d="M90,130 L330,130" fill="none"></path>
                        <circle className="opacity-0 animate-[fadeIn_0.5s_ease-out_forwards] delay-300" cx="90" cy="130" fill="#8C705F" r="3"></circle>
                        <circle className="opacity-0 animate-[fadeIn_0.5s_ease-out_forwards] delay-300" cx="330" cy="130" fill="#8C705F" r="3"></circle>
                        <circle className="opacity-0 animate-[fadeIn_0.5s_ease-out_forwards] delay-300" cx="210" cy="130" fill="#8C705F" r="3"></circle>

                        {/* Vertical Drop from Parents */}
                        <path className="diagram-line line-delay-1" d="M210,130 L210,340" fill="none"></path>

                        {/* Row 1 Branches (Mobile) */}
                        <path className="diagram-line line-delay-2" d="M90,340 L330,340" fill="none"></path>
                        <path className="diagram-line line-delay-2" d="M90,340 L90,360" fill="none"></path>
                        <path className="diagram-line line-delay-2" d="M330,340 L330,360" fill="none"></path>

                        {/* Continue Drop to Row 2 (Mobile) */}
                        <path className="diagram-line line-delay-2" d="M210,340 L210,680" fill="none"></path>

                        {/* Row 2 Branches (Mobile) */}
                        <path className="diagram-line line-delay-3" d="M90,680 L330,680" fill="none"></path>
                        <path className="diagram-line line-delay-3" d="M90,680 L90,700" fill="none"></path>
                        <path className="diagram-line line-delay-3" d="M330,680 L330,700" fill="none"></path>
                    </svg>

                    {/* Visual Diagram Lines - DESKTOP (1x4 Row) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible hidden md:block" preserveAspectRatio="xMidYMin slice" viewBox="0 0 1300 800" xmlns="http://www.w3.org/2000/svg">
                        <path className="diagram-line" d="M530,130 L770,130" fill="none"></path>
                        <circle className="opacity-0 animate-[fadeIn_0.5s_ease-out_forwards] delay-300" cx="530" cy="130" fill="#8C705F" r="3"></circle>
                        <circle className="opacity-0 animate-[fadeIn_0.5s_ease-out_forwards] delay-300" cx="770" cy="130" fill="#8C705F" r="3"></circle>
                        <circle className="opacity-0 animate-[fadeIn_0.5s_ease-out_forwards] delay-300" cx="650" cy="130" fill="#8C705F" r="3"></circle>

                        {/* Parent Vertical Line */}
                        <path className="diagram-line line-delay-1" d="M650,130 L650,320" fill="none"></path>

                        {/* Horizontal Branch for Kids */}
                        <path className="diagram-line line-delay-2" d="M335,320 L965,320" fill="none"></path>

                        {/* Vertical Drops to Kids */}
                        <g fill="none">
                            <path className="diagram-line line-delay-2" d="M335,320 L335,360"></path>
                            <path className="diagram-line line-delay-2" d="M545,320 L545,360"></path>
                            <path className="diagram-line line-delay-2" d="M755,320 L755,360"></path>
                            <path className="diagram-line line-delay-2" d="M965,320 L965,360"></path>
                        </g>

                        {/* Connection Dots */}
                        <g className="opacity-0 animate-[fadeIn_0.5s_ease-out_forwards]" style={{ animationDelay: '1.2s' }}>
                            <circle cx="335" cy="320" fill="#C1A173" r="2.5"></circle>
                            <circle cx="545" cy="320" fill="#C1A173" r="2.5"></circle>
                            <circle cx="755" cy="320" fill="#C1A173" r="2.5"></circle>
                            <circle cx="965" cy="320" fill="#C1A173" r="2.5"></circle>
                        </g>
                    </svg>

                    <div className="relative z-10 flex justify-center gap-[60px] w-full pt-4 mb-[60px] md:mb-[100px]">
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper ring-4 ring-[#C1A173]/30 ring-offset-2 ring-offset-[#F9F6F0]">
                            <div className="absolute top-0 left-0 z-20">
                                <span className="bg-vintage-gold text-vintage-ink text-[9px] font-bold px-2 py-1 shadow-sm uppercase tracking-wider border-r border-b border-white/20">Ayah</span>
                            </div>
                            <NextImage alt="Azwani" className="vintage-photo object-cover" src="/indah-sari-new.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-xl font-bold font-display tracking-wide leading-none mb-1">Azwani</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">1963 - Present</p>
                                <div className="w-16 border-t border-[#C1A173] mt-2 mb-1"></div>
                                <span className="text-[#E4DECF] text-[11px] font-display italic">Ujang Laki</span>
                            </div>
                        </div>
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper ring-4 ring-[#C1A173]/30 ring-offset-2 ring-offset-[#F9F6F0]">
                            <div className="absolute top-0 left-0 z-20">
                                <span className="bg-vintage-gold text-vintage-ink text-[9px] font-bold px-2 py-1 shadow-sm uppercase tracking-wider border-r border-b border-white/20">Ibu</span>
                            </div>
                            <NextImage alt="Masrianah" className="vintage-photo object-cover" src="/UJANG%20BINI.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-xl font-bold font-display tracking-wide leading-none mb-1">Masrianah</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">1964 - Present</p>
                                <div className="w-16 border-t border-[#C1A173] mt-2 mb-1"></div>
                                <span className="text-[#E4DECF] text-[11px] font-display italic">Ujang Bini</span>
                            </div>
                        </div>
                    </div>

                    {/* Children Container - MOBILE (Grid 2x2) */}
                    <div className="relative z-10 grid grid-cols-2 gap-x-[60px] gap-y-[80px] w-full place-content-center max-w-[420px] md:hidden">
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Muchlisin" className="vintage-photo object-cover" src="/MULIS.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Muchlisin</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">1994 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">Anak Sulung</span>
                            </div>
                        </div>
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Talitha Rahma" className="vintage-photo object-cover" src="/yuk%20tahara.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Talitha Rahma</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">1997 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/80 text-[10px] font-display italic">Anak Kedua</span>
                            </div>
                        </div>
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Afif Rahman" className="vintage-photo object-cover" src="/AFIF.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Afif Rahman</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">2003 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">Anak Ketiga</span>
                            </div>
                        </div>
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Akmal Faiz" className="vintage-photo object-cover" src="/AKMAL.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Akmal Faiz</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">2009 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">Bungsu</span>
                            </div>
                        </div>
                    </div>

                    {/* Children Container - DESKTOP (Row) */}
                    <div className="relative z-10 justify-center gap-[30px] w-full hidden md:flex">
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Muchlisin" className="vintage-photo object-cover" src="/MULIS.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Muchlisin</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">1994 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">Anak Sulung</span>
                            </div>
                        </div>
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Talitha Rahma" className="vintage-photo object-cover" src="/yuk%20tahara.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Talitha Rahma</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">1997 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/80 text-[10px] font-display italic">Anak Kedua</span>
                            </div>
                        </div>
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Afif Rahman" className="vintage-photo object-cover" src="/AFIF.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Afif Rahman</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">2003 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">Anak Ketiga</span>
                            </div>
                        </div>
                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                            <NextImage alt="Akmal Faiz" className="vintage-photo object-cover" src="/AKMAL.png" fill sizes="180px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2C241F] via-[#2C241F]/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>
                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">Akmal Faiz</h3>
                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">2009 - Present</p>
                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">Bungsu</span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Mobile Zoom Controls */}
                <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-2 md:hidden">
                    <button onClick={() => setZoomLevel(prev => Math.min(prev + 0.1, 1.5))} className="w-10 h-10 rounded-full bg-vintage-gold shadow-lg flex items-center justify-center text-vintage-ink active:scale-90 transition-transform">
                        <span className="material-symbols-outlined">add</span>
                    </button>
                    <button onClick={() => setZoomLevel(prev => Math.max(prev - 0.1, 0.3))} className="w-10 h-10 rounded-full bg-vintage-gold shadow-lg flex items-center justify-center text-vintage-ink active:scale-90 transition-transform">
                        <span className="material-symbols-outlined">remove</span>
                    </button>
                    <button onClick={() => setZoomLevel(0.6)} className="w-10 h-10 rounded-full bg-vintage-paper shadow-lg flex items-center justify-center text-vintage-brown active:scale-90 transition-transform">
                        <span className="material-symbols-outlined">restart_alt</span>
                    </button>
                </div>
            </div>
            <footer className="flex flex-col gap-4 px-5 py-6 text-center bg-transparent mt-8">
                <div className="flex justify-center gap-8 text-vintage-brown/60">
                    <span className="material-symbols-outlined text-lg hover:text-vintage-dark cursor-pointer transition-transform hover:scale-110">share</span>
                    <span className="material-symbols-outlined text-lg hover:text-vintage-dark cursor-pointer transition-transform hover:scale-110">print</span>
                    <span className="material-symbols-outlined text-lg hover:text-vintage-dark cursor-pointer transition-transform hover:scale-110">info</span>
                </div>
                <p className="text-vintage-brown/40 text-[10px] font-serif italic tracking-[0.2em] uppercase">Est. 1966 • Keluarga Azwani</p>
            </footer>
        </main>
    );
}
