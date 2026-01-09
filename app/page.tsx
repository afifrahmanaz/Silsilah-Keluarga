"use client";

import Image from 'next/image';
import { useState, useMemo } from 'react';

interface UserEvent {
    title: string;
    type: string;
    time?: string;
    description?: string;
}

export default function Home() {
    // State managed here to share between Calendar and Home display
    const [userEvents, setUserEvents] = useState<Record<string, UserEvent[]>>({
        "2-18": [{ title: "Ulang Tahun Akmal", type: "birthday" }]
    });

    const { upcomingBirthdays, upcomingFamilyEvents } = useMemo(() => {
        const today = new Date();
        const year = 2026; // Fixed year context

        // Reset today's time to 0 for accurate comparison
        today.setHours(0, 0, 0, 0);

        const birthdays: { date: Date; title: string, dateString: string, monthIndex: number }[] = [];
        const familyEvents: { date: Date; title: string, dateString: string, monthIndex: number, day: number, time?: string, description?: string }[] = [];

        Object.entries(userEvents).forEach(([key, events]) => {
            const [month, day] = key.split('-').map(Number);
            const eventDate = new Date(year, month - 1, day);

            const diffTime = eventDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

            events.forEach(evt => {
                if (evt.type === 'birthday') {
                    // Show if within next 14 days (inclusive of today)
                    if (diffDays >= 0 && diffDays <= 14) {
                        birthdays.push({
                            date: eventDate,
                            title: evt.title,
                            dateString: `${day} ${monthNames[month - 1]}`,
                            monthIndex: month - 1
                        });
                    }
                } else if (evt.type === 'family-event') {
                    // Show all future family events (limit to top 3 in UI)
                    if (diffDays >= 0) {
                        familyEvents.push({
                            date: eventDate,
                            title: evt.title,
                            dateString: `${day}`, // Just day for the big number display
                            monthIndex: month - 1,
                            day: day,
                            time: evt.time,
                            description: evt.description
                        });
                    }
                }
            });
        });

        // Sort by date ascending
        birthdays.sort((a, b) => a.date.getTime() - b.date.getTime());
        familyEvents.sort((a, b) => a.date.getTime() - b.date.getTime());

        return { upcomingBirthdays: birthdays, upcomingFamilyEvents: familyEvents };
    }, [userEvents]);

    const monthNamesShort = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    return (
        <>


            <main className="flex-grow w-full max-w-7xl mx-auto px-6 md:px-12 py-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                    {/* Family Events Section */}
                    <div className="bg-[#FDFBF7] dark:bg-[#211c11] p-6 md:p-8 rounded-lg border border-primary/20 shadow-vintage relative overflow-hidden group h-full flex flex-col">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
                        <div className="flex items-center gap-4 mb-8 border-b border-primary/10 pb-4">
                            <div className="p-2 rounded-full bg-sepia-medium/50 dark:bg-primary/10 border border-primary/10">
                                <span className="material-symbols-outlined text-3xl text-primary">event_note</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-dark dark:text-[#f3efe8]">Pengumuman Kegiatan</h2>
                        </div>
                        <div className="space-y-6 flex-grow">
                            {upcomingFamilyEvents.length > 0 ? (
                                upcomingFamilyEvents.slice(0, 3).map((event, index) => (
                                    <div key={index}>
                                        <div className="flex gap-5 items-start group/item">
                                            <div className="flex-shrink-0 w-16 h-16 bg-sepia-medium/40 dark:bg-black/20 border border-primary/30 rounded-sm flex flex-col items-center justify-center text-primary-dark shadow-sm">
                                                <span className="text-[10px] uppercase font-bold tracking-widest pt-1 opacity-70">
                                                    {monthNamesShort[event.monthIndex]}
                                                </span>
                                                <span className="text-2xl font-display font-bold leading-none pb-1">{event.day}</span>
                                                <span className="text-[10px] opacity-70">2026</span>
                                            </div>
                                            <div className="flex-grow pt-0.5">
                                                <h3 className="font-display font-bold text-lg text-ink-dark dark:text-[#f3efe8] group-hover/item:text-primary transition-colors leading-snug">
                                                    {event.title}
                                                </h3>
                                                <p className="text-sm font-body text-ink-light dark:text-[#a8a293] mt-1.5 italic leading-relaxed line-clamp-2">
                                                    {event.description || "Tidak ada deskripsi acara."}
                                                </p>
                                                <div className="mt-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary/80">
                                                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                                                    {event.time ? `${event.time} WIB` : "Waktu belum ditentukan"}
                                                </div>
                                            </div>
                                        </div>
                                        {index < upcomingFamilyEvents.length - 1 && index < 2 && (
                                            <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent my-2"></div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-ink-light italic py-10">belum tersedia</p>
                            )}
                        </div>
                        <div className="mt-8 pt-6 border-t border-primary/20 text-center">
                            <a href="/kalender" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark hover:text-primary transition-colors group/btn">
                                Lihat Selengkapnya
                                <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                            </a>
                        </div>
                    </div>

                    {/* Birthdays Section */}
                    <div className="bg-[#FDFBF7] dark:bg-[#211c11] p-6 md:p-8 rounded-lg border border-primary/20 shadow-vintage relative overflow-hidden h-full flex flex-col">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
                        <div className="flex items-center gap-4 mb-8 border-b border-primary/10 pb-4">
                            <div className="p-2 rounded-full bg-sepia-medium/50 dark:bg-primary/10 border border-primary/10">
                                <span className="material-symbols-outlined text-3xl text-primary">cake</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-dark dark:text-[#f3efe8]">Pengumuman Ulang Tahun</h2>
                        </div>
                        <div className="flex-grow grid grid-cols-1 gap-4 content-start">
                            {upcomingBirthdays.length > 0 ? (
                                upcomingBirthdays.map((bday, index) => (
                                    <div key={index} className="flex items-center gap-4 p-4 rounded bg-transparent hover:bg-sepia-medium/20 transition-colors border border-transparent hover:border-primary/20 group/bday">
                                        <div className="w-12 h-12 rounded-full bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-500 shadow-sm flex-shrink-0">
                                            <span className="material-symbols-outlined">cake</span>
                                        </div>
                                        <div className="flex-grow min-w-0">
                                            <h4 className="font-display font-bold text-ink-dark dark:text-[#f3efe8] text-lg truncate group-hover/bday:text-primary transition-colors">
                                                {bday.title}
                                            </h4>
                                            <p className="text-xs text-ink-light italic mt-1">{bday.dateString}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-ink-light italic py-10">belum tersedia</p>
                            )}
                        </div>
                        <div className="mt-8 pt-6 border-t border-primary/20 text-center">
                            <a href="/kalender" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-dark hover:text-primary transition-colors group/btn">
                                Lihat Kalender Ulang Tahun
                                <span className="material-symbols-outlined text-[16px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Calendar Section Removed from Home Page */}

            </main>
        </>
    );
}
