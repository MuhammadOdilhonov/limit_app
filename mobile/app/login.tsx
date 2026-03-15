import { Ionicons } from '@expo/vector-icons';
import { Redirect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '@/context/AppContext';

export default function LoginScreen() {
    const router = useRouter();
    const { login, user, isAuthLoading } = useAppContext() as any;

    // All hooks must be declared before any early returns (Rules of Hooks)
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);

    // While restoring session from AsyncStorage — show a full-screen spinner
    if (isAuthLoading) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
                <ActivityIndicator size="large" color="#1B2A4A" />
            </View>
        );
    }

    // Agar user login bo'lgan bo'lsa — tabs'ga o'tkazamiz (Redirect — xavfsiz)
    if (user) return <Redirect href="/(tabs)/arizalar" />;

    async function handleLogin() {
        if (!username.trim() || !password.trim()) {
            Alert.alert('Xato', 'Login va parolni kiriting');
            return;
        }
        setLoading(true);
        try {
            await login(username.trim(), password);
            router.replace('/(tabs)/arizalar');
        } catch (err: any) {
            Alert.alert("Kirish xatosi", err?.message || "Login yoki parol noto'g'ri");
        } finally {
            setLoading(false);
        }
    }

    return (
        <SafeAreaView style={s.safe}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={s.scroll}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Sarlavha */}
                    <View style={s.header}>
                        <Text style={s.title}>Kirish</Text>
                        <Text style={s.subtitle}>uchun login va parolingizni kiriting</Text>
                    </View>

                    {/* Forma */}
                    <View style={s.form}>
                        {/* Login */}
                        <View style={s.fieldWrap}>
                            <Text style={s.label}>Login</Text>
                            <View style={s.inputBox}>
                                <TextInput
                                    style={s.input}
                                    placeholder="Login"
                                    placeholderTextColor="#BABCC4"
                                    value={username}
                                    onChangeText={setUsername}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    editable={!loading}
                                />
                            </View>
                        </View>

                        {/* Parol */}
                        <View style={s.fieldWrap}>
                            <Text style={s.label}>Parol</Text>
                            <View style={s.inputBox}>
                                <TextInput
                                    style={[s.input, { flex: 1 }]}
                                    placeholder="Parol"
                                    placeholderTextColor="#BABCC4"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPass}
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    editable={!loading}
                                />
                                <TouchableOpacity
                                    onPress={() => setShowPass(v => !v)}
                                    style={s.eyeBtn}
                                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                >
                                    <Ionicons
                                        name={showPass ? 'eye-outline' : 'eye-off-outline'}
                                        size={22}
                                        color="#9CA3AF"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Bo'sh joy */}
                    <View style={{ flex: 1, minHeight: 180 }} />

                    {/* Footer */}
                    <View style={s.footer}>
                        <Text style={s.terms}>
                            Kirish tugmasini bosishingiz bilan{' '}
                            <Text style={s.linkBlue}>Ommaviy oferta shartnomasi</Text>
                            {' '}va{' '}
                            <Text style={s.linkOrange}>Maxfiylik siyosati</Text>
                            {" shartlariga rozilik bildirgan bo'lasiz."}
                        </Text>

                        <TouchableOpacity
                            style={[s.loginBtn, loading && { opacity: 0.75 }]}
                            onPress={handleLogin}
                            activeOpacity={0.87}
                            disabled={loading}
                        >
                            {loading
                                ? <ActivityIndicator color="#fff" />
                                : <Text style={s.loginBtnText}>Kirish</Text>
                            }
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const s = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scroll: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 36,
        paddingBottom: 20,
    },

    /* Sarlavha */
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 36,
        fontWeight: '700',
        color: '#111827',
        letterSpacing: -0.5,
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 15,
        color: '#6B7280',
    },

    /* Forma */
    form: {
        gap: 18,
    },
    fieldWrap: {
        gap: 6,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#374151',
        paddingLeft: 2,
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 52,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#111827',
    },
    eyeBtn: {
        paddingLeft: 8,
    },

    /* Footer */
    footer: {
        gap: 14,
    },
    terms: {
        fontSize: 13,
        color: '#6B7280',
        lineHeight: 20,
    },
    linkBlue: {
        color: '#2563EB',
        fontWeight: '500',
    },
    linkOrange: {
        color: '#F59E0B',
        fontWeight: '500',
    },
    loginBtn: {
        height: 54,
        backgroundColor: '#1B2A4A',
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loginBtnText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
        letterSpacing: 0.2,
    },
});
