import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Objectives() {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        🎯 Objetivos
      </Text>

      <Text style={styles.item}>
        • Capturar diferentes Pokémon
      </Text>

      <Text style={styles.item}>
        • Treinar e evoluir sua equipe
      </Text>

      <Text style={styles.item}>
        • Derrotar os líderes de ginásio
      </Text>

      <Text style={styles.item}>
        • Enfrentar a Elite Four
      </Text>

      <Text style={styles.item}>
        • Tornar-se o Campeão da Liga Pokémon
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  title: {
    color: "#d62828",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },

  item: {
    color: "#444444",
    fontSize: 16,
    marginBottom: 9,
  },
});