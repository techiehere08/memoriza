import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { Colors } from '../constants/Colors';
import { GridPos } from '../hooks/useGameEngine';

interface TileProps {
    pos: GridPos;
    size: number;
    isHighlighted: boolean;
    isSelected: boolean;
    isCorrect: boolean;
    isWrong: boolean;
    isAnalyzing: boolean;
    onPress: (pos: GridPos) => void;
    enteringDelay?: number;
}

export const Tile = ({
    pos,
    size,
    isHighlighted,
    isSelected,
    isCorrect,
    isWrong,
    isAnalyzing,
    onPress,
    enteringDelay,
}: TileProps) => {
    const flipAnim = useSharedValue(0);
    const scale = useSharedValue(0.3);
    const opacity = useSharedValue(0);

    const isFlipped = isHighlighted || isSelected || (isAnalyzing && (isCorrect || isWrong));
    const pulseAnim = useSharedValue(1);

    useEffect(() => {
        opacity.value = withDelay(enteringDelay || 0, withTiming(1, { duration: 600 }));
        scale.value = withDelay(enteringDelay || 0, withSpring(1, { damping: 12 }));
    }, []);

    useEffect(() => {
        flipAnim.value = withSpring(isFlipped ? 180 : 0, {
            damping: 12,
            stiffness: 120,
            mass: 0.8,
        });

        if (isHighlighted && !isAnalyzing) {
            pulseAnim.value = withRepeat(
                withSequence(
                    withTiming(1.1, { duration: 400 }),
                    withTiming(1, { duration: 400 })
                ),
                -1,
                true
            );
        } else {
            pulseAnim.value = withTiming(1);
        }
    }, [isFlipped, isHighlighted, isAnalyzing]);

    const containerStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ scale: pulseAnim.value * scale.value }]
    }));

    const frontStyle = useAnimatedStyle(() => {
        const rotateValue = interpolate(flipAnim.value, [0, 180], [0, 180]);
        return {
            transform: [
                { perspective: 1000 },
                { rotateY: `${rotateValue}deg` },
            ],
            backfaceVisibility: 'hidden',
        };
    });

    const backStyle = useAnimatedStyle(() => {
        const rotateValue = interpolate(flipAnim.value, [0, 180], [180, 360]);
        let backgroundColor = Colors.tileActive;
        let shadowColor = Colors.accentCyan;

        if (isAnalyzing) {
            backgroundColor = isCorrect ? Colors.tileSuccess : Colors.tileError;
            shadowColor = isCorrect ? Colors.successGreen : Colors.alertCoral;
        } else if (isSelected && isWrong) {
            backgroundColor = Colors.tileError;
            shadowColor = Colors.alertCoral;
        }

        return {
            transform: [
                { perspective: 1000 },
                { rotateY: `${rotateValue}deg` },
            ],
            backgroundColor,
            shadowColor,
            backfaceVisibility: 'hidden',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: 12,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.6,
            shadowRadius: 10,
            elevation: 8,
        };
    });

    const handlePress = () => {
        onPress(pos);
    };

    return (
        <Pressable
            onPress={handlePress}
            style={({ pressed }) => [
                {
                    width: size,
                    height: size,
                    margin: 4,
                    transform: [{ scale: pressed ? 0.92 : 1 }]
                }
            ]}
        >
            <Animated.View style={[styles.tileContainer, containerStyle]}>
                <Animated.View style={[styles.tileBack, backStyle]} />
                <Animated.View style={[styles.tileFront, frontStyle]} />
            </Animated.View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    tileContainer: {
        flex: 1,
    },
    tileFront: {
        flex: 1,
        borderRadius: 12,
        backgroundColor: Colors.glass,
        borderWidth: 1.5,
        borderColor: Colors.glassBorder,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    tileBack: {
        borderRadius: 12,
    },
});
