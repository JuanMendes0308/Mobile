import React, {Component} from 'react';
import { View, StyleSheet } from 'react-native';
import { Header } from './components/Header';
import { Main } from './components/Main';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <View style={styles.appContainer}>
      <Header/>
      <Main/>
      <Footer/>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
  },});