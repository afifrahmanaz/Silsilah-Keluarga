"use client";

import React from "react";

export default function ArsipFotoSection() {
    return (
        <section id="arsip-foto" className="w-full mt-20 pt-10 border-t border-primary/10">
            <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6 border-b border-primary/20 pb-8">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="material-symbols-outlined text-primary text-3xl">photo_album</span>
                        <h2 className="text-4xl font-display font-bold text-ink-dark">Arsip Foto Keluarga</h2>
                    </div>
                    <p className="text-ink-light italic font-body text-lg pl-11">
                        Menyusuri lorong waktu melalui lensa kenangan. Klik pada album untuk melihat koleksi lengkap.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pl-11 md:pl-0">
                    <button className="px-5 py-2.5 bg-primary text-[#F9F6F0] text-xs font-bold uppercase tracking-[0.15em] rounded-sm shadow-md hover:bg-primary-dark transition-colors">Semua</button>
                    <button className="px-5 py-2.5 bg-transparent border border-primary/40 text-ink-dark hover:text-primary hover:border-primary text-xs font-bold uppercase tracking-[0.15em] rounded-sm transition-all">Tahun</button>
                    <button className="px-5 py-2.5 bg-transparent border border-primary/40 text-ink-dark hover:text-primary hover:border-primary text-xs font-bold uppercase tracking-[0.15em] rounded-sm transition-all">Kegiatan</button>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                <a className="group relative block" href="#">
                    <div className="album-stack relative bg-[#FDFBF7] p-4 rounded-sm border border-primary/20 shadow-vintage group-hover:shadow-vintage-hover transition-all duration-300">
                        <div className="relative overflow-hidden border border-primary/10 rounded-sm aspect-[4/3] mb-5">
                            <div className="absolute inset-0 bg-cover bg-center sepia-[0.3] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700 ease-in-out" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDAGs9u8m7-26x-6xK27nFfBEr-C9hb1kgTUuartRea1ZKhwPNay1IeHYEXB_mtCUJ71aV6RGAtF8rjU_o_ppobnfynV9p6b5s44NdorS8PCM0RhC8iQhvWDI_gONxTjq24mqdatk2wVBAbjd5eK1cYRNrW-6gp-dTCZcRLqat-TkLg0j4pHjX4vnS6uNsCasGvum9rJS1N3Ny_K-q_m5ank2HWFh-Hw4GAoCZg0TVXRvWsr1bRSCAxoFpsVX_6YbV4OfyHYdUjVk0")' }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                            <div className="absolute bottom-3 left-3 text-[#F9F6F0] flex items-center gap-1.5 opacity-90">
                                <span className="material-symbols-outlined text-sm">filter_none</span>
                                <span className="text-xs font-bold tracking-wider">42 FOTO</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-center px-2">
                            <h3 className="font-display font-bold text-xl text-ink-dark group-hover:text-primary transition-colors">Arisan Keluarga Besar</h3>
                            <div className="flex items-center justify-center gap-3 text-xs text-ink-light/80 font-serif italic border-t border-primary/10 pt-3 mt-3 w-3/4 mx-auto">
                                <span>Bandung</span>
                                <span className="text-primary">•</span>
                                <span>12 Nov 2023</span>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="group relative block" href="#">
                    <div className="album-stack relative bg-[#FDFBF7] p-4 rounded-sm border border-primary/20 shadow-vintage group-hover:shadow-vintage-hover transition-all duration-300">
                        <div className="relative overflow-hidden border border-primary/10 rounded-sm aspect-[4/3] mb-5">
                            <div className="absolute inset-0 bg-cover bg-top sepia-[0.4] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700 ease-in-out" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfbTq7lfSQsrgP96aSLZ5TwAvZ6snEFQ6tflrlJZboEOOHMr3m_y40oMUIfzxuozRtRnmdBDY0hhDpqD7306goSdf9ujfEwoxFYJQW7l113RMfTXdwZ51-gdTKx4BYSCYeSEAqNS-T0tec6gHRJr-9wwM_TdZtLBy-EXHsOfgjSzPLPA76UIVf_ydG_Tnf0u_0SJNGsK8Z5QGENU82icA-YLUJpY8TtTSEegpJClD4Gv8pSswLdERK1DZpKz4CkjQUt2EjpUtIRjE")' }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                            <div className="absolute bottom-3 left-3 text-[#F9F6F0] flex items-center gap-1.5 opacity-90">
                                <span className="material-symbols-outlined text-sm">filter_none</span>
                                <span className="text-xs font-bold tracking-wider">15 FOTO</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-center px-2">
                            <h3 className="font-display font-bold text-xl text-ink-dark group-hover:text-primary transition-colors">Wisuda Sarah Azam Toha</h3>
                            <div className="flex items-center justify-center gap-3 text-xs text-ink-light/80 font-serif italic border-t border-primary/10 pt-3 mt-3 w-3/4 mx-auto">
                                <span>Yogyakarta</span>
                                <span className="text-primary">•</span>
                                <span>Agustus 1998</span>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="group relative block" href="#">
                    <div className="album-stack relative bg-[#FDFBF7] p-4 rounded-sm border border-primary/20 shadow-vintage group-hover:shadow-vintage-hover transition-all duration-300">
                        <div className="relative overflow-hidden border border-primary/10 rounded-sm aspect-[4/3] mb-5">
                            <div className="absolute inset-0 bg-cover bg-center sepia-[0.5] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700 ease-in-out" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAdLPVIS6WQl-tFpQEEJR6VJu0nr5EQYCA3uJ67UFbU3dvmdBKrOEMIsADupsGMYKhf_NETntH2KosRuqpleBaYBdMJ6q4Jn4_D1RxGBmVb3jlordTz5n83shuXa68taMKAV4xxpYhzLfh6tX-18Hn8W0njX0CeO6mLCwJz829Z9IiHTwZle98g6kNv0Jhq3CTq_mfS_P5375fxvyM9Zahtl--blPBclc1JoBLGAGVd7UNfOkflmdw5805rP0_VmdQPv1i5Zxa9NlU")' }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                            <div className="absolute bottom-3 left-3 text-[#F9F6F0] flex items-center gap-1.5 opacity-90">
                                <span className="material-symbols-outlined text-sm">filter_none</span>
                                <span className="text-xs font-bold tracking-wider">8 FOTO</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-center px-2">
                            <h3 className="font-display font-bold text-xl text-ink-dark group-hover:text-primary transition-colors">Ulang Tahun Kakek Buyut</h3>
                            <div className="flex items-center justify-center gap-3 text-xs text-ink-light/80 font-serif italic border-t border-primary/10 pt-3 mt-3 w-3/4 mx-auto">
                                <span>Jakarta</span>
                                <span className="text-primary">•</span>
                                <span>1975</span>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="group relative block" href="#">
                    <div className="album-stack relative bg-[#FDFBF7] p-4 rounded-sm border border-primary/20 shadow-vintage group-hover:shadow-vintage-hover transition-all duration-300">
                        <div className="relative overflow-hidden border border-primary/10 rounded-sm aspect-[4/3] mb-5">
                            <div className="absolute inset-0 bg-cover bg-center sepia-[0.2] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700 ease-in-out" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA_jibj9l2bCvcsD-4R3BYh8nGEiKHMXKgBODCaRHd49pbYmmDcHmpwvYcrhpR57vC-14NQLZEggjj6dyDDO8rrT1WAtWo5p2aMW7h2J35BI_8XdQPvQRx0K75umrpgdAMhcOE4ZVA-_BrvJo0koyNyqbBpe-UDH0uv2cOVGtY33VlqPaz5krTYyGSchLGHkz4uDpw7ZWNxeph04ql_R0KD3xnpDzlA_V9XrMIyzMCKuy9bBh1WTaNsUvkrxce8yKpASgOQVwbgEvs")' }}></div>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                <span className="material-symbols-outlined text-white/80 text-5xl drop-shadow-lg">diversity_3</span>
                            </div>
                            <div className="absolute bottom-3 left-3 text-[#F9F6F0] flex items-center gap-1.5 opacity-90">
                                <span className="material-symbols-outlined text-sm">filter_none</span>
                                <span className="text-xs font-bold tracking-wider">56 FOTO</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-center px-2">
                            <h3 className="font-display font-bold text-xl text-ink-dark group-hover:text-primary transition-colors">Acara Mutik Rambutan</h3>
                            <div className="flex items-center justify-center gap-3 text-xs text-ink-light/80 font-serif italic border-t border-primary/10 pt-3 mt-3 w-3/4 mx-auto">
                                <span>Rumah Ujang</span>
                                <span className="text-primary">•</span>
                                <span>Feb 2010</span>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="group relative block" href="#">
                    <div className="album-stack relative bg-[#FDFBF7] p-4 rounded-sm border border-primary/20 shadow-vintage group-hover:shadow-vintage-hover transition-all duration-300">
                        <div className="relative overflow-hidden border border-primary/10 rounded-sm aspect-[4/3] mb-5">
                            <div className="absolute inset-0 bg-cover bg-center sepia-[0.3] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700 ease-in-out" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDAGs9u8m7-26x-6xK27nFfBEr-C9hb1kgTUuartRea1ZKhwPNay1IeHYEXB_mtCUJ71aV6RGAtF8rjU_o_ppobnfynV9p6b5s44NdorS8PCM0RhC8iQhvWDI_gONxTjq24mqdatk2wVBAbjd5eK1cYRNrW-6gp-dTCZcRLqat-TkLg0j4pHjX4vnS6uNsCasGvum9rJS1N3Ny_K-q_m5ank2HWFh-Hw4GAoCZg0TVXRvWsr1bRSCAxoFpsVX_6YbV4OfyHYdUjVk0")', filter: 'grayscale(100%)' }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                            <div className="absolute bottom-3 left-3 text-[#F9F6F0] flex items-center gap-1.5 opacity-90">
                                <span className="material-symbols-outlined text-sm">filter_none</span>
                                <span className="text-xs font-bold tracking-wider">30 FOTO</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-center px-2">
                            <h3 className="font-display font-bold text-xl text-ink-dark group-hover:text-primary transition-colors">Lebaran di Kampung Halaman</h3>
                            <div className="flex items-center justify-center gap-3 text-xs text-ink-light/80 font-serif italic border-t border-primary/10 pt-3 mt-3 w-3/4 mx-auto">
                                <span>Solo</span>
                                <span className="text-primary">•</span>
                                <span>1960</span>
                            </div>
                        </div>
                    </div>
                </a>
                <a className="group relative block" href="#">
                    <div className="album-stack relative bg-[#FDFBF7] p-4 rounded-sm border border-primary/20 shadow-vintage group-hover:shadow-vintage-hover transition-all duration-300">
                        <div className="relative overflow-hidden border border-primary/10 rounded-sm aspect-[4/3] mb-5">
                            <div className="absolute inset-0 bg-cover bg-center sepia-[0.4] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700 ease-in-out" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCbJ_HR1rnDxB8ViTkoBHyTuVtDNSw3euf4t2JgpLZunONqLIDiMxKw_uBkZxFGDTlwjFekbbk7VG5gRVa0qr7p2xWWX0naCqjZuXX9T6wkY3OBjT5Adw92D1pnxwNS4MLPtBlMDcP6KXCN9t5pGT382958IV85h8mzsZ-r_OucyChSTmCg6KSqfZOQqAl_xv7ewMzfqxVkEklJ1AKOiOBUWHHSm0jaMROmcGRmCEK1OII60utKvKxXLfoCfaEtdidyLVkUOg8XcfY")' }}></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                            <div className="absolute bottom-3 left-3 text-[#F9F6F0] flex items-center gap-1.5 opacity-90">
                                <span className="material-symbols-outlined text-sm">filter_none</span>
                                <span className="text-xs font-bold tracking-wider">24 FOTO</span>
                            </div>
                        </div>
                        <div className="space-y-2 text-center px-2">
                            <h3 className="font-display font-bold text-xl text-ink-dark group-hover:text-primary transition-colors">Family Gathering Puncak</h3>
                            <div className="flex items-center justify-center gap-3 text-xs text-ink-light/80 font-serif italic border-t border-primary/10 pt-3 mt-3 w-3/4 mx-auto">
                                <span>Villa Cisarua</span>
                                <span className="text-primary">•</span>
                                <span>Juni 2005</span>
                            </div>
                        </div>
                    </div>
                </a>
            </div>
            <div className="mt-16 text-center">
                <button className="group relative inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-bold tracking-[0.2em] text-ink-dark uppercase transition-all duration-300 bg-transparent border border-primary/40 hover:bg-primary hover:text-white hover:border-primary rounded-sm">
                    <span>Muat Lebih Banyak</span>
                    <span className="material-symbols-outlined text-lg group-hover:rotate-180 transition-transform duration-300">expand_more</span>
                </button>
            </div>
        </section>
    );
}
