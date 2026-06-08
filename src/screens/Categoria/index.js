import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { api } from '../../api/api'; 

export default function CategoriaScreen() {

  const navigation = useNavigation();
  const [categorias, setCategorias] = useState([]);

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
      const data = await api.listarCategorias();[]
      setCategorias(data); 
    } catch (error) {
      console.log(error);
      Alert.alert('Ocorreu um erro', error.message);
    }
  }

  
  async function deletarCategoria(id) {

    Alert.alert('Confirmação', 'Deseja realmente excluir esta categoria?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
            
              if (!id || id <= 0) {
                Alert.alert('Atenção', 'ID da categoria é inválido');
                return;
              }

              await api.deletarCategoria(id); 

              Alert.alert('Sucesso', 'Categoria excluída');

              await loadData(); 

            } catch (error) {
             
              if (error?.message?.includes('FOREIGN KEY constraint failed')) {
                Alert.alert(
                  "Exclusão bloqueada",
                  "Essa categoria possui produtos vinculados."
                );
              } else {
                Alert.alert("Erro", "Não foi possível excluir a categoria.");
              }
            }
          }
        }
      ]
    )
  }


  async function editarCategoria(item) {
    try {
  
      if (!item) {
        Alert.alert('Atenção', 'Selecione uma categoria para editar');
        return;
      }

      navigation.navigate('CategoriaScreenEditar', item);

    } catch (error) {
      Alert.alert("Erro", "Não foi possível editar a categoria.");
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.titleScreen}>Gestão de categorias</Text>

        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => navigation.navigate('CategoriaScreenIncluir')}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categorias}
        keyExtractor={(item) => String(item.id)} // 
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <View style={styles.sideBar} />

            <View style={styles.conteudo}>

              <View style={styles.cardInner}>
                <View style={styles.cardContent}>
                  <Text style={styles.title}>ID: {item.id}</Text>
                  <Text style={styles.title}>Categoria: {item.nome}</Text>
                </View>
              </View>

              <View style={styles.actions}>

                <TouchableOpacity
                  style={[styles.iconButton, { backgroundColor: "#E3F2FD" }]}
                  onPress={() => editarCategoria(item)}
                >
                  <Text style={styles.iconText}> Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.iconButton, { backgroundColor: "#FFEBEE" }]}
                  onPress={() => deletarCategoria(item.id)}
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