import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Footer = () => (
  <View style={styles.footerContainer}>
    <View style={styles.button}>
      <Text style={styles.activeText}>Pokédex</Text>
    </View>

    <View style={styles.button}>
      <Text style={styles.text}>Favoritos</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  footerContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#DDD',
    paddingVertical: 12,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    color: '#666',
    fontSize: 14,
  },
  activeText: {
    color: '#E3350D',
    fontSize: 14,
    fontWeight: 'bold',
  },
});