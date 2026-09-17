import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Starters() {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        ⭐ Pokémon Iniciais
      </Text>

      <Text style={styles.pokemon}>
        🌱 Bulbasaur
      </Text>

      <Text style={styles.pokemon}>
        🔥 Charmander
      </Text>

      <Text style={styles.pokemon}>
        💧 Squirtle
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

  pokemon: {
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 17,
    color: "#333333",
    fontWeight: "bold",
  },
});