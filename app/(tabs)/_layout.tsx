import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const ACTIVE = '#1B2A4A';
const INACTIVE = '#9CA3AF';
const ACTIVE_BG = '#EEF2FF';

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
        color={focused ? ACTIVE : INACTIVE}
      />
      <Text style={[styles.tabLabel, { color: focused ? ACTIVE : INACTIVE }]} numberOfLines={1}>{label}</Text>
    </View>
  );
}

export default function TabLayout() {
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
            <TabIcon focused={focused} name="document-text-outline" activeName="document-text" label="Arizalar" />
          ),
        }}
      />
      <Tabs.Screen
        name="shartnomalar"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} name="clipboard-outline" activeName="clipboard" label="Shartnomalar" />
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
    borderTopColor: '#E5E7EB',
    height: 68,
    paddingBottom: 6,
    paddingTop: 6,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 2,
    flex: 1,
  },
  tabItemActive: {
    backgroundColor: ACTIVE_BG,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
