"use client";

import React from "react";
import Link from "next/link";
import NextImage from "next/image";

interface FamilyMember {
    id: string;
    name: string;
    year: string;
    role: string;
    photo: string;
    link?: string; // Optional for Azwani
}

export default function SilsilahSection() {
    const [zoomLevel, setZoomLevel] = React.useState(1);

    // State for data management
    const [grandparents, setGrandparents] = React.useState<FamilyMember[]>([]);
    const [parents, setParents] = React.useState<FamilyMember[]>([
        {
            id: 'azwani-1',
            name: 'Azwani',
            role: 'Ujang',
            year: '1963 - Present',
            photo: '/indah-sari-new.png',
            link: '/silsilah/azwani' // Special link for Azwani
        }
    ]);
    const [children, setChildren] = React.useState<FamilyMember[]>([]);

    // Modal State
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [activeSection, setActiveSection] = React.useState<'grandparents' | 'parents' | 'children'>('grandparents');
    const [newItem, setNewItem] = React.useState<Omit<FamilyMember, 'id' | 'link'>>({
        name: '',
        role: '',
        year: '',
        photo: ''
    });

    const [isEditMode, setIsEditMode] = React.useState(false);

    const fileInputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setZoomLevel(0.6);
            } else {
                setZoomLevel(1);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setNewItem(prev => ({ ...prev, photo: imageUrl }));
        }
    };

    const openModal = (section: 'grandparents' | 'parents' | 'children') => {
        setActiveSection(section);
        setNewItem({ name: '', role: '', year: '', photo: '' });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const member: FamilyMember = {
            id: Date.now().toString(),
            ...newItem,
            photo: newItem.photo || 'https://www.transparenttextures.com/patterns/dust.png' // Fallback
        };

        if (activeSection === 'grandparents') setGrandparents([...grandparents, member]);
        if (activeSection === 'parents') setParents([...parents, member]);
        if (activeSection === 'children') setChildren([...children, member]);

        setIsModalOpen(false);
    };

    const handleDeleteMember = (id: string, section: 'grandparents' | 'parents' | 'children') => {
        if (confirm('Apakah Anda yakin ingin menghapus anggota ini?')) {
            if (section === 'grandparents') setGrandparents(prev => prev.filter(m => m.id !== id));
            if (section === 'parents') setParents(prev => prev.filter(m => m.id !== id));
            if (section === 'children') setChildren(prev => prev.filter(m => m.id !== id));
        }
    };

    return (
        <section id="silsilah" className="w-full mt-20 pt-10 border-t border-primary/10 relative">
            {/* Edit Mode Toggle Button */}
            <div className="absolute top-0 right-4 md:right-10 z-[60]">
                <button
                    onClick={() => setIsEditMode(!isEditMode)}
                    className={`
                        flex items-center gap-2 px-4 py-2 rounded-full font-display font-medium text-sm tracking-wider shadow-md transition-all
                        ${isEditMode
                            ? 'bg-green-600 text-[#FDFBF7] hover:bg-green-700'
                            : 'bg-vintage-gold text-vintage-ink hover:bg-[#C1A173]'}
                    `}
                >
                    <span className="material-symbols-outlined text-lg">{isEditMode ? 'save' : 'edit'}</span>
                    {isEditMode ? 'Simpan' : 'Edit'}
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
                    <div className="bg-vintage-paper w-full max-w-md rounded-lg shadow-2xl p-6 border-2 border-vintage-gold/30 relative">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-vintage-brown hover:text-red-500 transition-colors"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>

                        <h3 className="text-2xl font-display font-bold text-vintage-ink mb-6 text-center border-b border-vintage-brown/20 pb-4">
                            Tambah Anggota Keluarga
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Image Upload */}
                            <div className="flex justify-center mb-6">
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-24 h-24 rounded-full border-2 border-dashed border-vintage-brown/40 flex items-center justify-center cursor-pointer hover:border-vintage-gold hover:bg-white/50 transition-all overflow-hidden relative"
                                >
                                    {newItem.photo ? (
                                        <img src={newItem.photo} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="flex flex-col items-center">
                                            <span className="material-symbols-outlined text-3xl text-vintage-brown/50">add_a_photo</span>
                                            <span className="text-[10px] text-vintage-brown/50 mt-1">Upload</span>
                                        </div>
                                    )}
                                </div>
                                <input
                                    type="file"
                                    hidden
                                    ref={fileInputRef}
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                />
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-vintage-brown mb-1">Nama Lengkap</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-[#FDFBF7] border border-[#E4DECF] rounded px-3 py-2 text-vintage-ink focus:outline-none focus:border-vintage-gold focus:ring-1 focus:ring-vintage-gold transition-all font-serif"
                                        value={newItem.name}
                                        onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                        placeholder="Contoh: Raden Sastro"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-vintage-brown mb-1">Peran / Status</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-[#FDFBF7] border border-[#E4DECF] rounded px-3 py-2 text-vintage-ink focus:outline-none focus:border-vintage-gold focus:ring-1 focus:ring-vintage-gold transition-all font-serif"
                                            value={newItem.role}
                                            onChange={e => setNewItem({ ...newItem, role: e.target.value })}
                                            placeholder="Contoh: Kakek"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold uppercase tracking-wider text-vintage-brown mb-1">Tahun (Lahir - Wafat)</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-[#FDFBF7] border border-[#E4DECF] rounded px-3 py-2 text-vintage-ink focus:outline-none focus:border-vintage-gold focus:ring-1 focus:ring-vintage-gold transition-all font-serif"
                                            value={newItem.year}
                                            onChange={e => setNewItem({ ...newItem, year: e.target.value })}
                                            placeholder="1950 - Present"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-vintage-gold text-vintage-ink font-bold font-display uppercase tracking-widest py-3 mt-6 rounded shadow-lg hover:bg-[#C1A173] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined">save</span> Simpan Anggota
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="flex flex-col items-center justify-center gap-3 py-6 text-center mb-10 animate-[fadeIn_1s_ease-out]">
                <div className="flex items-center gap-3 mb-2 opacity-60">
                    <div className="h-px w-12 bg-vintage-brown"></div>
                    <span className="material-symbols-outlined text-vintage-brown text-sm">filter_vintage</span>
                    <div className="h-px w-12 bg-vintage-brown"></div>
                </div>
                <h2 className="text-vintage-ink text-5xl md:text-6xl font-medium tracking-tight font-display italic drop-shadow-sm">Silsilah Keluarga</h2>
                <p className="text-vintage-brown text-base font-serif tracking-wide mt-2 italic max-w-lg">"Mengukir kenangan, merajut ikatan abadi"</p>
                <p className="md:hidden text-primary/60 text-xs mt-4 animate-pulse flex items-center gap-1"><span className="material-symbols-outlined text-sm">swipe</span> Geser untuk melihat silsilah</p>
            </div>

            <div className="relative w-full overflow-x-auto pb-10 md:pb-20 pt-4 min-h-[500px] md:min-h-[900px] flex justify-center no-scrollbar">
                <div className="relative min-w-[350px] md:min-w-[1300px] flex flex-col items-center origin-top transition-transform duration-200 ease-out"
                    style={{ transform: `scale(${zoomLevel})` }}>

                    {/* SVG Diagram - Simplified/Removed as requested, but keeping container structure */}

                    {/* Level 1: Grandparents */}
                    {/* Only show section if there are grandparents OR if we are in edit mode */}
                    {(grandparents.length > 0 || isEditMode) && (
                        <div className="relative z-10 flex flex-wrap justify-center gap-12 w-full pt-4 mb-[60px]">
                            {grandparents.map((member) => (
                                <div key={member.id} className="card-modern relative flex flex-col w-[180px] h-[260px] rounded-lg overflow-hidden cursor-pointer group bg-[#FDFBF7] shadow-soft-vintage border border-[#E4DECF] hover:border-vintage-gold transition-colors animate-[fadeIn_0.5s_ease-out]">
                                    {/* Delete Button */}
                                    {isEditMode && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDeleteMember(member.id, 'grandparents'); }}
                                            className="absolute top-2 right-2 z-50 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-700"
                                            title="Hapus Anggota"
                                        >
                                            <span className="material-symbols-outlined text-lg">close</span>
                                        </button>
                                    )}
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-20"></div>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-vintage-dark bg-gradient-to-b from-[#FDFBF7]/50 to-[#E4DECF]/80">
                                        {member.photo && !member.photo.includes('dust.png') ? (
                                            <img src={member.photo} alt={member.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                        ) : (
                                            <span className="material-symbols-outlined text-4xl mb-3 text-vintage-brown drop-shadow-sm">elderly</span>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                                        <div className="absolute bottom-4 left-0 right-0 text-center">
                                            <h3 className="text-[#FDFBF7] text-xl font-bold font-display tracking-tight leading-tight">{member.name}</h3>
                                            <div className="h-px w-10 bg-[#C1A173] mx-auto my-2"></div>
                                            <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wider">{member.year}</p>
                                            <span className="mt-2 inline-block px-2 py-0.5 bg-vintage-gold text-vintage-ink text-[9px] uppercase tracking-widest font-bold">{member.role}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Add Button Grandparents */}
                            {isEditMode && grandparents.length < 2 && (
                                <div onClick={() => openModal('grandparents')} className="card-modern relative flex flex-col w-[180px] h-[260px] rounded-lg overflow-hidden cursor-pointer group bg-[#FDFBF7]/50 border-2 border-dashed border-vintage-brown/20 hover:border-vintage-gold hover:bg-[#FDFBF7] transition-all">
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                                        <div className="w-16 h-16 rounded-full bg-vintage-brown/5 flex items-center justify-center mb-3 group-hover:bg-vintage-gold/20 transition-colors">
                                            <span className="material-symbols-outlined text-3xl text-vintage-brown/40 group-hover:text-vintage-gold">add</span>
                                        </div>
                                        <h3 className="text-vintage-brown/60 text-base font-bold font-display text-center mb-1">Tambah Foto</h3>
                                        <p className="text-vintage-brown/40 text-[10px] font-serif italic">Orang Tua</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Level 2: Parents/Uncles/Aunts */}
                    <div className="relative z-10 flex flex-wrap justify-center gap-[30px] w-full mb-[60px]">
                        {parents.map((member) => (
                            member.link ? (
                                <div key={member.id} className="relative">
                                    {/* Delete Button */}
                                    {isEditMode && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDeleteMember(member.id, 'parents'); }}
                                            className="absolute top-2 right-2 z-50 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-700"
                                            title="Hapus Anggota"
                                        >
                                            <span className="material-symbols-outlined text-lg">close</span>
                                        </button>
                                    )}
                                    <Link href={member.link}>
                                        <div className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper hover:ring-2 hover:ring-primary/50 transition-all">
                                            <NextImage alt={member.name} className="object-cover group-hover:scale-105 transition-transform duration-700" src={member.photo} fill sizes="180px" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500"></div>
                                            <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                                <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">{member.name}</h3>
                                                <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">{member.year}</p>
                                                <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                                <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">{member.role}</span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ) : (
                                <div key={member.id} className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper">
                                    {/* Delete Button */}
                                    {isEditMode && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDeleteMember(member.id, 'parents'); }}
                                            className="absolute top-2 right-2 z-50 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-700"
                                            title="Hapus Anggota"
                                        >
                                            <span className="material-symbols-outlined text-lg">close</span>
                                        </button>
                                    )}
                                    <img alt={member.name} className="object-cover absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-700" src={member.photo || '/placeholder.png'} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500"></div>
                                    <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                        <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">{member.name}</h3>
                                        <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">{member.year}</p>
                                        <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                        <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">{member.role}</span>
                                    </div>
                                </div>
                            )
                        ))}

                        {/* Add Button Parents */}
                        {isEditMode && (
                            <div onClick={() => openModal('parents')} className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden cursor-pointer bg-vintage-paper/50 border-2 border-dashed border-vintage-brown/20 hover:border-vintage-gold hover:bg-vintage-paper transition-all">
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                                    <div className="w-14 h-14 rounded-full bg-vintage-brown/5 flex items-center justify-center mb-3 group-hover:bg-vintage-gold/20 transition-colors">
                                        <span className="material-symbols-outlined text-2xl text-vintage-brown/40 group-hover:text-vintage-gold">add</span>
                                    </div>
                                    <h3 className="text-vintage-brown/60 text-base font-bold font-display text-center mb-1">Tambah Foto</h3>
                                    <p className="text-vintage-brown/40 text-[10px] font-serif italic">Anak</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Level 3: Children */}
                    {/* Only show section if there are children OR if we are in edit mode */}
                    {(children.length > 0 || isEditMode) && (
                        <div className="relative z-10 flex flex-wrap justify-center gap-[30px] w-full">
                            {children.map((member) => (
                                <div key={member.id} className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden shadow-deep-vintage cursor-pointer bg-vintage-paper animate-[fadeIn_0.5s_ease-out]">
                                    {/* Delete Button */}
                                    {isEditMode && (
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDeleteMember(member.id, 'children'); }}
                                            className="absolute top-2 right-2 z-50 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-700"
                                            title="Hapus Anggota"
                                        >
                                            <span className="material-symbols-outlined text-lg">close</span>
                                        </button>
                                    )}
                                    <img alt={member.name} className="object-cover absolute inset-0 w-full h-full group-hover:scale-105 transition-transform duration-700" src={member.photo || '/placeholder.png'} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500"></div>
                                    <div className="absolute bottom-0 inset-x-0 p-4 pb-6 flex flex-col items-center text-center">
                                        <h3 className="text-[#FDFBF7] text-lg font-bold font-display tracking-wide leading-none mb-1">{member.name}</h3>
                                        <p className="text-[#C1A173] text-[10px] font-serif italic tracking-wide">{member.year}</p>
                                        <div className="w-12 border-t border-[#C1A173]/40 mt-2 mb-1"></div>
                                        <span className="text-[#E4DECF]/60 text-[10px] font-display uppercase tracking-widest">{member.role}</span>
                                    </div>
                                </div>
                            ))}

                            {/* Add Button Children */}
                            {isEditMode && (
                                <div onClick={() => openModal('children')} className="card-modern group relative w-[180px] h-[260px] rounded-sm overflow-hidden cursor-pointer bg-vintage-paper/50 border-2 border-dashed border-vintage-brown/20 hover:border-vintage-gold hover:bg-vintage-paper transition-all">
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                                        <div className="w-14 h-14 rounded-full bg-vintage-brown/5 flex items-center justify-center mb-3 group-hover:bg-vintage-gold/20 transition-colors">
                                            <span className="material-symbols-outlined text-2xl text-vintage-brown/40 group-hover:text-vintage-gold">add</span>
                                        </div>
                                        <h3 className="text-vintage-brown/60 text-base font-bold font-display text-center mb-1">Tambah Foto</h3>
                                        <p className="text-vintage-brown/40 text-[10px] font-serif italic">Anak</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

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
        </section>
    );
}
