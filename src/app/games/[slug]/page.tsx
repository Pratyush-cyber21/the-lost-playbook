import { notFound } from "next/navigation";
import games from "@/data/games.json";
import HeroHeader from "@/components/HeroHeader";
import PhysicsRuleCard from "@/components/PhysicsRuleCard";
// Force re-import to clear cache issues if any
import VideoOverlay from "@/components/VideoOverlay";
import AICoach from "@/components/AICoach";
import DeepDiveSection from "@/components/DeepDiveSection";
import { Game } from "@/types/game";

// This simulates fetching data. In a real app, this might be an API call.
async function getGame(slug: string): Promise<Game | undefined> {
    return games.find((g) => g.slug === slug) as Game | undefined;
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) {
        notFound();
    }

    return (
        <main className="min-h-screen text-slate-200 pb-20">
            <HeroHeader
                title={game.title}
                subtitle="The Ancient Art of Strike & Defend"
                imageSrc="/images/village-field.png"
                backgroundImage={`/images/backgrounds/${game.id}_hero.jpg`}
            />

            <div className="container mx-auto px-6 -mt-20 relative z-20">
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <section className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl">
                            <h2 className="text-3xl font-bold mb-4 font-serif text-amber-500">Origins & History</h2>
                            <p className="text-lg text-slate-300 leading-relaxed font-light">
                                {game.history}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-6 font-serif">The Equipment</h2>
                            <div className="grid gap-6 md:grid-cols-2">
                                {game.equipment.danda && (
                                    <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-amber-500/30 transition-colors">
                                        <h3 className="text-xl font-semibold mb-2 font-serif text-slate-100">{game.equipment.danda.name}</h3>
                                        <div className="text-slate-400 text-sm mb-2">{game.equipment.danda.spec}</div>
                                        <div className="text-amber-500 text-xs uppercase tracking-wider font-bold">Material: {game.equipment.danda.material}</div>
                                    </div>
                                )}
                                {game.equipment.gilli && (
                                    <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-amber-500/30 transition-colors">
                                        <h3 className="text-xl font-semibold mb-2 font-serif text-slate-100">{game.equipment.gilli.name}</h3>
                                        <div className="text-slate-400 text-sm mb-2">{game.equipment.gilli.spec}</div>
                                        <div className="text-amber-500 text-xs uppercase tracking-wider font-bold">Shape: {game.equipment.gilli.shape}</div>
                                    </div>
                                )}
                                {/* Dynamic Equipment Rendering for other games */}
                                {Object.entries(game.equipment).map(([key, item]) => {
                                    if (key === 'danda' || key === 'gilli' || !item) return null;
                                    return (
                                        <div key={key} className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-amber-500/30 transition-colors">
                                            <h3 className="text-xl font-semibold mb-2 font-serif text-slate-100">{item.name}</h3>
                                            <div className="text-slate-400 text-sm mb-2">{item.spec}</div>
                                            {item.material && <div className="text-amber-500 text-xs uppercase tracking-wider font-bold">Material: {item.material}</div>}
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold mb-6 font-serif">How to Play</h2>
                            <div className="space-y-6">
                                {/* Step-by-step Rules */}
                                {game.stepByStepRules.map((rule, index) => (
                                    <div key={index} className="flex gap-4 items-start">
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-500 text-slate-900 flex items-center justify-center font-bold shadow-lg shadow-amber-500/20">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <p className="text-slate-300 pt-1 font-light">{rule}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8">
                                <h4 className="text-xl font-semibold mb-3 text-red-400 font-serif">Out Conditions</h4>
                                <ul className="list-disc list-inside text-slate-400 space-y-1 font-light">
                                    {game.rules.out_conditions.map((condition, index) => (
                                        <li key={index}>{condition}</li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        <section className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-xl backdrop-blur-sm">
                            <h2 className="text-2xl font-bold mb-4 font-serif text-emerald-400">Tournament Mode</h2>
                            <p className="text-slate-300 mb-4 font-light">{game.modern_rules.tournament_mode}</p>
                            <div className="p-4 bg-red-950/30 border border-red-500/20 rounded-lg">
                                <span className="font-bold text-red-400 block mb-1">Foul Rules</span>
                                <span className="text-sm text-slate-400">{game.modern_rules.fouls}</span>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar / Interactive Elements */}
                    <div className="space-y-8">
                        <div className="sticky top-8">
                            <div>
                                <h3 className="text-lg font-bold mb-4 text-slate-400 uppercase tracking-widest text-xs font-serif">Simulation</h3>
                                <VideoOverlay
                                    posterSrc={`/images/simulations/${game.slug}_simulation.png`}
                                    videoSrc={`/videos/${game.id}_simulation.mp4`}
                                />
                            </div>

                            {game.physics && (
                                <div className="mt-8">
                                    <h3 className="text-lg font-bold mb-4 text-slate-400 uppercase tracking-widest text-xs font-serif">Physics Engine</h3>
                                    <PhysicsRuleCard angle={game.physics.strike_angle} lift={game.physics.lift_coefficient} />
                                </div>
                            )}

                            <div className="mt-8 p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
                                <h3 className="text-lg font-bold mb-4 text-slate-400 uppercase tracking-widest text-xs font-serif">At a Glance</h3>
                                <div className="space-y-4 text-sm">
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span className="text-slate-500">Category</span>
                                        <span className={game.category === 'Traditional' ? 'text-amber-500' : 'text-emerald-500'}>{game.category}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span className="text-slate-500">Players</span>
                                        <span className="text-slate-200">{game.playerCount}</span>
                                    </div>
                                    {game.proLeagueStatus && (
                                        <div className="flex justify-between border-b border-white/5 pb-2">
                                            <span className="text-slate-500">Pro League</span>
                                            <span className="text-yellow-400 font-medium">{game.proLeagueStatus}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Deep Dive Modal Trigger */}
                            <DeepDiveSection game={game} />
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Coach with Ultra-Deep Context */}
            <AICoach
                gameTitle={game.title}
                gameContext={`
                    ${game.description}
                    History: ${game.history}
                    Heritage: ${game.deepDive?.heritage}
                    Standard Play: ${game.standardPlay?.join('\n')}
                    Fouls: ${game.deepDive?.foulGlossary.map(f => f.term + ": " + f.description).join('; ')}
                    Strategies: ${game.deepDive?.winningStrategies.join('; ')}
                `}
            />
        </main>
    );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const game = await getGame(slug);

    if (!game) {
        return {
            title: "Game Not Found | The Lost Playbook",
        };
    }

    return {
        title: `${game.title} | The Lost Playbook`,
        description: game.deepDive?.heritage ? `${game.deepDive.heritage.slice(0, 100)}...` : game.description,
    };
}

export async function generateStaticParams() {
    return games.map((game) => ({
        slug: game.slug,
    }));
}
