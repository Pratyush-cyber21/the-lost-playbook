export interface EquipmentItem {
    name: string;
    spec: string;
    material?: string;
    shape?: string;
}

export interface GameRules {
    setup: string;
    strike: string;
    scoring: string;
    out_conditions: string[];
}

export interface ModernRules {
    fouls: string;
    tournament_mode: string;
}

export interface GamePhysics {
    strike_angle: number;
    lift_coefficient: number;
}

export interface Game {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: 'Traditional' | 'Modern';
    history: string;
    playerCount: string;
    equipment: {
        danda?: EquipmentItem;
        gilli?: EquipmentItem;
        [key: string]: EquipmentItem | undefined;
    };
    rules: GameRules;
    stepByStepRules: string[];
    standardPlay?: string[];
    deepDive?: {
        heritage: string;
        foulGlossary: { term: string; description: string }[];
        winningStrategies: string[];
    };
    modern_rules: ModernRules;
    proLeagueStatus?: string;
    physics?: GamePhysics;
}
