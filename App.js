import React from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';
import Cabecalho from './cabecalho';
import Item from './item';
import Rodape from './rodape';

export default function App() {
  // Dados do Desafio 03
  const dados = [
    { nome: "Japão", cor: "#008000", fonte: "yellow", hab: "125.7 Mi", pib: "4.94 Tri", img: "https://flagcdn.com/w160/jp.png" },
    { nome: "Portugal", cor: "#0000FF", fonte: "black", hab: "10.3 Mi", pib: "250 Bi", img: "https://flagcdn.com/w160/pt.png" },
    { nome: "Itália", cor: "#800000", fonte: "yellow", hab: "59.1 Mi", pib: "2.1 Tri", img: "https://flagcdn.com/w160/it.png" },
    { nome: "Alemanha", cor: "#808080", fonte: "#006400", hab: "83.2 Mi", pib: "4.2 Tri", img: "https://flagcdn.com/w160/de.png" },
    { nome: "Egito", cor: "#0000FF", fonte: "white", hab: "109 Mi", pib: "404 Bi", img: "https://flagcdn.com/w160/eg.png" },
  ];

  let listaItens = [];
  for (let i = 0; i < dados.length; i++) {
    listaItens.push(
      <Item 
        key={i}
        nomePais={dados[i].nome}
        corFundo={dados[i].cor}
        corFonte={dados[i].fonte}
        bandeira={dados[i].img}
        habitantes={dados[i].hab}
        pib={dados[i].pib}
      />
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFF' }}>
      <ScrollView>
        {/* Passando imagem do logo por parâmetro */}
        <Cabecalho logo="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png" />
        
        <View style={{ paddingVertical: 10 }}>
          {listaItens}
        </View>

        {/* Passando nome e data por parâmetro */}
        <Rodape nome="Wesley Felipe Siqueira" Turma="A" data="23/04/2026" />
      </ScrollView>
    </SafeAreaView>
  );
}