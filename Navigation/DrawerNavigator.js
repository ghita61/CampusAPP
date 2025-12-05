import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabsNavigator from './TabNavigator';
import SettingsScreen from '../Screens/SettingsScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator({ route }) {
  const pseudo = route.params?.pseudo ?? 'Utilisateur';

  return (
    <Drawer.Navigator
      initialRouteName="HomeTabs"
      screenOptions={{
        headerStyle: { backgroundColor: '#007AFF' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
    <Drawer.Screen name="HomeTabs">
      {() => <TabsNavigator pseudo={pseudo} />}
    </Drawer.Screen>

      <Drawer.Screen
        name="Réglages"
        component={SettingsScreen}
      />
    </Drawer.Navigator>
  );
}
