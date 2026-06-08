import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import {
  listarProdutos,
  deletarProduto,
} from "../../services/produtoService";

export default function Produto() {
  const [produtos, setProdutos] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    try {
      const dados = await listarProdutos();
      setProdutos(dados);
    } catch (error) {
      Alert.alert("Erro", "Erro ao carregar produtos");
    }
  }

  function confirmarExclusao(id) {
    Alert.alert("Excluir", "Deseja excluir esse produto?", [
      { text: "Cancelar" },
      {
        text: "Excluir",
        onPress: async () => {
          try {
            await deletarProduto(id);
            carregarProdutos();
          } catch {
            Alert.alert("Erro", "Erro ao excluir");
          }
        },
      },
    ]);
  }

  function renderItem({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text>R$ {item.valor}</Text>

        <View style={styles.botoes}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("EditarProduto", {
                id: item.id,
                nome: item.nome,
                valor: item.valor,
                idCategoria: item.idCategoria,
              })
            }
          >
            <Text style={styles.editar}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => confirmarExclusao(item.id)}>
            <Text style={styles.excluir}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => navigation.navigate("IncluirProduto")}
      >
        <Text style={styles.textoAdicionar}>+ Novo Produto</Text>
      </TouchableOpacity>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum produto encontrado</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  botaoAdicionar: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  textoAdicionar: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold",
  },

  botoes: {
    flexDirection: "row",
    marginTop: 8,
  },

  editar: {
    color: "blue",
    marginRight: 15,
  },

  excluir: {
    color: "red",
  },

  vazio: {
    textAlign: "center",
    marginTop: 20,
    color: "#777",
  },
});