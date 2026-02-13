import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Colors } from '../constants/Colors';
import { ResetModal } from './Overlays';

interface HomeScreenProps {
    onPlay: () => void;
    onHowToPlay: () => void;
    onResetProgress: () => void;
}

export const HomeScreen = ({ onPlay, onHowToPlay, onResetProgress }: HomeScreenProps) => {
    const { width } = useWindowDimensions();
    const [isResetModalVisible, setIsResetModalVisible] = useState(false);

    const handleResetPress = () => {
        setIsResetModalVisible(true);
    };

    const handleConfirmReset = () => {
        setIsResetModalVisible(false);
        onResetProgress();
    };

    const handleCancelReset = () => {
        setIsResetModalVisible(false);
    };

    // Character count = 9, Letter spacing = 8 (absolute pixels)
    // We want the text to occupy at most 85% of the screen width
    // Formula: (width * 0.85 - (8 spaces * 8px)) / (9 characters * approx_char_width_ratio)
    // Most bold fonts have a width-to-height ratio of ~0.7
    const calculatedSize = (width * 0.85 - 64) / (9 * 0.7);
    const responsiveFontSize = Math.min(calculatedSize, 72);

    return (
        <View style={styles.container}>
            <Animated.View entering={FadeInUp.delay(200).duration(800)} style={styles.titleContainer}>
                <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={[styles.title, { fontSize: responsiveFontSize, width: width * 0.9 }]}
                >
                    MEMORIZA
                </Text>
                <Text style={styles.subtitle}>Train Your Focus</Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(500).duration(800)} style={styles.buttonContainer}>
                <TouchableOpacity style={styles.playButton} onPress={onPlay}>
                    <Text style={styles.playButtonText}>PLAY</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.infoButton} onPress={onHowToPlay}>
                    <Text style={styles.infoButtonText}>How to Play</Text>
                </TouchableOpacity>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(800).duration(800)} style={styles.footer}>
                <TouchableOpacity style={styles.resetButton} onPress={handleResetPress}>
                    <Text style={styles.resetButtonText}>Reset Progress</Text>
                </TouchableOpacity>
            </Animated.View>

            <ResetModal
                isVisible={isResetModalVisible}
                onCancel={handleCancelReset}
                onConfirm={handleConfirmReset}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 80,
    },
    title: {
        color: Colors.accentCyan,
        // Responsive font size applied via inline style
        fontWeight: '900',
        textAlign: 'center',
        letterSpacing: 8,
        textShadowColor: 'rgba(0, 217, 255, 0.6)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    subtitle: {
        color: Colors.textSecondary,
        fontSize: 18,
        letterSpacing: 4,
        textTransform: 'uppercase',
        marginTop: 10,
    },
    buttonContainer: {
        width: '100%',
        gap: 20,
    },
    playButton: {
        backgroundColor: Colors.accentCyan,
        width: '100%',
        paddingVertical: 18,
        borderRadius: 35,
        alignItems: 'center',
        shadowColor: Colors.accentCyan,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 8,
    },
    playButtonText: {
        color: '#0F172A',
        fontSize: 24,
        fontWeight: '800',
        letterSpacing: 2,
    },
    infoButton: {
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 35,
        alignItems: 'center',
    },
    infoButtonText: {
        color: Colors.textPrimary,
        fontSize: 18,
        fontWeight: '600',
    },
    footer: {
        position: 'absolute',
        bottom: 40,
        width: '100%',
        alignItems: 'center',
    },
    resetButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
    },
    resetButtonText: {
        color: Colors.alertCoral,
        fontSize: 12,
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: 2,
        opacity: 0.5,
    },
});
