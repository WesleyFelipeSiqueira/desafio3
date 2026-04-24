import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Cabecalho(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>AULA FUNDAMENTOS II</Text>
      {/* Imagem recebida por parâmetro */}
      <View style={styles.molduraLogo}>
        <Image source={{ uri: props.logo }} style={styles.logo} />
      </View>
      <Text style={styles.subtitulo}>MOBILE</Text>
      <View style={styles.faixaAmarela} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#8B0000', alignItems: 'center', paddingTop: 20, borderRadius: 25, margin: 5, overflow: 'hidden' },
  titulo: { color: 'white', fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  molduraLogo: { backgroundColor: '#FFB6C1', width: 110, height: 110, borderRadius: 55, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 80, height: 80 },
  subtitulo: { color: 'white', fontWeight: 'bold', marginVertical: 10, fontSize: 16 },
  faixaAmarela: { backgroundColor: 'yellow', height: 12, width: '100%' }
});