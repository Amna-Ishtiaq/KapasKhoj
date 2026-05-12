import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const STORAGE_KEY = '@kapaskhoj_history';

export const useHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const storedHistory = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedHistory !== null) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('Failed to load history', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const addPrediction = async (prediction) => {
    try {
      const newHistory = [prediction, ...history];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      setHistory(newHistory);
      return true;
    } catch (error) {
      console.error('Failed to save prediction', error);
      return false;
    }
  };

  const deletePrediction = async (id) => {
    try {
      const newHistory = history.filter((item) => item.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      setHistory(newHistory);
      return true;
    } catch (error) {
      console.error('Failed to delete prediction', error);
      return false;
    }
  };

  const clearHistory = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setHistory([]);
      return true;
    } catch (error) {
      console.error('Failed to clear history', error);
      return false;
    }
  };

  return { history, loading, addPrediction, deletePrediction, clearHistory, loadHistory };
};
