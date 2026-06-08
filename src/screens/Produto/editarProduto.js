import { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
} from "react-native";

import { useNavigation, useRoute } from "@react-navigation/native";
import { editarProduto } from "../../services/produtoService";

export default function EditarProduto() {
  const route = useRoute();
  const navigation = useNavigation();

  const [nome, setNome] = useState(route.params.nome);
  const [valor, setValor] = useState(String(route.params.valor));
  const [idCategoria, setIdCategoria] = useState(String(route.params.idCategoria));

  const id = route.params.id;

  async function salvar() {
    if (!nome || !valor || !idCategoria) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    await editarProduto(id, {
      nome,
      valor: Number(valor),
      idCategoria: Number(idCategoria),
    });

    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <TextInput value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput value={valor} onChangeText={setValor} keyboardType="numeric" style={styles.input} />
      <TextInput value={idCategoria} onChangeText={setIdCategoria} keyboardType="numeric" style={styles.input} />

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
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
  },

  text: {
    color: "#fff",
    textAlign: "center",
  },
});