import { useCallback, useEffect, useState } from 'react';
import { GameConstants } from '../constants/GameConstants';

export type GamePhase = 'IDLE' | 'PREPARING' | 'MEMORIZING' | 'RECALLING' | 'ANALYZING' | 'TRANSITIONING' | 'GAME_OVER';

export interface GridPos {
    row: number;
    col: number;
}

export const useGameEngine = () => {
    const [level, setLevel] = useState(GameConstants.INITIAL_LEVEL);
    const [phase, setPhase] = useState<GamePhase>('IDLE');
    const [gridSize, setGridSize] = useState({ rows: 3, cols: 3 });
    const [pattern, setPattern] = useState<GridPos[]>([]);
    const [selections, setSelections] = useState<GridPos[]>([]);
    const [lives, setLives] = useState(3); // Hearts represent mistakes in current level
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [countdown, setCountdown] = useState(GameConstants.MEMORIZATION_TIME_SECONDS);
    const [hasUsedGracePeriod, setHasUsedGracePeriod] = useState(false);

    // Calculate grid size based on level (FR-2.1.2)
    useEffect(() => {
        let rows = 3;
        let cols = 3;

        // Alternating expansion: 3x3, 3x4, 4x4, 4x5, 5x5...
        const totalExpansions = level - 1;
        cols += Math.ceil(totalExpansions / 2);
        rows += Math.floor(totalExpansions / 2);

        // Plateau logic (FR-2.1.3 & FR-2.1.4)
        if (level < GameConstants.PLATEAU_LEVEL) {
            rows = Math.min(rows, GameConstants.PLATEAU_GRID_SIZE);
            cols = Math.min(cols, GameConstants.PLATEAU_GRID_SIZE);
        } else {
            rows = Math.min(rows, GameConstants.MAX_GRID_SIZE);
            cols = Math.min(cols, GameConstants.MAX_GRID_SIZE);
        }

        setGridSize({ rows, cols });
    }, [level]);

    const generatePatternForLevel = useCallback((lvl: number, size: { rows: number; cols: number }) => {
        const numTiles = GameConstants.TILES_PER_LEVEL_FORMULA(lvl);
        const newPattern: GridPos[] = [];
        const used = new Set<string>();

        while (newPattern.length < numTiles) {
            const row = Math.floor(Math.random() * size.rows);
            const col = Math.floor(Math.random() * size.cols);
            const key = `${row}-${col}`;
            if (!used.has(key)) {
                used.add(key);
                newPattern.push({ row, col });
            }
        }
        setPattern(newPattern);
    }, []);

    const startLevel = useCallback(() => {
        setSelections([]);
        setLives(3); // Reset mistakes for new level attempt
        setCountdown(GameConstants.MEMORIZATION_TIME_SECONDS);
        generatePatternForLevel(level, gridSize);
        setPhase('MEMORIZING');
    }, [level, gridSize, generatePatternForLevel]);

    // Countdown timer
    useEffect(() => {
        let timer: any;
        if (phase === 'MEMORIZING' && countdown > 0) {
            timer = setTimeout(() => setCountdown(c => c - 1), 1000);
        } else if (phase === 'MEMORIZING' && countdown === 0) {
            setPhase('RECALLING');
        }
        return () => clearTimeout(timer);
    }, [phase, countdown]);

    const selectTile = (pos: GridPos) => {
        if (phase !== 'RECALLING') return;

        // Prevent selecting the same tile twice
        if (selections.some(s => s.row === pos.row && s.col === pos.col)) return;

        const isCorrect = pattern.some(p => p.row === pos.row && p.col === pos.col);
        const newSelections = [...selections, pos];
        setSelections(newSelections);

        if (!isCorrect) {
            const newLives = lives - 1;
            setLives(newLives);
            if (newLives <= 0) {
                handleFailure();
            }
        } else {
            // Check if level complete
            const correctSelections = newSelections.filter(s => pattern.some(p => p.row === s.row && p.col === s.col)).length;
            if (correctSelections === pattern.length) {
                handleSuccess();
            }
        }
    };

    const handleSuccess = () => {
        setPhase('TRANSITIONING');
        setScore(s => s + (level * 100));

        // Wait 2.5s for success pose, then start fade
        setTimeout(() => {
            setPhase('TRANSITIONING');

            // Allow 1.2s for full fade out and scale down
            setTimeout(() => {
                setPattern([]);
                setSelections([]);
                const nextLevel = level + 1;
                setLevel(nextLevel);
                setPhase('PREPARING');

                // Allow grid to expand silently, then start level (this will trigger fade-in)
                setTimeout(startLevel, 1200);
            }, 1200);
        }, 2000);
    };

    const handleFailure = () => {
        setPhase('ANALYZING');
        setCountdown(GameConstants.ANALYSIS_WINDOW_SECONDS);

        const analysisTimer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(analysisTimer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        setTimeout(() => {
            clearInterval(analysisTimer);

            // Phase transition to hide grid first
            setPhase('TRANSITIONING');

            // Allow 1.2s for full fade out
            setTimeout(() => {
                setPattern([]);
                setSelections([]);
                setLevel(prev => Math.max(1, prev - 1));
                setPhase('PREPARING');

                // Wait for grid expansion, then start level
                setTimeout(startLevel, 1200);
            }, 1200);
        }, GameConstants.ANALYSIS_WINDOW_SECONDS * 1000);
    };

    const resetGame = () => {
        setLevel(GameConstants.INITIAL_LEVEL);
        setLives(GameConstants.INITIAL_LIVES);
        setScore(0);
        setHasUsedGracePeriod(false);
        startLevel();
    };

    return {
        level,
        phase,
        gridSize,
        pattern,
        selections,
        lives,
        score,
        highScore,
        countdown,
        selectTile,
        startLevel,
        resetGame,
        setHighScore,
        setLevel,
        setScore,
        setLives,
    };
};
