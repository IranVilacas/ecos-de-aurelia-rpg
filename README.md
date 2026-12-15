# Ecos de Aurélia — RPG

RPG original de fantasia para **Android, iOS e Web**, feito com React Native + Expo + TypeScript.

Um reino vendeu suas memórias para esquecer uma guerra. O sino de Brumalta tocou treze vezes — e só você ouviu a décima terceira.

## Capítulo 1 jogável
- Criação de herói: Guerreiro, Maga ou Arqueiro
- 5 cenários desenhados em código: Vila Brumalta, Floresta dos Sussurros, Ruínas de Véspera, Caverna do Eco Fundo e Torre do Guardião
- História com escolhas que afetam reputação e ouro
- 5 missões encadeadas e chefe final
- Batalhas por turno: atacar, habilidade, defender, fugir e usar poção
- Inventário, equipamentos, loja, descanso, XP e níveis
- Save automático local (AsyncStorage)

## Rodar
```bash
npm install
npm start
```
Abra no Expo Go (Android/iOS) ou pressione `w` para web.

## Testes e export
```bash
npm test
npm run typecheck
npm run export:android-ios
npm run export:web
```

## APK / iOS
```bash
npm run build:preview:android
npm run build:preview:ios
```
Builds internos via EAS. iOS/TestFlight exige conta Apple Developer.

Arte, nomes, história e código originais deste projeto. Sem afiliação com franquias existentes.
