import React, { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { GamePhase, GridPos } from '../hooks/useGameEngine';
import { Tile } from './Tile';

interface MemoryGridProps {
    gridSize: { rows: number; cols: number };
    pattern: GridPos[];
    selections: GridPos[];
    phase: GamePhase;
    onTilePress: (pos: GridPos) => void;
}

export const MemoryGrid = ({ gridSize, pattern, selections, phase, onTilePress }: MemoryGridProps) => {
    const { width } = useWindowDimensions();

    // Responsive tile size calculation
    const margin = 8;
    const padding = 40;
    const availableWidth = width - padding;
    const tileSize = Math.floor((availableWidth / gridSize.cols) - margin);

    const gridOpacity = useSharedValue(1);

    useEffect(() => {
        const isHidden = phase === 'PREPARING' || phase === 'TRANSITIONING';
        gridOpacity.value = withTiming(isHidden ? 0 : 1, { duration: 1000 });
    }, [phase]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: gridOpacity.value,
        transform: [{ scale: withTiming(phase === 'MEMORIZING' || phase === 'RECALLING' ? 1 : 0.9, { duration: 1200 }) }]
    }));

    const isPosMatch = (p1: GridPos, p2: GridPos) => p1.row === p2.row && p1.col === p2.col;

    const renderGrid = () => {
        const rows = [];
        for (let r = 0; r < gridSize.rows; r++) {
            const cols = [];
            for (let c = 0; c < gridSize.cols; c++) {
                const pos = { row: r, col: c };
                const isHighlighted = phase === 'MEMORIZING' && pattern.some(p => isPosMatch(p, pos));
                const isSelected = selections.some(p => isPosMatch(p, pos));
                const isCorrect = pattern.some(p => isPosMatch(p, pos));
                const isWrong = isSelected && !isCorrect;
                const isAnalyzing = phase === 'ANALYZING';

                cols.push(
                    <Tile
                        key={`${r}-${c}`}
                        pos={pos}
                        size={tileSize}
                        isHighlighted={isHighlighted}
                        isSelected={isSelected}
                        isCorrect={isCorrect}
                        isWrong={isWrong}
                        isAnalyzing={isAnalyzing}
                        onPress={onTilePress}
                        enteringDelay={(r * gridSize.cols + c) * 40}
                    />
                );
            }
            rows.push(<View key={r} style={styles.row}>{cols}</View>);
        }
        return rows;
    };

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            {renderGrid()}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    row: {
        flexDirection: 'row',
    },
});
