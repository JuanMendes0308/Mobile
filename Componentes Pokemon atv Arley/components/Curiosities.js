import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Curiosities() {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        💡 Curiosidades
      </Text>

      <Text style={styles.description}>
        FireRed é um remake de Pokémon Red, lançado originalmente
        para Game Boy. O jogo apresenta gráficos atualizados,
        novos recursos e conexão com outros jogos da terceira geração.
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

  description: {
    color: "#444444",
    fontSize: 16,
    lineHeight: 24,
  },
});