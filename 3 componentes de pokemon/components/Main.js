import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const pokemons = ['#001 - Bulbasaur', '#004 - Charmander', '#007 - Squirtle'];

export const Main = () => (
  <View style={styles.container}>
    {pokemons.map((p, i) => (
      <Text style={styles.text} key={i}>{p}</Text>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'flex-start' },
  text: { fontSize: 16, color: '#333', marginBottom: 8 },
});