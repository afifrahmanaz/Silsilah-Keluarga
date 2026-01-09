"use client";

import React from "react";

export default function SejarahSection() {
    return (
        <section id="sejarah" className="w-full mt-20 pt-10 border-t border-primary/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-3 sticky top-8">
                    <div className="bg-[#FDFBF7] dark:bg-[#211c11] border border-primary/20 rounded-lg shadow-vintage overflow-hidden p-6 relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary/20"></div>
                        <h3 className="font-display font-bold text-lg text-primary-dark mb-4 border-b border-primary/10 pb-2">Topik Sejarah</h3>
                        <nav className="space-y-1">
                            <a className="group flex items-center justify-between px-3 py-2.5 text-sm font-bold text-ink-light hover:text-primary hover:bg-sepia-medium/30 rounded transition-colors" href="#">
                                <span>Asal Usul Keluarga</span>
                            </a>
                            <a className="group flex items-center justify-between px-3 py-2.5 text-sm font-bold text-ink-dark bg-sepia-medium/50 border-l-2 border-primary pl-2.5 rounded-r transition-colors shadow-sm" href="#">
                                <span>Sejarah Rumah</span>
                                <span className="material-symbols-outlined text-base">chevron_right</span>
                            </a>
                            <a className="group flex items-center justify-between px-3 py-2.5 text-sm font-bold text-ink-light hover:text-primary hover:bg-sepia-medium/30 rounded transition-colors" href="#">
                                <span>Makam Keluarga</span>
                            </a>
                            <a className="group flex items-center justify-between px-3 py-2.5 text-sm font-bold text-ink-light hover:text-primary hover:bg-sepia-medium/30 rounded transition-colors" href="#">
                                <span>Pusaka & Warisan</span>
                            </a>
                        </nav>
                        <div className="mt-6 pt-6 border-t border-primary/10">
                            <div className="text-xs font-serif text-ink-light italic opacity-80 text-center">
                                "Rumah adalah tempat dimana cinta bermula dan tak pernah berakhir."
                            </div>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-9 space-y-10">
                    <section className="bg-[#FDFBF7] dark:bg-[#211c11] p-6 md:p-10 rounded-lg border border-primary/20 shadow-vintage relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="w-full md:w-5/12 relative group cursor-pointer flex-shrink-0">
                                <div className="absolute inset-0 border-[6px] border-white shadow-md pointer-events-none z-10 rotate-1"></div>
                                <div className="aspect-[3/4] bg-cover bg-center rounded-sm sepia-[.25] group-hover:sepia-0 transition-all duration-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdLPVIS6WQl-tFpQEEJR6VJu0nr5EQYCA3uJ67UFbU3dvmdBKrOEMIsADupsGMYKhf_NETntH2KosRuqpleBaYBdMJ6q4Jn4_D1RxGBmVb3jlordTz5n83shuXa68taMKAV4xxpYhzLfh6tX-18Hn8W0njX0CeO6mLCwJz829Z9IiHTwZle98g6kNv0Jhq3CTq_mfS_P5375fxvyM9Zahtl--blPBclc1JoBLGAGVd7UNfOkflmdw5805rP0_VmdQPv1i5Zxa9NlU')" }}></div>
                                <div className="absolute -bottom-3 -right-3 rotate-[-2deg] bg-paper-dark text-[#f3efe8] text-[10px] px-3 py-1.5 uppercase tracking-widest font-bold shadow-md z-20">
                                    Sang Pendiri (1950)
                                </div>
                            </div>
                            <div className="w-full md:w-7/12 pt-2">
                                <h2 className="font-display text-3xl md:text-4xl text-ink-dark dark:text-[#f3efe8] mb-2 font-medium">Kediaman "Wisma Azam Toha"</h2>
                                <div className="h-px w-20 bg-primary/40 mb-5"></div>
                                <p className="font-body text-ink-dark/80 dark:text-[#a8a293] leading-loose mb-6 text-lg">
                                    Dibangun pada tahun 1925 oleh Kakek Buyut Budi Azam Toha, rumah ini menjadi saksi bisu tumbuh kembangnya lima generasi keluarga besar Azam Toha. Arsitektur kolonial yang dipadukan dengan sentuhan tradisional Jawa menciptakan suasana yang hangat, agung, dan penuh kenangan.
                                </p>
                                <blockquote className="relative pl-6 border-l-2 border-primary/30 italic font-serif text-ink-light dark:text-[#8a8373] text-sm leading-relaxed my-6">
                                    "Setiap tiang kayu jati di rumah ini menyimpan tawa, setiap ubin tegelnya merekam jejak langkah kaki anak-cucu yang pulang ke pelukan keluarga."
                                </blockquote>
                                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-primary-dark mt-8">
                                    <span className="flex items-center gap-1.5">
                                        <span className="material-symbols-outlined text-lg">home_work</span>
                                        Didirikan 1925
                                    </span>
                                    <span className="w-1 h-1 rounded-full bg-primary/40"></span>
                                    <span className="flex items-center gap-1.5">
                                        <span className="material-symbols-outlined text-lg">architecture</span>
                                        Gaya Indische Empire
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section>
                        <div className="flex items-center gap-4 mb-8">
                            <span className="h-px flex-grow bg-primary/20"></span>
                            <div className="flex flex-col items-center">
                                <span className="material-symbols-outlined text-primary text-2xl mb-1 opacity-80">photo_library</span>
                                <h2 className="font-display text-2xl text-ink-dark dark:text-[#f3efe8] font-bold">Galeri Foto Jadul</h2>
                            </div>
                            <span className="h-px flex-grow bg-primary/20"></span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-2">
                            <div className="group relative bg-white p-3 pt-3 pb-8 shadow-vintage rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 z-0 hover:z-10 cursor-pointer">
                                <div className="aspect-square w-full bg-cover bg-center sepia-[.4] contrast-[0.9] group-hover:sepia-0 group-hover:contrast-100 transition-all duration-500 border border-black/5" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfbTq7lfSQsrgP96aSLZ5TwAvZ6snEFQ6tflrlJZboEOOHMr3m_y40oMUIfzxuozRtRnmdBDY0hhDpqD7306goSdf9ujfEwoxFYJQW7l113RMfTXdwZ51-gdTKx4BYSCYeSEAqNS-T0tec6gHRJr-9wwM_TdZtLBy-EXHsOfgjSzPLPA76UIVf_ydG_Tnf0u_0SJNGsK8Z5QGENU82icA-YLUJpY8TtTSEegpJClD4Gv8pSswLdERK1DZpKz4CkjQUt2EjpUtIRjE')" }}></div>
                                <div className="absolute bottom-2 left-0 right-0 text-center">
                                    <p className="font-display italic text-ink-dark/80 text-sm">Halaman Belakang (1962)</p>
                                </div>
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-yellow-100/40 rotate-1 backdrop-blur-[1px] shadow-sm border border-white/20"></div>
                            </div>
                            <div className="group relative bg-white p-3 pt-3 pb-8 shadow-vintage -rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 z-0 hover:z-10 cursor-pointer">
                                <div className="aspect-square w-full bg-cover bg-center sepia-[.6] contrast-[0.85] group-hover:sepia-0 group-hover:contrast-100 transition-all duration-500 border border-black/5" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCbJ_HR1rnDxB8ViTkoBHyTuVtDNSw3euf4t2JgpLZunONqLIDiMxKw_uBkZxFGDTlwjFekbbk7VG5gRVa0qr7p2xWWX0naCqjZuXX9T6wkY3OBjT5Adw92D1pnxwNS4MLPtBlMDcP6KXCN9t5pGT382958IV85h8mzsZ-r_OucyChSTmCg6KSqfZOQqAl_xv7ewMzfqxVkEklJ1AKOiOBUWHHSm0jaMROmcGRmCEK1OII60utKvKxXLfoCfaEtdidyLVkUOg8XcfY')" }}></div>
                                <div className="absolute bottom-2 left-0 right-0 text-center">
                                    <p className="font-display italic text-ink-dark/80 text-sm">Syukuran Renovasi (1975)</p>
                                </div>
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-yellow-100/40 -rotate-2 backdrop-blur-[1px] shadow-sm border border-white/20"></div>
                            </div>
                            <div className="group relative bg-white p-3 pt-3 pb-8 shadow-vintage rotate-2 hover:rotate-0 hover:-translate-y-1 transition-all duration-300 z-0 hover:z-10 cursor-pointer">
                                <div className="aspect-square w-full bg-cover bg-center sepia-[.5] contrast-[0.9] group-hover:sepia-0 group-hover:contrast-100 transition-all duration-500 border border-black/5" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfbTq7lfSQsrgP96aSLZ5TwAvZ6snEFQ6tflrlJZboEOOHMr3m_y40oMUIfzxuozRtRnmdBDY0hhDpqD7306goSdf9ujfEwoxFYJQW7l113RMfTXdwZ51-gdTKx4BYSCYeSEAqNS-T0tec6gHRJr-9wwM_TdZtLBy-EXHsOfgjSzPLPA76UIVf_ydG_Tnf0u_0SJNGsK8Z5QGENU82icA-YLUJpY8TtTSEegpJClD4Gv8pSswLdERK1DZpKz4CkjQUt2EjpUtIRjE')" }}></div>
                                <div className="absolute bottom-2 left-0 right-0 text-center">
                                    <p className="font-display italic text-ink-dark/80 text-sm">Kumpul Lebaran (1980)</p>
                                </div>
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-yellow-100/40 rotate-1 backdrop-blur-[1px] shadow-sm border border-white/20"></div>
                            </div>
                        </div>
                    </section>
                    <section className="bg-[#FDFBF7] dark:bg-[#211c11] rounded-lg border border-primary/20 shadow-vintage overflow-hidden mt-8">
                        <div className="p-5 border-b border-primary/10 flex justify-between items-center bg-sepia-medium/20">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 rounded-full bg-primary/10 text-primary-dark">
                                    <span className="material-symbols-outlined text-xl">map</span>
                                </div>
                                <h2 className="font-display text-xl font-bold text-ink-dark dark:text-[#f3efe8]">Peta Lokasi</h2>
                            </div>
                            <a className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-dark transition-colors flex items-center gap-1 border border-primary/30 px-3 py-1.5 rounded-sm hover:bg-primary/5" href="#">
                                Buka Google Maps <span className="material-symbols-outlined text-sm">open_in_new</span>
                            </a>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="relative h-64 md:h-auto w-full bg-[#E6DCC3] border-b md:border-b-0 md:border-r border-primary/10">
                                <div className="absolute inset-0 pointer-events-none z-10 mix-blend-color bg-primary/20"></div>
                                <iframe allowFullScreen height="100%" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.964239294248!2d110.36365437435213!3d-7.793616677413695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5742a17e8c33%3A0xf92dc9a55003beb0!2sYogyakarta%2C%20Yogyakarta%20City%2C%20Special%20Region%20of%20Yogyakarta!5e0!3m2!1sen!2sid!4v1708933224523!5m2!1sen!2sid" style={{ border: 0, filter: "sepia(40%) contrast(0.85) grayscale(20%)" }} width="100%"></iframe>
                            </div>
                            <div className="p-6 md:p-8 flex flex-col justify-center gap-6">
                                <div>
                                    <span className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-2">
                                        <span className="material-symbols-outlined text-sm">pin_drop</span> Alamat Lengkap
                                    </span>
                                    <p className="text-ink-dark dark:text-[#f3efe8] font-display text-lg leading-snug">
                                        Jl. Azam Toha Kusuma No. 45<br />
                                        Kelurahan Kotagede<br />
                                        Yogyakarta 55173
                                    </p>
                                </div>
                                <div className="w-full h-px bg-primary/10"></div>
                                <div>
                                    <span className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest mb-2">
                                        <span className="material-symbols-outlined text-sm">directions_car</span> Patokan
                                    </span>
                                    <p className="text-ink-light dark:text-[#a8a293] font-body italic text-sm leading-relaxed">
                                        "Masuk dari gang samping Masjid Besar Mataram, rumah ketiga di sebelah kiri dengan pagar hijau tua dan pohon mangga besar di halaman depan."
                                    </p>
                                </div>
                                <div className="mt-2 pt-4 border-t border-primary/10">
                                    <button className="w-full py-2 border border-primary/30 text-primary-dark font-display font-bold hover:bg-sepia-medium/50 transition-colors text-sm rounded-sm">
                                        Unduh Panduan Rute (PDF)
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </section>
    );
}
