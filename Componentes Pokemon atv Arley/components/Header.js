import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>

      <Text style={styles.logo}>
        🔥 Pokémon FireRed
      </Text>

      <Text style={styles.subtitle}>
        Guia e informações do jogo
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#d62828",
    paddingTop: 45,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  logo: {
    color: "#ffffff",
    fontSize: 27,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#ffecec",
    fontSize: 14,
    marginTop: 5,
  },
});
