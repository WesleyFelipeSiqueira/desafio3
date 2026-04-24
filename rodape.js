import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Rodape(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>{props.nome}</Text>
       <Text style={styles.texto}>{props.turma}</Text>
      <Text style={styles.texto}>{props.data}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#8B0000', flexDirection: 'row', justifyContent: 'space-between', padding: 15, margin: 5, borderRadius: 5 },
  texto: { color: 'yellow', fontWeight: 'bold', fontSize: 14 }
});