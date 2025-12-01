# EcoTravel - Protótipo de Turismo Sustentável

- **Dupla:** José Guilherme Rodrigues Lóssio: 37022696 | Matheus Filipe Alves Marinho: 37023311

- **Título do projeto:** TravelyEco - Protótipo informativo (React Native + Expo)

## Descrição

Protótipo simples que apresenta atrações de turismo sustentável no Brasil. Permite visualizar informações básicas, imagem ilustrativa e interagir com botões para alterar a atração exibida, mostrar mais informações, trocar a imagem e alternar entre seções (`dicas`, `localização`, `curiosidades`).

O app foi desenvolvido como exercício para demonstrar: criação de componentes, uso de props, eventos e manipulação de estado, além de estilização com `StyleSheet.create`.

## Arquivos relevantes

- `App.js` - tela principal, estado e lógica de interação.
- `components/AttractionCard.js` componente funcional que recebe props e renderiza conteúdo.


## Imagem do protótipo

![Protótipo do app TravelyEco](assets/prototype.png)

## Como executar

Pré-requisitos: Node.js e Expo CLI (ou usar o aplicativo Expo Go).

No Windows PowerShell, dentro da pasta do projeto (`react-att`):

```powershell
npm install
npx expo start
```

Depois abra no emulador ou no app Expo Go usando o QR code.

## Requisitos atendidos

- Tela principal com nome do app e descrição (`Text`).
- Botões para alterar atração, mostrar mais, trocar imagem e alternar entre `dicas`, `localização`, `curiosidades`.
- Componente personalizado em arquivo separado (`components/AttractionCard.js`) usando `props`.
- Estilização via `StyleSheet.create`.


