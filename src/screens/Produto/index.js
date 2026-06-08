import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { api } from '../../api/api'; 

export default function ProdutoScreen() {

  const navigation = useNavigation();
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    try {
      const setup = async () => {
        await loadData();
      }
      setup();
    } catch (error) {
      console.log(error);
      Alert.alert('Ocorreu um erro');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      async function load() {
        await loadData(); 
      }
      load();
    }, [])
  );

  
  async function loadData() {
    try {
      const data = await api.listarProdutos();
      setProdutos(data);
    } catch (error) {
      console.log(error);
      Alert.alert('Erro ao carregar produtos');
    }
  }


  async function handleDelete(id) {
    Alert.alert(
      'Confirmação',
      'Deseja excluir este produto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {

              if (!id || id <= 0) {
                Alert.alert('ID inválido');
                return;
              }

              await api.deletarProduto(id); 

              Alert.alert('Sucesso', 'Produto excluído');

              await loadData(); // atualiza lista

            } catch (error) {
              Alert.alert('Erro ao excluir produto');
            }
          }
        }
      ]
    );
  }

  
  function openEdit(item) {
    if (!item) {
      Alert.alert('Selecione um produto');
      return;
    }

    navigation.navigate('ProdutoScreenEditar', item);
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.titleScreen}>Gestão de produtos</Text>

        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => navigation.navigate('ProdutoScreenIncluir')}
        >
          <Text style={styles.addButtonText}>+ Novo</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <View style={styles.sideBar} />

            <View style={styles.cardInner}>
              <View style={styles.cardContent}>
                <Text style={styles.title}>ID: {item.id}</Text>
                <Text style={styles.title}>Produto: {item.nome}</Text>
                <Text style={styles.title}>Valor R$: {item.valor}</Text>
                <Text style={styles.title}>Categoria: {item.nomeCategoria}</Text>
              </View>

              <View style={styles.actions}>

                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={() => openEdit(item)}
                >
                  <Text style={styles.iconText}> Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={styles.iconText}> Excluir</Text>
                </TouchableOpacity>

              </View>
            </View>

          </View>
        )}
      />
    </View>
  );
}