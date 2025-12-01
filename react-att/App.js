import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import AttractionCard from './components/AttractionCard';

const attractions = [
  {
    name: 'Chapada Diamantina',
    region: 'Bahia',
    description: 'Parque nacional com trilhas, cachoeiras e comunidades locais. Excelente para turismo de baixo impacto e contato com a natureza.',
    image: 'https://www.segueviagem.com.br/wp-content/uploads/2019/11/01_guia_de_destino_brasil_ba_bahia_chapada_diamantina_credito_kenned-_silva-5.jpg',
    altImage: 'https://res.cloudinary.com/worldpackers/image/upload/c_fill,f_auto,q_auto,w_1024/v1/guides/article_cover/t8ajo0n7vf1gc4wgn0de?_a=BACADKGT',
    dicas: 'Leve água, calçado apropriado e contrate guias locais para apoiar a economia da região.',
    localizacao: 'Localizado no centro da Bahia. Acesso por Lençóis ou Palmeiras.',
    curiosidades: 'A região já foi palco de garimpo, hoje preserva vestígios históricos e paisagens únicas.'
  },
  {
    name: 'Fernando de Noronha',
    region: 'Pernambuco',
    description: 'Arquipélago marinho famoso por praias, mergulho e áreas protegidas. Taxas e limites controlam o turismo.',
    image: 'https://a.cdn-hotels.com/gdcs/production110/d1355/7b1996de-8c9f-4f75-a13f-cae2cef3e940.jpg',
    altImage: 'https://revistasagarana.com.br/wp-content/uploads/2011/10/revistasagarana-fernandodenoronha-fotosjeanyvesdonnardnoronha-2009-a-591.jpg',
    dicas: 'Reserve passeios com antecedência e respeite rotas de visitação para minimizar impactos sobre a fauna marinha.',
    localizacao: 'Arquipélago no oceano Atlântico, 350 km da costa de Recife.',
    curiosidades: 'O golfinho-nariz-de-garrafa é facilmente observado em formações sociais estáveis.'
  },
  {
    name: 'Juazeiro do Norte',
    region: 'Ceará',
    description: 'Conhecido pela rica cultura religiosa e pelas belezas naturais ao redor, incluindo a Serra do Araripe. Um destino que combina fé e ecoturismo.',
    image: 'https://www.viagensecaminhos.com/wp-content/uploads/2024/08/o-que-fazer-em-juazeiro-do-norte.jpg',
    altImage: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhiypAbASI_oI_15FN6JDBkvXJo6BkrJi3JjIvNezPu04GomoM2USwciyonpGSvIDocHGXkWSaStJRPU0JHbJZwv5JLfrWcfxOZdaWnpkMDjJpPnZaUJAn6pfD-5s9QfS-4HKcBa4Vr9Q0/s1600/juazeiro-norte.jpg',
    dicas: 'Aprecie a cultura local e explore as belezas naturais próximas, como a Serra do Araripe.',
    localizacao: 'Região central do estado do Ceará; é comum visitar a partir de Juazeiro do Norte.',
    curiosidades: 'Padre Cícero é uma figura central na cultura local, com muitos peregrinos visitando a cidade anualmente.'
  },
  {
    name: 'Bonito',
    region: 'Mato Grosso do Sul',
    description: 'Famoso por suas águas cristalinas, grutas e rica biodiversidade. Ideal para atividades de ecoturismo e aventura.',
    image: 'https://imgmd.net/images/v1/guia/2660977/bonito.jpg',
    altImage: 'https://www.bonitonoticias.com.br/imagem/noticia/1000/1000/1581002164_39778.jpeg',
    dicas: 'Respeite as normas de visitação e contrate guias locais para uma experiência mais rica.',
    localizacao: 'Localizado no estado de Mato Grosso do Sul, próximo à cidade de Bonito.',
    curiosidades: 'Foi um mar milhões de anos atrás, a presença de fósseis marinhos em cavernas e um horário de fuso que atrasa o pôr do sol em uma hora em relação a Brasília'
  }
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const [contentIdx, setContentIdx] = useState(0);
  const [useAltImage, setUseAltImage] = useState(false);

  const current = attractions[index];

  function nextAttraction() {
    setIndex((i) => (i + 1) % attractions.length);
    setShowMore(false);
    setUseAltImage(false);
  }

  function prevAttraction() {
    setIndex((i) => (i - 1 + attractions.length) % attractions.length);
    setShowMore(false);
    setUseAltImage(false);
  }

  function toggleMore() {
    setShowMore((s) => !s);
  }

  function cycleContent() {
    setContentIdx((c) => (c + 1) % 3);
  }

  function swapImage() {
    setUseAltImage((v) => !v);
  }

  const contentTypes = ['Dicas', 'Localização', 'Curiosidades'];
  const contentKey = ['dicas', 'localizacao', 'curiosidades'][contentIdx];
  const contentValue = current[contentKey];
  const imageToShow = useAltImage ? current.altImage : current.image;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.appName}>TravelyEco - Turismo Sustentável</Text>
      <Text style={styles.appDescription}>Protótipo informativo com atrações ecológicas pelo Brasil.</Text>

      <AttractionCard
        name={current.name}
        region={current.region}
        image={imageToShow}
        description={showMore ? current.description + '\n\n' + 'Este é um app que mostra as atrações ecológicas do Brasil.' : current.description}
        contentType={contentTypes[contentIdx]}
        contentValue={contentValue}
      />

      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.btn} onPress={prevAttraction}>
          <Text style={styles.btnText}>Anterior</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={nextAttraction}>
          <Text style={styles.btnText}>Próxima</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.btn} onPress={toggleMore}>
          <Text style={styles.btnText}>{showMore ? 'Mostrar menos' : 'Mostrar mais'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={cycleContent}>
          <Text style={styles.btnText}>{`Ver: ${contentTypes[contentIdx]}`}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={swapImage}>
          <Text style={styles.btnText}>Trocar imagem</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>Atração {index + 1} de {attractions.length}</Text>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#748237',
  },
  contentContainer: {
    padding: 16,
    alignItems: 'center',
  },
  appName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 6,
  },
  appDescription: {
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
    gap: 8,
  },
  btn: {
    marginHorizontal: 6,
    minWidth: 110,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#2d6a4f',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
  },
  footer: {
    marginTop: 12,
    color: '#bdbdbd',
  },
});
