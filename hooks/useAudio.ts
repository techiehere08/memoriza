import AsyncStorage from '@react-native-async-storage/async-storage';
import { Audio } from 'expo-av';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GameConstants } from '../constants/GameConstants';

export const useAudio = () => {
    const [isMuted, setIsMuted] = useState(false);
    const soundRef = useRef<Audio.Sound | null>(null);

    const loadAudioState = useCallback(async () => {
        try {
            const muted = await AsyncStorage.getItem(GameConstants.STORAGE_KEYS.AUDIO_MUTED);
            if (muted !== null) {
                setIsMuted(muted === 'true');
            }
        } catch (e) {
            console.error('Failed to load audio state', e);
        }
    }, []);

    const saveAudioState = async (muted: boolean) => {
        try {
            await AsyncStorage.setItem(GameConstants.STORAGE_KEYS.AUDIO_MUTED, muted.toString());
        } catch (e) {
            console.error('Failed to save audio state', e);
        }
    };

    const startMusic = useCallback(async () => {
        try {
            if (soundRef.current) {
                await soundRef.current.unloadAsync();
            }

            const { sound } = await Audio.Sound.createAsync(
                require('../assets/audio/background-music.mp3'),
                { isLooping: true, volume: isMuted ? 0 : 0.3, shouldPlay: true }
            );
            soundRef.current = sound;
        } catch (e) {
            console.warn('Background music file missing or failed to load.', e);
        }
    }, [isMuted]);

    const stopMusic = useCallback(async () => {
        try {
            if (soundRef.current) {
                await soundRef.current.stopAsync();
            }
        } catch (e) {
            console.error('Failed to stop music', e);
        }
    }, []);

    useEffect(() => {
        loadAudioState();
    }, [loadAudioState]);

    useEffect(() => {
        return () => {
            soundRef.current?.unloadAsync();
        };
    }, []);

    const toggleMute = () => {
        const newMuted = !isMuted;
        setIsMuted(newMuted);
        saveAudioState(newMuted);
        if (soundRef.current) {
            soundRef.current.setVolumeAsync(newMuted ? 0 : 0.3);
        }
    };

    return { isMuted, toggleMute, startMusic, stopMusic };
};
