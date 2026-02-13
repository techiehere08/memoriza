import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Colors } from '../constants/Colors';

interface InstructionsProps {
    onBack: () => void;
}

export const Instructions = ({ onBack }: InstructionsProps) => {
    return (
        <Animated.View entering={FadeIn} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={28} color={Colors.accentCyan} />
                </TouchableOpacity>
                <Text style={styles.title}>How to Play</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <InstructionStep
                    icon="eye-outline"
                    title="Observe"
                    text="At the start of each level, a pattern of tiles will flash. Memorize their positions before the timer runs out."
                    color={Colors.accentCyan}
                />
                <InstructionStep
                    icon="finger-print-outline"
                    title="Recall"
                    text="Tap the tiles that were part of the pattern. Be careful—you only have 3 lives!"
                    color={Colors.gold}
                />
                <InstructionStep
                    icon="trending-up-outline"
                    title="Progress"
                    text="Complete levels to increase the grid size and pattern complexity. How far can you go?"
                    color={Colors.successGreen}
                />
                <InstructionStep
                    icon="shield-checkmark-outline"
                    title="Grace Period"
                    text="After Level 10, failure doesn't mean the end. You'll get one 'Another Chance' to retry the level."
                    color={Colors.alertCoral}
                />
            </ScrollView>

            <TouchableOpacity style={styles.continueButton} onPress={onBack}>
                <Text style={styles.continueButtonText}>GOT IT</Text>
            </TouchableOpacity>
        </Animated.View>
    );
};

const InstructionStep = ({ icon, title, text, color }: { icon: any, title: string, text: string, color: string }) => (
    <View style={styles.stepContainer}>
        <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
            <Ionicons name={icon} size={32} color={color} />
        </View>
        <View style={styles.stepTextContainer}>
            <Text style={[styles.stepTitle, { color }]}>{title}</Text>
            <Text style={styles.stepText}>{text}</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 25,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 40,
    },
    backButton: {
        marginRight: 20,
    },
    title: {
        color: Colors.textPrimary,
        fontSize: 28,
        fontWeight: '800',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    stepContainer: {
        flexDirection: 'row',
        marginBottom: 35,
        alignItems: 'center',
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20,
    },
    stepTextContainer: {
        flex: 1,
    },
    stepTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 5,
    },
    stepText: {
        color: Colors.textSecondary,
        fontSize: 16,
        lineHeight: 22,
    },
    continueButton: {
        backgroundColor: Colors.accentCyan,
        paddingVertical: 18,
        borderRadius: 35,
        alignItems: 'center',
        marginBottom: 40,
    },
    continueButtonText: {
        color: '#0F172A',
        fontSize: 18,
        fontWeight: '800',
    },
});
