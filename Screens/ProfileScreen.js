import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileScreen({ pseudo }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Profil</Text>
      <Text style={styles.content}>Username : {pseudo || 'Guest'}</Text>
      <Text style={styles.content}>Email : {pseudo}@campus.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'azure' },
  title: { fontSize:28, fontWeight:'bold', marginBottom:20 },
  content: { fontSize:18, marginBottom:10 }
});
