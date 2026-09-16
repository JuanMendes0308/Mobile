import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export const Header = () => (
  <SafeAreaView style={styles.headerContainer}>
    <Text style={styles.headerTitle}>Pokédex</Text>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#E3350D',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});