import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// When testing on Android emulator, use 10.0.2.2 instead of localhost
// When testing on iOS Simulator, localhost works fine
// When testing on a physical device, you MUST use your computer's local Wi-Fi IP address (e.g. 192.168.x.x)
const getApiUrl = () => {
  // If you are using Expo Go on a real phone, change this to your computer's IP address!
  // return "http://192.168.1.100:5000/api/v1"; 

  // 1. If you are using an Android Emulator (Genymotion/Android Studio):
  // 10.0.2.2 connects directly to your computer's localhost via a NAT loopback, which BYPASSES the Windows Firewall blocking us!
  if (Platform.OS === 'android') {
    return "http://10.0.2.2:5000/api/v1";
  }

  // 2. If you are using a physical iPhone or physical Android via EXPO GO over Wi-Fi:
  // We MUST use your Windows computer's actual Wi-Fi IP address.
  // HOWEVER: Windows Defender Firewall blocks port 5000 by default. You will need to allow it.
  return "http://192.168.1.40:5000/api/v1";
};

export const apiUrl = getApiUrl();

const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optionally intercept requests to attach token if stored
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
