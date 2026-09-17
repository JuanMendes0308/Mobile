import React, { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";

import Header from "./components/Header";
import GameInfo from "./components/GameInfo";
import GameModal from "./components/GameModal";
import Starters from "./components/Starters";
import Objectives from "./components/Objectives";
import Curiosities from "./components/Curiosities";
import Footer from "./components/Footer";

export default function App() {

  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>

      <Header />

      <ScrollView style={styles.main}>

        <GameInfo
          abrirModal={() => setModalVisible(true)}
        />

        <Starters />

        <Objectives />

        <Curiosities />

      </ScrollView>

      <Footer />

      <GameModal
        visible={modalVisible}
        fecharModal={() => setModalVisible(false)}
      />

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