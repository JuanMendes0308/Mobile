import React from "react";
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function GameModal({ visible, fecharModal }) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={fecharModal}
    >

      <View style={styles.overlay}>

        <View style={styles.modal}>

          <Text style={styles.title}>
            🔥 Pokémon FireRed
          </Text>

          <Image
            source={{
              uri: "https://m.media-amazon.com/images/I/71iLh5opvHL._AC_UF1000,1000_QL80_.jpg",
            }}
            style={styles.image}
          />

          <Text style={styles.info}>
            🎮 Plataforma: Game Boy Advance
          </Text>

          <Text style={styles.info}>
            📅 Lançamento: 2004
          </Text>

          <Text style={styles.info}>
            🌎 Região: Kanto
          </Text>

          <Text style={styles.info}>
            🏢 Desenvolvedora: Game Freak
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={fecharModal}
          >
            <Text style={styles.buttonText}>
              Fechar
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modal: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 15,
    padding: 20,
    elevation: 5,
  },

  title: {
    color: "#d62828",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },

  image: {
    width: "100%",
    height: 230,
    resizeMode: "contain",
    marginBottom: 15,
  },

  info: {
    color: "#333333",
    fontSize: 16,
    marginBottom: 8,
  },

  button: {
    backgroundColor: "#d62828",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});