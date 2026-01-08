"use client";

import React from "react";

const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

const daysOfWeek = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

// Event Data for 2026 (extracted from user request)
const events_2026: Record<string, { title: string; type: "holiday" | "special" }> = {
    "1-1": { title: "Tahun Baru", type: "holiday" },
    "2-14": { title: "Reuni Kecil", type: "special" },
    "3-20": { title: "Idul Fitri (Perkiraan)", type: "holiday" },
    "4-21": { title: "Hari Kartini", type: "special" },
    "5-12": { title: "Ulang Tahun Nenek", type: "special" },
    "8-17": { title: "Kemerdekaan RI", type: "holiday" },
    "12-25": { title: "Hari Natal / Gathering", type: "holiday" },
};

export default function CalendarSection() {
    const year = 2026;

    const getCalendarDays = (monthIndex: number) => {
        const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
        const startDay = new Date(year, monthIndex, 1).getDay(); // 0 = Sunday
        const days = [];

        // Empty slots for days before the 1st
        for (let i = 0; i < startDay; i++) {
            days.push(null);
        }

        // Days 1 to daysInMonth
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i);
        }

        return days;
    };

    const renderDay = (day: number | null, monthIndex: number, colIndex: number) => {
        if (!day) return <span key={`empty-${Math.random()}`}></span>;

        const dateKey = `${monthIndex + 1}-${day}`;
        const event = events_2026[dateKey];
        const isSunday = colIndex === 0;

        let className = "h-8 w-8 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors cursor-pointer";

        // Default Styling
        if (isSunday) {
            className += " text-red-800/70 font-medium";
        }

        // Event Styling
        if (event) {
            if (event.type === "holiday") {
                // Strong highlight for public holidays (Red/Gold)
                if (dateKey === "1-1") {
                    // Special style for New Year as seen in design
                    className = "h-8 w-8 flex items-center justify-center rounded-full bg-primary text-white font-bold shadow-sm hover:shadow-md cursor-pointer";
                } else {
                    className = "h-8 w-8 flex items-center justify-center rounded-full font-bold text-primary bg-primary/10 hover:bg-primary/20 cursor-pointer";
                }
            } else {
                // Special family events
                className = "h-8 w-8 flex items-center justify-center rounded-full font-bold text-primary bg-primary/10 hover:bg-primary/20 cursor-pointer";
            }
        }

        return (
            <span
                key={day}
                className={className}
                title={event ? event.title : undefined}
            >
                {day}
            </span>
        );
    };

    return (
        <section id="kalender" className="w-full mt-20 pt-10 border-t border-primary/10">
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto relative z-10 mb-12">
                <h2 className="text-4xl md:text-5xl font-display font-normal text-ink-dark dark:text-primary tracking-tight leading-none mb-3 drop-shadow-sm">
                    Kalender <span className="text-primary-dark/90 italic font-medium ml-1">2026</span>
                </h2>
                <p className="text-lg font-body italic text-ink-light dark:text-[#a8a293] mb-6 relative inline-block px-10 tracking-wide">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-primary/40"></span>
                    Agenda & Peristiwa Keluarga Besar
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-primary/40"></span>
                </p>

                <div className="flex flex-wrap justify-center gap-4 text-sm font-display text-ink-light">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-primary/20 border border-primary/50"></span>
                        <span>Hari Penting</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-[#D4C5A9]/30 border border-ink-light/20"></span>
                        <span>Hari Ini</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {months.map((month, monthIndex) => (
                    <div
                        key={month}
                        className="bg-[#FDFBF7] dark:bg-[#211c11] p-5 rounded-lg border border-primary/20 shadow-vintage hover:shadow-lg transition-shadow duration-300"
                    >
                        <h3 className="text-center font-display text-2xl text-ink-dark dark:text-[#f3efe8] font-bold mb-4 border-b border-primary/10 pb-2">
                            {month}
                        </h3>
                        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
                            {daysOfWeek.map((day) => (
                                <span key={day}>{day}</span>
                            ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center text-sm font-body text-ink-dark dark:text-[#dcd8cc]">
                            {getCalendarDays(monthIndex).map((day, index) =>
                                renderDay(day, monthIndex, index % 7) // index % 7 gives accurate column for Sunday (0) check
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 border-t border-primary/20 pt-8 text-center text-ink-light font-serif italic text-sm">
                <p>Klik pada tanggal untuk melihat detail acara.</p>
            </div>
        </section>
    );
}
