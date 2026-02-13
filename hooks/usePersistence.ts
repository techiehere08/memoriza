import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { GameConstants } from '../constants/GameConstants';

export const usePersistence = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    const saveData = async (level: number, highScore: number) => {
        try {
            await AsyncStorage.multiSet([
                [GameConstants.STORAGE_KEYS.CURRENT_LEVEL, level.toString()],
                [GameConstants.STORAGE_KEYS.HIGH_SCORE, highScore.toString()],
            ]);
        } catch (e) {
            console.error('Failed to save data', e);
        }
    };

    const loadData = async () => {
        try {
            const values = await AsyncStorage.multiGet([
                GameConstants.STORAGE_KEYS.CURRENT_LEVEL,
                GameConstants.STORAGE_KEYS.HIGH_SCORE,
            ]);

            const level = values[0][1] ? parseInt(values[0][1]) : GameConstants.INITIAL_LEVEL;
            const highScore = values[1][1] ? parseInt(values[1][1]) : 0;

            return { level, highScore };
        } catch (e) {
            console.error('Failed to load data', e);
            return { level: GameConstants.INITIAL_LEVEL, highScore: 0 };
        } finally {
            setIsLoaded(true);
        }
    };

    const clearData = async () => {
        try {
            await AsyncStorage.multiRemove([
                GameConstants.STORAGE_KEYS.CURRENT_LEVEL,
                GameConstants.STORAGE_KEYS.HIGH_SCORE,
            ]);
        } catch (e) {
            console.error('Failed to clear data', e);
        }
    };

    return { saveData, loadData, clearData, isLoaded };
};
