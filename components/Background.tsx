import React, { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';
import { Colors } from '../constants/Colors';

const STAR_COUNT = 15;

const Star = ({ index }: { index: number }) => {
    const { width, height } = useWindowDimensions();
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.5);
    const x = useSharedValue(Math.random() * width);
    const y = useSharedValue(Math.random() * height);

    useEffect(() => {
        opacity.value = withRepeat(
            withSequence(
                withDelay(Math.random() * 5000, withTiming(Math.random() * 0.4 + 0.1, { duration: 2500 })),
                withTiming(0, { duration: 2500 })
            ),
            -1,
            true
        );
        scale.value = withRepeat(
            withTiming(Math.random() * 0.5 + 0.5, { duration: 3000 }),
            -1,
            true
        );
    }, []);

    const style = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ scale: scale.value }],
        top: y.value,
        left: x.value,
    }));

    return <Animated.View style={[styles.star, style]} />;
};

export const Background = () => {
    const anim = useSharedValue(0);

    useEffect(() => {
        anim.value = withRepeat(withTiming(1, { duration: 15000 }), -1, true);
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        const backgroundColor = interpolateColor(
            anim.value,
            [0, 0.5, 1],
            [Colors.deepSpace[0], Colors.deepSpace[1], Colors.deepSpace[2]]
        );
        return { backgroundColor };
    });

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            {Array.from({ length: STAR_COUNT }).map((_, i) => (
                <Star key={i} index={i} />
            ))}
            <View style={styles.overlay} />
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.15)', // Subtle darken
    },
    star: {
        position: 'absolute',
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: '#FFF',
        shadowColor: '#FFF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 4,
        elevation: 5,
    },
});
