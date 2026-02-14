"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, Scroll, ShieldAlert, Trophy } from "lucide-react";
import { useState } from "react";
import { Game } from "@/types/game";

interface DeepDiveProps {
    game: Game;
}

export default function DeepDiveSection({ game }: DeepDiveProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'heritage' | 'glossary' | 'strategy'>('heritage');

    if (!game.deepDive) return null;

    return (
        <>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                className="w-full mt-4 flex items-center justify-center gap-2 bg-neutral-900/50 hover:bg-neutral-800 border border-neutral-700 p-4 rounded-xl text-amber-500 font-serif tracking-widest uppercase text-sm transition-colors"
            >
                <BookOpen size={18} />
                Open Deep Dive Archive
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-12">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-5xl h-full max-h-[85vh] bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden flex flex-col shadow-2xl shadow-amber-900/10"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-8 border-b border-neutral-800 bg-neutral-900/30">
                                <div>
                                    <h2 className="text-3xl font-serif text-amber-500 mb-1">{game.title}</h2>
                                    <p className="text-neutral-500 text-sm uppercase tracking-widest">The Lost Playbook Archive</p>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Content Layout */}
                            <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
                                {/* Sidebar Navigation */}
                                <div className="lg:w-64 bg-neutral-900/20 border-r border-neutral-800 p-6 flex flex-col gap-2">
                                    <button
                                        onClick={() => setActiveTab('heritage')}
                                        className={`flex items-center gap-3 p-4 rounded-xl text-left transition-all ${activeTab === 'heritage' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
                                    >
                                        <Scroll size={20} />
                                        <span className="font-medium">Heritage</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('glossary')}
                                        className={`flex items-center gap-3 p-4 rounded-xl text-left transition-all ${activeTab === 'glossary' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
                                    >
                                        <ShieldAlert size={20} />
                                        <span className="font-medium">Foul Glossary</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('strategy')}
                                        className={`flex items-center gap-3 p-4 rounded-xl text-left transition-all ${activeTab === 'strategy' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
                                    >
                                        <Trophy size={20} />
                                        <span className="font-medium">Pro-Strategies</span>
                                    </button>
                                </div>

                                {/* Main Content Area */}
                                <div className="flex-1 overflow-y-auto p-8 lg:p-12 scrollbar-thin scrollbar-thumb-neutral-800 text-lg leading-relaxed text-neutral-300">
                                    <AnimatePresence mode="wait">
                                        {activeTab === 'heritage' && (
                                            <motion.div
                                                key="heritage"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="prose prose-invert prose-lg max-w-none"
                                            >
                                                <h3 className="text-2xl font-serif text-white mb-6 border-l-4 border-amber-500 pl-4">{game.deepDive.heritage ? "Origins & History" : "A Timeless Tradition"}</h3>
                                                <p className="whitespace-pre-wrap">{game.deepDive.heritage || game.history}</p>

                                                {game.standardPlay && (
                                                    <div className="mt-12 p-6 bg-neutral-900 rounded-xl border border-neutral-800">
                                                        <h4 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-4">Standard Play Procedure</h4>
                                                        <div className="space-y-4 font-mono text-sm text-neutral-400">
                                                            {game.standardPlay.map((line, i) => (
                                                                <p key={i} className={line === "" ? "h-4" : ""}>{line}</p>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </motion.div>
                                        )}

                                        {activeTab === 'glossary' && (
                                            <motion.div
                                                key="glossary"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                            >
                                                <h3 className="text-2xl font-serif text-white mb-8">Technical Foul Glossary</h3>
                                                <div className="grid gap-6">
                                                    {game.deepDive.foulGlossary.map((item, i) => (
                                                        <div key={i} className="flex gap-6 p-6 bg-neutral-900/50 rounded-xl border border-neutral-800 hover:border-amber-500/30 transition-colors">
                                                            <div className="text-red-500 mt-1">
                                                                <ShieldAlert size={24} />
                                                            </div>
                                                            <div>
                                                                <h4 className="text-xl font-bold text-white mb-2">{item.term}</h4>
                                                                <p className="text-neutral-400">{item.description}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}

                                        {activeTab === 'strategy' && (
                                            <motion.div
                                                key="strategy"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                            >
                                                <h3 className="text-2xl font-serif text-white mb-8">Tournament Winning Strategies</h3>
                                                <div className="space-y-6">
                                                    {game.deepDive.winningStrategies.map((strat, i) => (
                                                        <div key={i} className="flex gap-4">
                                                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-900/30 text-emerald-500 flex items-center justify-center font-serif text-xl border border-emerald-900/50">
                                                                {i + 1}
                                                            </div>
                                                            <p className="pt-2 text-neutral-300">{strat}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
