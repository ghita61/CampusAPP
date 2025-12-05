import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const cours = [
  { id: '1', name: 'Mathématiques - Analyse' },
  { id: '2', name: 'Programmation Mobile' },
  { id: '3', name: 'Algorithmique Avancée' },
  { id: '4', name: 'Systèmes d’Exploitation' },
];

export default function CoursesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={cours}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.courseCard}
            onPress={() => navigation.navigate('CourseDetails', { item })}
          >
            <Text style={styles.courseName}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  courseCard: {
    backgroundColor: '#007AFF',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
  },
  courseName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 17,
  },
});
