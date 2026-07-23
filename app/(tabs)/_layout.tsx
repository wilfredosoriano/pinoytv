import { Tabs } from 'expo-router';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.bg },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.bgAlt,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Icon name="home" size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="channels"
        options={{
          title: 'Live TV',
          tabBarIcon: ({ color, size }) => <Icon name="tv" size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color, size }) => <Icon name="heart" size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="streams"
        options={{
          title: 'Streams',
          tabBarIcon: ({ color, size }) => <Icon name="logo-youtube" size={size} color={color as string} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => <Icon name="settings" size={size} color={color as string} />,
        }}
      />
    </Tabs>
  );
}
