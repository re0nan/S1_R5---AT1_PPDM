import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { api } from '../../api/api'; // 

export default function CategoriaScreenEditar() {

  const route = useRoute();
  const navigation = useNavigation();

  const [nomeCategoria, setNomeCategoria] = useState('');
  const [idCategoria, setIdCategoria] = useState(null);
  
  useEffect(() => {    
    if (route.params) {
      
      setIdCategoria(route.params.id);
      setNomeCategoria(route.params.nome);
    }
  }, [route.params]); 

  
  async function salvar() {

    if (!nomeCategoria || nomeCategoria.trim().length < 3) {
      Alert.alert('Atenção', 'Informe corretamente o nome da categoria');
      return;
    }

    if (!idCategoria || idCategoria <= 0) {
      Alert.alert('Atenção', 'Verifique o ID da categoria');
      return;
    }

    try {

      await api.alterarCategoria(idCategoria, nomeCategoria);

      Alert.alert('Sucesso', 'Categoria atualizada');

      navigation.goBack();

    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível atualizar a categoria');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Categoria</Text>

      <StatusBar style="auto" />

   
      <TextInput
        value={idCategoria ? String(idCategoria) : ''}
        editable={false} // 
        style={styles.input}
      />

      
      <TextInput
        placeholder="Digite o nome da categoria"
        value={nomeCategoria}
        onChangeText={setNomeCategoria}
        style={styles.input}
      />

      <View style={styles.actions}>
        
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Text>Cancelar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={salvar}
        >
          <Text style={{ color: "#fff" }}>Salvar</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}