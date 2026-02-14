"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoOverlayProps {
    posterSrc?: string;
    videoSrc?: string;
}

export default function VideoOverlay({ posterSrc, videoSrc }: VideoOverlayProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [videoError, setVideoError] = useState(false);

    const handlePlay = () => {
        setIsPlaying(true);
        setVideoError(false); // Reset error state on new play attempt
    };

    return (
        <>
            <div className="group relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-neutral-800">
                {/* Simulation Poster / Background */}
                {posterSrc && (
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-opacity duration-500 opacity-60 group-hover:opacity-40"
                        style={{ backgroundImage: `url(${posterSrc})` }}
                    />
                )}

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-neutral-900/50 transition-colors group-hover:bg-neutral-900/30 z-10">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handlePlay}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                    >
                        <Play fill="currentColor" className="ml-1 h-8 w-8" />
                    </motion.button>
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 pointer-events-none">
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="text-lg font-bold text-white">The Perfect Strike</h4>
                            <p className="text-sm text-neutral-400">Simulation: 0.25x Slow Motion</p>
                        </div>
                        <div className="rounded bg-neutral-800 px-2 py-1 text-xs text-neutral-400 font-mono">
                            AI REPLAY
                        </div>
                    </div>
                </div>
            </div>

            {/* Fullscreen Video Modal */}
            <AnimatePresence>
                {isPlaying && videoSrc && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 lg:p-12">
                        {/* Close Button */}
                        <button
                            onClick={() => setIsPlaying(false)}
                            className="absolute top-6 right-6 z-50 p-3 bg-neutral-800/50 rounded-full text-white hover:bg-white hover:text-black transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 18 18" /></svg>
                        </button>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="relative w-full max-w-7xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-neutral-800"
                        >
                            <video
                                src={videoSrc}
                                className="w-full h-full object-contain"
                                autoPlay
                                controls
                                playsInline
                            />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
