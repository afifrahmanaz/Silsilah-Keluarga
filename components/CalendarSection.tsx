"use client";

import React, { useState, useEffect } from "react";

const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

const daysOfWeek = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

export type UserEvent = {
    title: string;
    type: "holiday" | "cuti_bersama" | "special" | "birthday" | "family_event";
    time?: string;
    description?: string;
};

// Base Holidays and Cuti Bersama 2026 (Based on search results)
const initialEvents: Record<string, UserEvent[]> = {
    // Holidays
    "1-1": [{ title: "Tahun Baru 2026", type: "holiday" }],
    "1-16": [{ title: "Isra Mikraj Nabi Muhammad SAW", type: "holiday" }],
    "2-17": [{ title: "Tahun Baru Imlek 2577 Kongzili", type: "holiday" }],
    "3-19": [{ title: "Hari Suci Nyepi (Tahun Baru Saka 1948)", type: "holiday" }],
    "3-21": [{ title: "Hari Raya Idul Fitri 1447H", type: "holiday" }],
    "3-22": [{ title: "Hari Raya Idul Fitri 1447H", type: "holiday" }],
    "4-3": [{ title: "Wafat Yesus Kristus", type: "holiday" }],
    "4-5": [{ title: "Kebangkitan Yesus Kristus (Paskah)", type: "holiday" }],
    "5-1": [{ title: "Hari Buruh Internasional", type: "holiday" }],
    "5-14": [{ title: "Kenaikan Yesus Kristus", type: "holiday" }],
    "5-27": [{ title: "Hari Raya Idul Adha 1447H", type: "holiday" }],
    "5-31": [{ title: "Hari Raya Waisak 2570 BE", type: "holiday" }],
    "6-1": [{ title: "Hari Lahir Pancasila", type: "holiday" }],
    "6-16": [{ title: "Tahun Baru Islam 1448H", type: "holiday" }],
    "8-17": [{ title: "Hari Kemerdekaan RI", type: "holiday" }],
    "8-25": [{ title: "Maulid Nabi Muhammad SAW", type: "holiday" }],
    "12-25": [{ title: "Hari Raya Natal", type: "holiday" }],

    // Cuti Bersama
    "2-16": [{ title: "Cuti Bersama Imlek", type: "cuti_bersama" }],
    "3-18": [{ title: "Cuti Bersama Nyepi", type: "cuti_bersama" }],
    "3-20": [{ title: "Cuti Bersama Idul Fitri", type: "cuti_bersama" }],
    "3-23": [{ title: "Cuti Bersama Idul Fitri", type: "cuti_bersama" }],
    "3-24": [{ title: "Cuti Bersama Idul Fitri", type: "cuti_bersama" }],
    "5-15": [{ title: "Cuti Bersama Kenaikan Yesus Kristus", type: "cuti_bersama" }],
    "5-28": [{ title: "Cuti Bersama Idul Adha", type: "cuti_bersama" }],
    "12-24": [{ title: "Cuti Bersama Natal", type: "cuti_bersama" }],
};

type CalendarSectionProps = {
    userEvents?: Record<string, UserEvent[]>;
    setUserEvents?: React.Dispatch<React.SetStateAction<Record<string, UserEvent[]>>>;
};

export default function CalendarSection({ userEvents: propUserEvents, setUserEvents: propSetUserEvents }: CalendarSectionProps) {
    const year = 2026;

    // Internal state if props are not provided
    const [localEvents, setLocalEvents] = useState<Record<string, UserEvent[]>>(initialEvents);

    // Form State
    const [eventTitle, setEventTitle] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [eventTime, setEventTime] = useState("");
    const [eventDescription, setEventDescription] = useState("");
    const [eventType, setEventType] = useState<"birthday" | "family_event">("family_event");
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    // Use props if available, otherwise local state
    const displayEvents = propUserEvents || localEvents;
    const setEvents = propSetUserEvents || setLocalEvents;

    // Merge initial holidays into the active state on mount if using local state
    // (Simulated merge for display if using props is complex without a proper init, 
    // so we'll assume propUserEvents is fully managed or we merge visually)

    // Helper to get events for a day
    const getEventsForDay = (dateKey: string) => {
        // If strictly using props and they are empty, we might miss holidays. 
        // Strategy: Combine initialEvents + displayEvents for rendering.
        const internal = initialEvents[dateKey] || [];
        const external = displayEvents[dateKey] || [];

        // Remove duplicates based on title
        const combined = [...internal, ...external];
        const unique = combined.filter((v, i, a) => a.findIndex(t => t.title === v.title) === i);
        return unique;
    };

    const handleAddEvent = (e: React.FormEvent) => {
        e.preventDefault();
        if (!eventTitle || !eventDate) return;

        const dateParts = eventDate.split("-"); // yyyy-mm-dd
        // We need 'm-d' format. Note: input date gives 01, 02 etc.
        const month = parseInt(dateParts[1]);
        const day = parseInt(dateParts[2]);
        const dateKey = `${month}-${day}`;

        const newEvent: UserEvent = {
            title: eventTitle,
            type: eventType,
            time: eventType === 'family_event' ? eventTime : undefined,
            description: eventType === 'family_event' ? eventDescription : undefined
        };

        if (propSetUserEvents && propUserEvents) {
            propSetUserEvents(prev => ({
                ...prev,
                [dateKey]: [...(prev[dateKey] || []), newEvent]
            }));
        } else {
            setLocalEvents(prev => ({
                ...prev,
                [dateKey]: [...(prev[dateKey] || []), newEvent]
            }));
        }

        // Reset form
        setEventTitle("");
        setEventDate("");
        setEventTime("");
        setEventDescription("");
        alert("Acara berhasil ditambahkan!");
    };

    const getCalendarDays = (monthIndex: number) => {
        const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
        const startDay = new Date(year, monthIndex, 1).getDay(); // 0 = Sunday
        const days = [];
        for (let i = 0; i < startDay; i++) days.push(null);
        for (let i = 1; i <= daysInMonth; i++) days.push(i);
        return days;
    };

    const renderDay = (day: number | null, monthIndex: number, colIndex: number) => {
        if (!day) return <span key={`empty-${Math.random()}`} className="h-8 w-8"></span>;

        const dateKey = `${monthIndex + 1}-${day}`;
        const dayEvents = getEventsForDay(dateKey);
        const hasEvent = dayEvents.length > 0;
        const isSunday = colIndex === 0;

        // Priority Color logic
        let bgClass = "hover:bg-primary/10";
        let textClass = isSunday ? "text-red-800/70" : "text-ink-dark dark:text-[#dcd8cc]";
        let fontClass = "font-normal";

        if (hasEvent) {
            fontClass = "font-bold";
            // Priority: Holiday > Cuti Bersama > Birthday > Family Event
            // Check if any event in the day matches the type
            if (dayEvents.some(e => e.type === 'holiday')) {
                bgClass = "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
                textClass = "text-red-700 dark:text-red-400";
            } else if (dayEvents.some(e => e.type === 'cuti_bersama')) {
                bgClass = "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400";
                textClass = "text-blue-700 dark:text-blue-400";
            } else if (dayEvents.some(e => e.type === 'birthday')) {
                // Pink
                bgClass = "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400";
                textClass = "text-pink-700 dark:text-pink-400";
            } else if (dayEvents.some(e => e.type === 'family_event')) {
                // Yellow
                bgClass = "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
                textClass = "text-yellow-700 dark:text-yellow-400";
            } else {
                bgClass = "bg-primary/20 text-primary";
                textClass = "text-primary";
            }
        }

        return (
            <div
                key={day}
                className={`relative h-8 w-8 flex items-center justify-center rounded-full transition-all cursor-pointer ${bgClass} ${textClass} ${fontClass}`}
                onClick={() => setSelectedDate(dateKey)}
                title={dayEvents.map(e => e.title).join(", ")}
            >
                {day}
                {hasEvent && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-current opacity-70"></span>
                )}
            </div>
        );
    };

    return (
        <section id="kalender" className="w-full mt-10 pt-10 border-t border-primary/10">
            <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto relative z-10 mb-12">
                <h2 className="text-4xl md:text-5xl font-display font-normal text-ink-dark dark:text-primary tracking-tight leading-none mb-3 drop-shadow-sm">
                    Kalender <span className="text-primary-dark/90 italic font-medium ml-1">2026</span>
                </h2>
                <div className="flex flex-wrap justify-center gap-4 text-xs font-display text-ink-light mt-4">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-100 border border-red-300"></span> Libur Nasional</div>
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-100 border border-blue-300"></span> Cuti Bersama</div>
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-pink-100 border border-pink-300"></span> Ulang Tahun</div>
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-100 border border-yellow-300"></span> Acara Keluarga</div>
                </div>
            </div>

            {/* Quick Add Form Area */}
            <div className="max-w-3xl mx-auto mb-16 bg-[#FDFBF7] dark:bg-[#211c11] p-6 rounded-lg border border-primary/20 shadow-vintage">
                <h3 className="text-lg font-display font-bold text-center mb-6 text-ink-dark dark:text-[#f3efe8]">Tambah Hari Penting</h3>
                <form onSubmit={handleAddEvent}>
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-end mb-4">
                        <div className="w-full md:w-1/3">
                            <label className="block text-xs font-bold uppercase tracking-wider text-ink-light mb-1">Judul Acara</label>
                            <input
                                type="text"
                                className="w-full bg-transparent border-b border-primary/40 focus:border-primary py-2 text-sm focus:outline-none"
                                placeholder={eventType === 'birthday' ? "Contoh: Ulang Tahun Budi" : "Contoh: Arisan Keluarga"}
                                value={eventTitle}
                                onChange={(e) => setEventTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div className="w-full md:w-1/4">
                            <label className="block text-xs font-bold uppercase tracking-wider text-ink-light mb-1">Kategori</label>
                            <select
                                className="w-full bg-transparent border-b border-primary/40 focus:border-primary py-2 text-sm focus:outline-none"
                                value={eventType}
                                onChange={(e) => setEventType(e.target.value as any)}
                            >
                                <option value="family_event">Acara Keluarga</option>
                                <option value="birthday">Ulang Tahun</option>
                            </select>
                        </div>
                        <div className="w-full md:w-1/4">
                            <label className="block text-xs font-bold uppercase tracking-wider text-ink-light mb-1">Tanggal</label>
                            <input
                                type="date"
                                className="w-full bg-transparent border-b border-primary/40 focus:border-primary py-2 text-sm focus:outline-none"
                                value={eventDate}
                                onChange={(e) => setEventDate(e.target.value)}
                                min="2026-01-01"
                                max="2026-12-31"
                                required
                            />
                        </div>
                    </div>

                    {/* Additional Fields for Family Events */}
                    {eventType === 'family_event' && (
                        <div className="flex flex-col md:flex-row gap-4 items-start mb-4 animation-fade-in relative">
                            <div className="w-full md:w-1/4">
                                <label className="block text-xs font-bold uppercase tracking-wider text-ink-light mb-1">Pukul</label>
                                <input
                                    type="time"
                                    className="w-full bg-transparent border-b border-primary/40 focus:border-primary py-2 text-sm focus:outline-none"
                                    value={eventTime}
                                    onChange={(e) => setEventTime(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="w-full md:w-3/4">
                                <label className="block text-xs font-bold uppercase tracking-wider text-ink-light mb-1">Deskripsi Singkat</label>
                                <input
                                    type="text"
                                    className="w-full bg-transparent border-b border-primary/40 focus:border-primary py-2 text-sm focus:outline-none"
                                    placeholder="Contoh: Di rumah Pak Budi, dresscode batik."
                                    value={eventDescription}
                                    onChange={(e) => setEventDescription(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    <div className="w-full mt-4">
                        <button type="submit" className="w-full px-6 py-2 bg-primary text-white text-sm font-bold rounded shadow-md hover:bg-primary-dark transition-colors">
                            Simpan Acara
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {months.map((month, monthIndex) => (
                    <div key={month} className="bg-[#FDFBF7] dark:bg-[#211c11] p-5 rounded-lg border border-primary/20 shadow-vintage hover:shadow-lg transition-shadow duration-300">
                        <h3 className="text-center font-display text-xl text-ink-dark dark:text-[#f3efe8] font-bold mb-4 border-b border-primary/10 pb-2">{month}</h3>
                        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
                            {daysOfWeek.map((day) => <span key={day}>{day}</span>)}
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center text-sm font-body text-ink-dark dark:text-[#dcd8cc]">
                            {getCalendarDays(monthIndex).map((day, index) => renderDay(day, monthIndex, index % 7))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Selected Date Detail Modal/Section could go here */}
            {selectedDate && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedDate(null)}>
                    <div className="bg-[#FDFBF7] dark:bg-[#2c2619] p-6 rounded-lg shadow-2xl max-w-sm w-full border border-primary/20" onClick={e => e.stopPropagation()}>
                        <h3 className="text-xl font-display font-bold mb-4 border-b border-primary/20 pb-2">
                            {/* Format Title like "12 Januari" */}
                            {(() => {
                                const [m, d] = selectedDate.split('-');
                                return `${d} ${months[parseInt(m) - 1]}`;
                            })()}
                        </h3>
                        <div className="space-y-3">
                            {getEventsForDay(selectedDate).length === 0 ? (
                                <p className="text-ink-light italic text-sm">Tidak ada acara pada tanggal ini.</p>
                            ) : (
                                getEventsForDay(selectedDate).map((evt, idx) => (
                                    <div key={idx} className="flex flex-col gap-1 pb-2 mb-2 border-b border-primary/10 last:border-0">
                                        <div className="flex items-center gap-3">
                                            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${evt.type === 'holiday' ? 'bg-red-500' :
                                                evt.type === 'birthday' ? 'bg-blue-500' : 'bg-amber-500'
                                                }`}></span>
                                            <div>
                                                <p className="font-bold text-ink-dark dark:text-[#f3efe8]">{evt.title}</p>
                                                <p className="text-xs text-ink-light uppercase tracking-wider">{evt.type.replace('_', ' ')}</p>
                                            </div>
                                        </div>
                                        {evt.time && (
                                            <div className="ml-5 text-sm text-ink-dark/80 flex items-center gap-1">
                                                <span className="material-symbols-outlined text-[14px]">schedule</span>
                                                {evt.time}
                                            </div>
                                        )}
                                        {evt.description && (
                                            <div className="ml-5 text-sm text-ink-light italic">
                                                "{evt.description}"
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                        <button
                            className="mt-6 w-full py-2 bg-primary/10 text-primary font-bold rounded hover:bg-primary/20 transition-colors text-sm"
                            onClick={() => setSelectedDate(null)}
                        >
                            Tutup
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
