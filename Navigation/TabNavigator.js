import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CoursesStack from './StackNavigator';
import ProfileScreen from '../Screens/ProfileScreen';
import Ionicons from '@expo/vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

export default function TabsNavigator({ pseudo }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarStyle: { backgroundColor: '#ffffff' },
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let icon;

          if (route.name === 'Cours') icon = focused ? 'book' : 'book-outline';
          if (route.name === 'Profil') icon = focused ? 'person' : 'person-outline';

          return <Ionicons name={icon} size={22} />;
        },
      })}
    >
      <Tab.Screen name="Cours" component={CoursesStack} />
      <Tab.Screen name="Profil">
        {() => <ProfileScreen pseudo={pseudo} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
