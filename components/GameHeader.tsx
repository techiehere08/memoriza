import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface GameHeaderProps {
    level: number;
    score: number;
    lives: number;
    isMuted: boolean;
    onToggleMute: () => void;
}

export const GameHeader = ({ level, score, lives, isMuted, onToggleMute }: GameHeaderProps) => {
    const renderHearts = () => {
        const hearts = [];
        for (let i = 0; i < 3; i++) {
            hearts.push(
                <Ionicons
                    key={i}
                    name={i < lives ? "heart" : "heart-outline"}
                    size={24}
                    color={i < lives ? Colors.alertCoral : Colors.neutralGray}
                    style={styles.heart}
                />
            );
        }
        return hearts;
    };

    return (
        <View style={styles.container}>
            <View style={styles.left}>
                {renderHearts()}
            </View>

            <View style={styles.center}>
                <Text style={styles.levelLabel}>LEVEL</Text>
                <Text style={styles.levelValue}>{level}</Text>
            </View>

            <View style={styles.right}>
                <View style={styles.scoreContainer}>
                    <Text style={styles.scoreLabel}>SCORE</Text>
                    <Text style={styles.scoreText}>{score.toLocaleString()}</Text>
                </View>
                <TouchableOpacity style={styles.muteButton} onPress={onToggleMute}>
                    <Ionicons
                        name={isMuted ? "volume-mute" : "volume-high"}
                        size={20}
                        color={Colors.accentCyan}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
        width: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    left: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    right: {
        flex: 1.2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    levelLabel: {
        color: Colors.accentCyan,
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 2,
        opacity: 0.8,
        marginBottom: -2,
    },
    levelValue: {
        color: Colors.textPrimary,
        fontSize: 28,
        fontWeight: '900',
        textShadowColor: 'rgba(0, 217, 255, 0.4)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    scoreContainer: {
        alignItems: 'flex-end',
        marginRight: 10,
    },
    scoreLabel: {
        color: Colors.gold,
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 2,
        opacity: 0.8,
    },
    scoreText: {
        color: Colors.textPrimary,
        fontSize: 28,
        fontFamily: 'System',
        fontWeight: '900',
        textShadowColor: 'rgba(255, 215, 0, 0.4)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    muteButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    heart: {
        marginHorizontal: 3,
        textShadowColor: 'rgba(255, 107, 157, 0.6)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
    },
});
