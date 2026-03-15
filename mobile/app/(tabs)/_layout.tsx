import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { useAppContext } from '@/context/AppContext';

const ACTIVE_BG = '#1B2A4A';
const ACTIVE_TINT = '#FFFFFF';
const INACTIVE_TINT = '#1B2A4A';

type TabIconProps = {
  focused: boolean;
  name: keyof typeof Ionicons.glyphMap;
  activeName: keyof typeof Ionicons.glyphMap;
  label: string;
};

function TabIcon({ focused, name, activeName, label }: TabIconProps) {
  return (
    <View style={[styles.tabItem, focused && styles.tabItemActive]}>
      <Ionicons
        name={focused ? activeName : name}
        size={22}
        color={focused ? ACTIVE_TINT : INACTIVE_TINT}
      />
      <Text
        style={[
          styles.tabLabel,
          { color: focused ? ACTIVE_TINT : INACTIVE_TINT }
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const { user, isAuthLoading } = useAppContext() as any;

  // If not authenticated, redirect to login
  if (!isAuthLoading && !user) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tabs.Screen
        name="arizalar"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="file-tray-outline" activeName="file-tray" label="Arizalar" />
          ),
        }}
      />
      <Tabs.Screen
        name="shartnomalar"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="cash-outline" activeName="cash" label="Shartnomalar" />
          ),
        }}
      />
      <Tabs.Screen
        name="tolovlar"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="wallet-outline" activeName="wallet" label="To'lovlar" />
          ),
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="person-outline" activeName="person" label="Profil" />
          ),
        }}
      />
      <Tabs.Screen name="index" options={{ href: null }} />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    height: Platform.OS === 'ios' ? 88 : 74,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
    paddingTop: 10,
    paddingHorizontal: 8,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    paddingHorizontal: 8,
    borderRadius: 14,
    gap: 3,
    minWidth: 72,
  },
  tabItemActive: {
    backgroundColor: ACTIVE_BG,
    paddingHorizontal: 16,
    minWidth: 90,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
});
