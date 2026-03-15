import { NativeModules, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const mockMyId = {
    startMyId: async () => {
        // Expo Go-da ishlatish uchun simulatsiya rejimi + Kamera fallback
        console.log("Simulating MyID Face Scan with real camera...");
        try {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Ruxsat kerak', 'Simulatsiya uchun kameraga ruxsat bering');
                throw new Error('Permission denied');
            }
            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                quality: 0.5,
                allowsEditing: true,
                aspect: [3, 4],
                cameraType: ImagePicker.CameraType.front,
            });

            if (result.canceled) {
                throw { isUserExit: true };
            }

            return {
                code: 'MOCK_CODE_123',
                jobId: 'MOCK_JOB_ID'
            };
        } catch (e) {
            throw e;
        }
    },
    MyIdBuildMode: { DEBUG: 'DEBUG', PRODUCTION: 'PRODUCTION' },
    MyIdLocale: { UZ: 'UZ', RU: 'RU', EN: 'EN' },
    MyIdResidency: { RESIDENT: 'RESIDENT', NON_RESIDENT: 'NON_RESIDENT' },
    MyIdEntryType: { IDENTIFICATION: 'IDENTIFICATION', VIDEO: 'VIDEO' },
    MyIdError: Error,
};

const MyIdSDK = NativeModules.MyIdModule ? require('@maydon_tech/react-native-myid') : null;

export const startMyId = MyIdSDK ? MyIdSDK.startMyId : mockMyId.startMyId;
export const MyIdBuildMode = MyIdSDK ? MyIdSDK.MyIdBuildMode : mockMyId.MyIdBuildMode;
export const MyIdLocale = MyIdSDK ? MyIdSDK.MyIdLocale : mockMyId.MyIdLocale;
export const MyIdResidency = MyIdSDK ? MyIdSDK.MyIdResidency : mockMyId.MyIdResidency;
export const MyIdEntryType = MyIdSDK ? MyIdSDK.MyIdEntryType : mockMyId.MyIdEntryType;
export const MyIdError = (MyIdSDK && MyIdSDK.MyIdError) ? MyIdSDK.MyIdError : mockMyId.MyIdError;
