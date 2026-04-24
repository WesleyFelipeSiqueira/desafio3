import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Item(props) {
  return (
    <View style={[styles.card, { backgroundColor: props.corFundo }]}>
      <View style={styles.row}>
        <Image source={{ uri: props.bandeira }} style={styles.bandeira} />
        <Text style={[styles.nome, { color: props.corFonte }]}>{props.nomePais}</Text>
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={{ color: props.corFonte }}>👥 População: {props.habitantes}</Text>
        <Text style={{ color: props.corFonte }}>💰 PIB: {props.pib}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { margin: 5, padding: 15, borderRadius: 15, height: 110, justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  bandeira: { width: 40, height: 25, marginRight: 10, borderRadius: 3 },
  nome: { fontSize: 20, fontWeight: 'bold' },
  infoContainer: { marginLeft: 50 }
});