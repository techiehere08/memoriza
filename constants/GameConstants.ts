/**
 * Memora Game Constants
 */
export const GameConstants = {
    INITIAL_LEVEL: 1,
    INITIAL_LIVES: 3,
    MAX_LIVES: 3,

    // Grid Rules (FR-2.1.2)
    MIN_GRID_SIZE: 3,
    MAX_GRID_SIZE: 7,
    PLATEAU_GRID_SIZE: 6,
    PLATEAU_LEVEL: 18,

    // Pattern Rules (FR-1.1.3)
    TILES_PER_LEVEL_FORMULA: (level: number) => level + 2,

    // Timing
    MEMORIZATION_TIME_SECONDS: 3,
    ANALYSIS_WINDOW_SECONDS: 5,
    TRANSITION_DURATION_MS: 3000,

    // Grace Period (FR-2.3.1)
    GRACE_PERIOD_START_LEVEL: 10,

    // Storage Keys
    STORAGE_KEYS: {
        HIGH_SCORE: 'memora_high_score',
        CURRENT_LEVEL: 'memora_current_level',
        AUDIO_MUTED: 'memora_audio_muted',
    },
};
