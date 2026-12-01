import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export async function setStorageItem(key: string, value: string) {
  if (Platform.OS === 'web') {
    try {
      localStorage.setItem(key, value);
    }
    catch (e) {
      console.error('Local storage is unavailable:', e);
    }
  }
  else {
    await SecureStore.setItemAsync(key, value);
  }
}

export async function removeStorageItem(key: string) {
  if (Platform.OS === 'web') {
    try {
      localStorage.removeItem(key);
    }
    catch (e) {
      console.error('Local storage is unavailable:', e);
    }
  }
  else {
    await SecureStore.deleteItemAsync(key);
  }
}

export function getStorageItem(key: string): string | null {
  let value: string | null = '';
  if (Platform.OS === 'web') {
    try {
      if (typeof localStorage !== 'undefined') {
        value = localStorage.getItem(key);
      }
    }
    catch (e) {
      console.error('Local storage is unavailable:', e);
    }
  }
  else {
    SecureStore.getItemAsync(key).then(value => {
      value = value;
    });
  }

  return value;
}
