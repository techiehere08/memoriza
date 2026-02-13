import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut, SlideInRight } from 'react-native-reanimated';
import { Colors } from '../constants/Colors';

interface LevelOverlayProps {
    level: number;
}

export const LevelOverlay = ({ level }: LevelOverlayProps) => (
    <Animated.View
        entering={FadeIn.duration(800)}
        exiting={FadeOut.duration(500)}
        style={styles.overlay}
    >
        <Animated.View entering={SlideInRight.delay(200).springify().damping(12)}>
            <Text style={styles.levelText}>LEVEL {level}</Text>
        </Animated.View>
        <Animated.Text entering={FadeIn.delay(600)} style={styles.subText}>Get ready...</Animated.Text>
    </Animated.View>
);

interface CountdownOverlayProps {
    countdown: number;
}

export const CountdownOverlay = ({ countdown }: CountdownOverlayProps) => (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.timerContainer}>
        <Animated.Text
            key={countdown}
            entering={SlideInRight.springify()}
            style={styles.timerText}
        >
            {countdown}
        </Animated.Text>
    </Animated.View>
);

interface GameOverOverlayProps {
    score: number;
    onReset: () => void;
}


export const GameOverOverlay = ({ score, onReset }: GameOverOverlayProps) => (
    <Animated.View entering={FadeIn} style={styles.gameOverContainer}>
        <Text style={styles.gameOverTitle}>GAME OVER</Text>
        <Text style={styles.finalScore}>Final Score: {score}</Text>
        <TouchableOpacity style={styles.button} onPress={onReset}>
            <Text style={styles.buttonText}>TRY AGAIN</Text>
        </TouchableOpacity>
    </Animated.View>
);

interface AnalysisOverlayProps {
    level: number;
    countdown: number;
}

export const AnalysisOverlay = ({ level, countdown }: AnalysisOverlayProps) => (
    <Animated.View
        entering={FadeIn.duration(400)}
        exiting={FadeOut.duration(400)}
        style={styles.analysisBanner}
    >
        <View style={styles.analysisIconContainer}>
            <Ionicons name="alert-circle" size={24} color="#FFFFFF" />
        </View>
        <View style={styles.analysisTextContainer}>
            <Text style={styles.analysisBannerTitle}>OOPS!</Text>
            <Text style={styles.analysisBannerMsg}>
                {level > 1 ? `Returning to Level ${level - 1}` : 'Starting over'} in {countdown}s
            </Text>
        </View>
    </Animated.View>
);
interface ResetModalProps {
    isVisible: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}

export const ResetModal = ({ isVisible, onCancel, onConfirm }: ResetModalProps) => {
    if (!isVisible) return null;

    return (
        <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.modalBackdrop}>
            <Animated.View
                entering={FadeInDown.duration(600).springify().damping(28).stiffness(100)}
                style={styles.modalCard}
            >
                <View style={styles.modalIconCircle}>
                    <Ionicons name="trash-outline" size={32} color={Colors.alertCoral} />
                </View>

                <Text style={styles.modalTitle}>Clear Progress?</Text>
                <Text style={styles.modalMessage}>
                    This will permanently delete your current level and high score records.
                </Text>

                <View style={styles.modalButtons}>
                    <TouchableOpacity style={styles.modalCancelBtn} onPress={onCancel}>
                        <Text style={styles.modalCancelText}>Keep It</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.modalConfirmBtn} onPress={onConfirm}>
                        <Text style={styles.modalConfirmText}>Reset All</Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>
        </Animated.View>
    );
};

// Note: Level demotion text is hardcoded to "previous" in hook,
// so "next level" logic in engine will handle the actual number.

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
    },
    levelText: {
        color: Colors.accentCyan,
        fontSize: 48,
        fontWeight: '900',
        letterSpacing: 4,
    },
    subText: {
        color: Colors.textSecondary,
        fontSize: 18,
        marginTop: 10,
    },
    timerContainer: {
        position: 'absolute',
        top: 150,
        alignSelf: 'center',
    },
    timerText: {
        color: Colors.gold,
        fontSize: 64,
        fontWeight: '900',
    },
    gameOverContainer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 200,
    },
    gameOverTitle: {
        color: Colors.alertCoral,
        fontSize: 56,
        fontWeight: '900',
        marginBottom: 20,
    },
    finalScore: {
        color: Colors.textPrimary,
        fontSize: 24,
        marginBottom: 40,
    },
    button: {
        backgroundColor: Colors.accentCyan,
        paddingHorizontal: 40,
        paddingVertical: 15,
        borderRadius: 30,
    },
    buttonText: {
        color: '#0F172A',
        fontSize: 20,
        fontWeight: '700',
    },
    analysisBanner: {
        position: 'absolute',
        bottom: 50, // Move to bottom to avoid overlapping with grid/header
        left: 20,
        right: 20,
        backgroundColor: Colors.alertCoral,
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        zIndex: 150,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 10,
    },
    analysisIconContainer: {
        marginRight: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        padding: 6,
        borderRadius: 10,
    },
    analysisTextContainer: {
        flex: 1,
    },
    analysisBannerTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '900',
        letterSpacing: 1,
    },
    analysisBannerMsg: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        opacity: 0.95,
    },
    modalBackdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 500,
        padding: 30,
    },
    modalCard: {
        width: '100%',
        backgroundColor: 'rgba(30, 41, 59, 0.98)',
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 15,
    },
    modalIconCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(255, 107, 157, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    modalTitle: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: '900',
        marginBottom: 12,
        textAlign: 'center',
    },
    modalMessage: {
        color: Colors.textSecondary,
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    modalButtons: {
        flexDirection: 'row',
        width: '100%',
        gap: 12,
    },
    modalCancelBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 14,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        alignItems: 'center',
    },
    modalCancelText: {
        color: Colors.textPrimary,
        fontSize: 16,
        fontWeight: '700',
    },
    modalConfirmBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 14,
        backgroundColor: Colors.alertCoral,
        alignItems: 'center',
    },
    modalConfirmText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '800',
    },
});
