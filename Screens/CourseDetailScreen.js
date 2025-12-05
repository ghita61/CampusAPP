import React from 'react';
    import { View, Text, StyleSheet } from 'react-native';

    export default function CourseDetailsScreen({ route }) {
      const { item } = route.params;

      return (
        <View style={styles.container}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.text}>
            Ce cours couvre les notions essentielles, des exercices pratiques,
            ainsi que des projets en équipe.
          </Text>
          <Text style={styles.subtitle}>📅 Horaires :</Text>
          <Text>- Lundi 10h - 12h</Text>
          <Text>- Mercredi 14h - 16h</Text>

          <Text style={styles.subtitle}>👨‍🏫 Professeur :</Text>
          <Text>Dr. Jean Dupont</Text>
        </View>
      );
    }

    const styles = StyleSheet.create({
      container: { padding: 20 },
      title: { fontSize: 26, fontWeight: 'bold', marginBottom: 15 },
      subtitle: { marginTop: 20, fontWeight: 'bold' },
      text: { fontSize: 16, lineHeight: 22 },
    });
