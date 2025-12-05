import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CoursesScreen from '../Screens/CoursesScreen';
import CourseDetailsScreen from '../Screens/CourseDetailScreen';

const Stack = createNativeStackNavigator();

export default function CoursesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Courses"
        component={CoursesScreen}
        options={{ title: '📚 Mes Cours' }}
      />

      <Stack.Screen
        name="CourseDetails"
        component={CourseDetailsScreen}
        options={{ title: 'Détails du cours' }}
      />
    </Stack.Navigator>
  );
}

