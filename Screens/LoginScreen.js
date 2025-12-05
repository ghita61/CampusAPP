import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [pseudo, setPseudo] = useState('');

  const handleLogin = () => {
    if (pseudo.trim() === '') return;
    navigation.navigate('Main', { pseudo });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎓 CampusApp</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Entrez votre pseudo :</Text>

        <TextInput
          style={styles.input}
          placeholder="votre pseudo"
          value={pseudo}
          onChangeText={setPseudo}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Connexion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 30,
  },
  card: {
    width: '90%',
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 12,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
});
