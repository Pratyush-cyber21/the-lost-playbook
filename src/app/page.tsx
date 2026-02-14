"use client";

import Link from "next/link";
import games from "@/data/games.json";
import { ArrowRight, Search, Zap, BookOpen } from "lucide-react";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<'All' | 'Traditional' | 'Modern'>('All');

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === 'All' || game.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filter]);

  return (
    <main className="flex min-h-screen flex-col items-center p-6 text-slate-100 font-sans selection:bg-amber-500/30">

      {/* Header Section */}
      <div className="max-w-4xl text-center mt-12 mb-12">
        <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 drop-shadow-lg">
          The Lost Playbook
        </h1>
        <p className="text-lg text-slate-300 font-light max-w-2xl mx-auto">
          Preserving the rules, culture, and spirit of Indian games.
          <br />From ancient fields to modern battlegrounds.
        </p>
      </div>

      {/* Controls Section */}
      <div className="w-full max-w-6xl mb-12 flex flex-col md:flex-row gap-6 items-center justify-between sticky top-4 z-50 bg-white/5 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-2xl">

        {/* Search */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all placeholder:text-slate-500 text-slate-100"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 bg-white/5 p-1.5 rounded-xl border border-white/10">
          {(['All', 'Traditional', 'Modern'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${filter === cat
                ? 'bg-amber-500 text-slate-900 shadow-lg shadow-amber-500/20 font-bold'
                : 'text-slate-400 hover:text-slate-100 hover:bg-white/10'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl pb-20">
        <AnimatePresence>
          {filteredGames.map((game) => (
            <motion.div
              key={game.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href={`/games/${game.slug}`}
                className="group relative flex flex-col h-full rounded-2xl bg-white/5 overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-900/10 backdrop-blur-sm"
              >
                {/* Card Header Gradient */}
                <div className={`h-2 w-full ${game.category === 'Traditional' ? 'bg-amber-600' : 'bg-emerald-500'}`} />

                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold uppercase tracking-widest px-2 py-1 rounded bg-black/40 backdrop-blur-md ${game.category === 'Traditional' ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {game.category}
                    </span>
                    {game.proLeagueStatus && <Zap className="h-4 w-4 text-yellow-400" fill="currentColor" />}
                  </div>

                  <h2 className="mb-3 text-3xl font-bold font-serif text-slate-100 group-hover:text-amber-500 transition-colors">{game.title}</h2>
                  <p className="mb-6 text-sm text-slate-400 line-clamp-3 leading-relaxed flex-grow font-light">
                    {game.description}
                  </p>

                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <span className="text-xs text-slate-500 font-mono">{game.playerCount}</span>
                    <div className="flex items-center text-white font-medium text-sm group-hover:translate-x-1 transition-transform">
                      Playbook <ArrowRight className="ml-2 h-4 w-4 text-amber-500" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredGames.length === 0 && (
          <div className="col-span-full py-20 text-center text-neutral-500">
            <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p>No games found in the archives.</p>
            <button
              onClick={() => { setFilter('All'); setSearchTerm('') }}
              className="mt-4 text-amber-500 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
