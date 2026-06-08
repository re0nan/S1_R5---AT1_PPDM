import { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, Alert, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { inserirCategoria } from "../../services/categoriaService";

export default function IncluirCategoria() {
  const [nome, setNome] = useState("");
  const navigation = useNavigation();

  async function salvar() {
    if (nome.length < 3) {
      Alert.alert("Erro", "Nome inválido");
      return;
    }

    await inserirCategoria(nome);
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nome da categoria"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={salvar}>
        <Text style={styles.text}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
  },
  text: {
    color: "#fff",
    textAlign: "center",
  },
});