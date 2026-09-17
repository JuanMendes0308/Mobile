import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>

      <Text style={styles.title}>
        🔴 Pokémon FireRed
      </Text>

      <Text style={styles.text}>
        Aplicativo desenvolvido para estudo
      </Text>

      <Text style={styles.text}>
        © 2026 GameInfo
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "#222222",
    padding: 15,
    alignItems: "center",
  },

  title: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },

  text: {
    color: "#aaaaaa",
    fontSize: 12,
    marginBottom: 3,
  },
});