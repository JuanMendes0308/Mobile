import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";

import Header from "./components/Header";
import GameInfo from "./components/GameInfo";
import Starters from "./components/Starters";
import Objectives from "./components/Objectives";
import Curiosities from "./components/Curiosities";
import Footer from "./components/Footer";

export default function App() {
  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}
      <Header />

      {/* CONTEÚDO PRINCIPAL */}
      <ScrollView style={styles.main}>

        <GameInfo />

        <Starters />

        <Objectives />

        <Curiosities />

      </ScrollView>

      {/* RODAPÉ */}
      <Footer />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eeeeee",
  },

  main: {
    flex: 1,
    padding: 15,
  },
});