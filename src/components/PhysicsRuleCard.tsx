"use client";

import { motion } from "framer-motion";

interface PhysicsRuleCardProps {
    angle: number;
    lift: number;
}

export default function PhysicsRuleCard({ angle, lift }: PhysicsRuleCardProps) {
    return (
        <div className="rounded-xl bg-neutral-900 p-6 shadow-2xl border border-neutral-800">
            <h3 className="mb-4 text-xl font-bold text-amber-500">Physics Breakdown</h3>

            <div className="relative h-64 w-full rounded-lg bg-neutral-950 p-4 border border-neutral-800 overflow-hidden">
                <svg viewBox="0 0 400 200" className="h-full w-full">
                    {/* Ground */}
                    <line x1="0" y1="180" x2="400" y2="180" stroke="#444" strokeWidth="2" />

                    {/* Guchhi (Pit) */}
                    <ellipse cx="100" cy="180" rx="40" ry="10" fill="#222" />

                    {/* Trajectory */}
                    <motion.path
                        d={`M 100 180 Q ${100 + angle * 3} ${180 - angle * 4} 350 50`}
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="3"
                        strokeDasharray="10 5"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    />

                    {/* Angle Indicator */}
                    <path d={`M 140 180 A 40 40 0 0 0 ${130} ${150}`} fill="none" stroke="#666" strokeWidth="1" />
                    <text x="150" y="160" fill="#888" fontSize="14">{angle}°</text>
                </svg>

                <div className="absolute top-4 right-4 text-right">
                    <div className="text-sm text-neutral-400">Vertical Lift</div>
                    <div className="text-2xl font-mono text-amber-500">{lift.toFixed(1)}x</div>
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-neutral-300">
                <div>
                    <span className="block text-neutral-500">Optimal Angle</span>
                    <span className="text-lg">{angle}°</span>
                </div>
                <div>
                    <span className="block text-neutral-500">Force Vector</span>
                    <span className="text-lg">Upward</span>
                </div>
            </div>
        </div>
    );
}
