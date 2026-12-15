export type HeroClass = 'guerreiro' | 'maga' | 'arqueiro';
export type LocationId = 'vila' | 'floresta' | 'ruinas' | 'caverna' | 'torre' | 'porto' | 'arquivo' | 'salao' | 'farol' | 'capital' | 'jardim' | 'coracao';
export const CHAPTER2_LOCATIONS:LocationId[]=['porto','arquivo','salao','farol'];
export const CHAPTER3_LOCATIONS:LocationId[]=['capital','jardim','coracao'];
export type ItemId = 'pocao' | 'pocaoMaior' | 'erva' | 'espada' | 'cajado' | 'arco' | 'armadura' | 'amuleto' | 'fragmento' | 'chaveSino' | 'cartaMare' | 'registro' | 'pocaoEco' | 'laminaMare' | 'mantoArquivo' | 'seloNome' | 'coroaEco' | 'elixirFinal' | 'armaAurora' | 'mantoAurora' | 'coracaoInteiro';
export interface Enemy { id:string; name:string; hp:number; maxHp:number; atk:number; def:number; xp:number; gold:number; boss?:boolean; color:string; glyph:string; intro:string }
export interface Hero { name:string; heroClass:HeroClass; level:number; xp:number; hp:number; maxHp:number; mp:number; maxMp:number; atk:number; def:number; gold:number; reputation:number }
export interface GameState { hero:Hero; location:LocationId; inventory:Record<ItemId,number>; equipped:{weapon?:ItemId; armor?:ItemId; amulet?:ItemId}; flags:Record<string,boolean>; chapter:number; herbs:number; victories:number; ending?:string; log:string[] }
export const LOCATIONS:Record<LocationId,{name:string;subtitle:string;description:string;sky:string;ground:string;accent:string}> = {
 vila:{name:'Vila Brumalta',subtitle:'Onde o sino tocou sem ninguém',description:'Casas de pedra dormem sob névoa azul. No centro, o sino da praça marca horas que ainda não aconteceram — e todos fingem não ouvir.',sky:'#26355f',ground:'#1d2b24',accent:'#ffd76e'},
 floresta:{name:'Floresta dos Sussurros',subtitle:'Árvores que lembram nomes',description:'Folhas prateadas repetem vozes antigas. Ervas luminosas crescem onde uma estrela caiu, mas lobos de sombra farejam quem colhe.',sky:'#173d35',ground:'#10251d',accent:'#7dffb2'},
 ruinas:{name:'Ruínas de Véspera',subtitle:'A cidade que escolheu esquecer',description:'Arcos quebrados guardam brasões sem dono. Cada pedra traz uma data apagada, como se o passado tivesse sido editado à força.',sky:'#4a3358',ground:'#2b2135',accent:'#ff9de2'},
 caverna:{name:'Caverna do Eco Fundo',subtitle:'O coração partido de Aurélia',description:'Cristais cantam quando você respira. No fundo, um fragmento do Coração de Aurélia pulsa — e algo antigo pulsa de volta.',sky:'#101a3a',ground:'#0a0f24',accent:'#65d9ff'},
 torre:{name:'Torre do Guardião Cinzento',subtitle:'Capítulo 1 — o preço da memória',description:'A torre não tem porta: ela se abre para quem carrega uma verdade. No topo, o Guardião espera para cobrar o que a vila esqueceu.',sky:'#3a2038',ground:'#1c1424',accent:'#ffb36e'},
 porto:{name:'Porto das Marés Mortas',subtitle:'Capítulo 2 — navios que voltaram sem tripulação',description:'O mar recuou e nunca voltou. Navios encalhados rangem sobre a lama, e cada vela traz o nome de um soldado que Brumalta jurou nunca ter existido.',sky:'#1d3557',ground:'#14202e',accent:'#8be9fd'},
 arquivo:{name:'Arquivo Submerso',subtitle:'Onde a guerra foi arquivada, não vencida',description:'Sob o porto, corredores inundados guardam ordens de batalha seladas com cera negra. A água repete os gritos que os papéis tentaram calar.',sky:'#102a43',ground:'#0a1a2a',accent:'#7bf1d3'},
 salao:{name:'Salão dos Nomes',subtitle:'Cada nome devolvido cobra um eco',description:'Mil placas de bronze esperam ser lidas em voz alta. Quem lê um nome devolve uma memória ao reino — e perde uma sua, se não tiver coragem.',sky:'#3d2c54',ground:'#241a36',accent:'#ffd6a5'},
 farol:{name:'Farol do Último Nome',subtitle:'Capítulo 2 — quem acendeu a guerra',description:'O farol não guia navios: ele apaga horizontes. No topo, o Almirante Sem Nome guarda a ordem que começou a guerra e o nome que todos pagaram para esquecer.',sky:'#2b193d',ground:'#180f26',accent:'#ff8fab'},
 capital:{name:'Capital Adormecida',subtitle:'Capítulo 3 — a cidade que sonha acordada',description:'Aurélia inteira dorme de olhos abertos. Nas ruas, cidadãos repetem o mesmo dia há vinte anos, esperando alguém tocar o sino pela décima quarta vez.',sky:'#4a2c5a',ground:'#2a1c38',accent:'#ffd76e'},
 jardim:{name:'Jardim das Horas',subtitle:'Onde o tempo guarda o que foi apagado',description:'Flores abrem para trás e relógios florescem em árvores. Cada pétala caída é uma hora que o reino vendeu — e a Rainha coleciona todas.',sky:'#1e4d3f',ground:'#123528',accent:'#a7f3d0'},
 coracao:{name:'Coração de Aurélia',subtitle:'Capítulo final — lembrar ou esquecer',description:'No centro do reino, o Coração partido flutua sobre um lago de estrelas. A Rainha do Esquecimento espera para negociar o destino de todas as memórias.',sky:'#5a1f3d',ground:'#331126',accent:'#ffb3d9'},
};
export const ITEMS:Record<ItemId,{name:string;desc:string;price:number;kind:'consumivel'|'arma'|'armadura'|'amuleto'|'missao';power:number;glyph:string}> = {
 pocao:{name:'Poção Rubra',desc:'Restaura 45 de vida.',price:25,kind:'consumivel',power:45,glyph:'◍'},
 pocaoMaior:{name:'Elixir do Amanhecer',desc:'Restaura toda a vida e 20 de mana.',price:80,kind:'consumivel',power:999,glyph:'✦'},
 erva:{name:'Erva Luminosa',desc:'Missão da anciã Mira. Brilha no escuro.',price:12,kind:'missao',power:0,glyph:'❧'},
 espada:{name:'Espada do Juramento',desc:'+7 de ataque.',price:120,kind:'arma',power:7,glyph:'⚔'},
 cajado:{name:'Cajado de Maré Alta',desc:'+7 de ataque mágico.',price:120,kind:'arma',power:7,glyph:'♆'},
 arco:{name:'Arco de Vento Preso',desc:'+7 de ataque.',price:120,kind:'arma',power:7,glyph:'➶'},
 armadura:{name:'Armadura de Couro Lunar',desc:'+5 de defesa.',price:110,kind:'armadura',power:5,glyph:'⛨'},
 amuleto:{name:'Amuleto da Memória',desc:'+3 de ataque e defesa.',price:150,kind:'amuleto',power:3,glyph:'◎'},
 fragmento:{name:'Fragmento de Aurélia',desc:'Um pedaço do coração do reino.',price:0,kind:'missao',power:0,glyph:'◆'},
 chaveSino:{name:'Chave do Sino',desc:'Abre os caminhos do Capítulo 2.',price:0,kind:'missao',power:0,glyph:'⚷'},
 cartaMare:{name:'Carta da Maré Morta',desc:'Ordem de partida assinada por ninguém.',price:0,kind:'missao',power:0,glyph:'✉'},
 registro:{name:'Registro da Guerra',desc:'A prova de quem deu a primeira ordem.',price:0,kind:'missao',power:0,glyph:'▤'},
 pocaoEco:{name:'Poção do Eco',desc:'Restaura 90 de vida e 25 de mana.',price:55,kind:'consumivel',power:90,glyph:'◍'},
 laminaMare:{name:'Lâmina da Maré Morta',desc:'+12 de ataque.',price:260,kind:'arma',power:12,glyph:'⚔'},
 mantoArquivo:{name:'Manto do Arquivo',desc:'+9 de defesa.',price:240,kind:'armadura',power:9,glyph:'⛨'},
 seloNome:{name:'Selo do Último Nome',desc:'+5 de ataque e defesa.',price:320,kind:'amuleto',power:5,glyph:'◎'},
 coroaEco:{name:'Coroa do Eco',desc:'Prova de que a Capital acordou.',price:0,kind:'missao',power:0,glyph:'♛'},
 elixirFinal:{name:'Elixir da Aurora',desc:'Restaura vida e mana por completo.',price:140,kind:'consumivel',power:999,glyph:'✦'},
 armaAurora:{name:'Arma da Aurora',desc:'+18 de ataque.',price:520,kind:'arma',power:18,glyph:'⚔'},
 mantoAurora:{name:'Manto da Aurora',desc:'+14 de defesa.',price:480,kind:'armadura',power:14,glyph:'⛨'},
 coracaoInteiro:{name:'Coração Inteiro',desc:'Aurélia lembra — e escolhe continuar.',price:0,kind:'missao',power:0,glyph:'♥'},
};
export function createHero(name:string,heroClass:HeroClass):Hero{
 const base={guerreiro:{hp:120,mp:30,atk:16,def:9},maga:{hp:88,mp:70,atk:19,def:5},arqueiro:{hp:102,mp:45,atk:18,def:7}}[heroClass];
 return {name:name.trim()||'Kael',heroClass,level:1,xp:0,hp:base.hp,maxHp:base.hp,mp:base.mp,maxMp:base.mp,atk:base.atk,def:base.def,gold:90,reputation:0};
}
export function newGame(name:string,heroClass:HeroClass):GameState{
 return {hero:createHero(name,heroClass),location:'vila',inventory:{pocao:3,pocaoMaior:0,erva:0,espada:0,cajado:0,arco:0,armadura:0,amuleto:0,fragmento:0,chaveSino:0,cartaMare:0,registro:0,pocaoEco:0,laminaMare:0,mantoArquivo:0,seloNome:0,coroaEco:0,elixirFinal:0,armaAurora:0,mantoAurora:0,coracaoInteiro:0},equipped:{},flags:{},chapter:1,herbs:0,victories:0,log:['O sino de Brumalta tocou treze vezes. A décima terceira foi só para você.']};
}
export function totalAtk(s:GameState){return s.hero.atk+(s.equipped.weapon?ITEMS[s.equipped.weapon].power:0)+(s.equipped.amulet?ITEMS[s.equipped.amulet].power:0)}
export function totalDef(s:GameState){return s.hero.def+(s.equipped.armor?ITEMS[s.equipped.armor].power:0)+(s.equipped.amulet?ITEMS[s.equipped.amulet].power:0)}
export function damage(atk:number,def:number,mult=1,roll=1){return Math.max(1,Math.round((atk*mult-def*0.55)*roll))}
export function gainXp(s:GameState,amount:number):string[]{
 const msgs:string[]=[]; s.hero.xp+=amount;
 while(s.hero.xp>=s.hero.level*60){s.hero.xp-=s.hero.level*60;s.hero.level++;s.hero.maxHp+=18;s.hero.maxMp+=8;s.hero.atk+=3;s.hero.def+=2;s.hero.hp=s.hero.maxHp;s.hero.mp=s.hero.maxMp;msgs.push(`Nível ${s.hero.level}! Vida e mana restauradas.`)}
 return msgs;
}
export function enemyFor(location:LocationId,level:number,boss=false):Enemy{
 if(boss&&location==='coracao')return{id:'rainha',name:'Rainha do Esquecimento',hp:520,maxHp:520,atk:40,def:17,xp:600,gold:900,boss:true,color:'#8e2a5c',glyph:'♛',intro:'“Eu não roubei as memórias, herói. Eu as poupei da dor. Quer mesmo devolvê-las a todos?”'};
 if(boss&&location==='farol')return{id:'almirante',name:'Almirante Sem Nome',hp:340,maxHp:340,atk:32,def:13,xp:300,gold:450,boss:true,color:'#5e2b4d',glyph:'⚓',intro:'“Eu dei a ordem e paguei com meu nome. Se quer a verdade, herói, devolva-me o esquecimento.”'};
 if(boss)return{id:'guardiao',name:'Guardião Cinzento',hp:210,maxHp:210,atk:24,def:9,xp:160,gold:220,boss:true,color:'#8d8fa8',glyph:'♜',intro:'“Toda memória tem um preço, pequeno eco. Pague — ou torne-se parte do esquecimento.”'};
 const table:Record<LocationId,[string,string,string,number,number,number]> = {
  vila:['Rato de Névoa','◉','#9db4ff',42,10,2],floresta:['Lobo de Sombra','♞','#315c4d',62,13,3],ruinas:['Sentinela Quebrada','♟','#7a6a9a',84,15,6],caverna:['Morcego de Cristal','✧','#3d7ea6',74,16,4],torre:['Eco Armado','♜','#6e5570',98,18,7],porto:['Marinheiro Sem Rosto','⚓','#2e5f7a',120,21,8],arquivo:['Arquivista Afogado','▤','#1f6f5b',138,23,10],salao:['Eco de Bronze','◎','#8a6d3b',155,25,11],farol:['Vigia do Horizonte','✦','#7a2e4d',175,27,12],capital:['Sonâmbulo Armado','☾','#6b4a8a',210,31,14],jardim:['Guardião das Horas','❀','#2e7a5c',240,34,15],coracao:['Eco da Rainha','♛','#a63d7a',280,37,16]};
 const [name,glyph,color,hp,atk,def]=table[location]; const scale=1+(level-1)*0.12;
 return{id:location,name,hp:Math.round(hp*scale),maxHp:Math.round(hp*scale),atk:Math.round(atk*scale),def,xp:(CHAPTER3_LOCATIONS.includes(location)?90:CHAPTER2_LOCATIONS.includes(location)?55:28)+level*10,gold:(CHAPTER3_LOCATIONS.includes(location)?80:CHAPTER2_LOCATIONS.includes(location)?45:22)+level*8,color,glyph,intro:`${name} surge entre as sombras de ${LOCATIONS[location].name}.`};
}
export interface Quest{title:string;desc:string;done:boolean;current:boolean;chapter:number}
export function quests(s:GameState):Quest[]{
 const steps=[
  {title:'O sino de treze badaladas',desc:'Fale com a anciã Mira na Vila Brumalta.',done:!!s.flags.mira,chapter:1},
  {title:'Ervas que brilham',desc:`Colha 3 ervas luminosas na Floresta (${Math.min(3,s.herbs)}/3).`,done:s.herbs>=3||!!s.flags.ervasEntregues,chapter:1},
  {title:'A verdade nas ruínas',desc:'Derrote a Sentinela das Ruínas de Véspera.',done:!!s.flags.ruinas,chapter:1},
  {title:'O coração partido',desc:'Recupere o Fragmento na Caverna do Eco Fundo.',done:s.inventory.fragmento>0||!!s.flags.boss,chapter:1},
  {title:'O preço da memória',desc:'Enfrente o Guardião Cinzento na Torre.',done:!!s.flags.boss,chapter:1},
  {title:'A Chave do Sino',desc:'Volte a Mira na Vila e receba a Chave do Sino.',done:!!s.flags.chave,chapter:2},
  {title:'Navios sem tripulação',desc:'Derrote o Marinheiro Sem Rosto no Porto das Marés Mortas.',done:!!s.flags.porto,chapter:2},
  {title:'A guerra arquivada',desc:'Recupere o Registro no Arquivo Submerso.',done:!!s.flags.arquivo,chapter:2},
  {title:'Ler os nomes',desc:'No Salão dos Nomes, escolha: ler a verdade ou proteger a vila.',done:!!s.flags.salao,chapter:2},
  {title:'O Último Nome',desc:'Enfrente o Almirante Sem Nome no Farol.',done:!!s.flags.boss2,chapter:2},
  {title:'A décima quarta badalada',desc:'Volte a Mira e abra o caminho para a Capital.',done:!!s.flags.capitalAberta,chapter:3},
  {title:'Acordar a Capital',desc:'Derrote o Sonâmbulo Armado na Capital Adormecida.',done:!!s.flags.capital,chapter:3},
  {title:'As horas vendidas',desc:'Atravesse o Jardim das Horas e recupere a Coroa do Eco.',done:!!s.flags.jardim,chapter:3},
  {title:'O Coração Inteiro',desc:'Enfrente a Rainha do Esquecimento e decida o destino de Aurélia.',done:!!s.flags.boss3,chapter:3},
 ];
 const first=steps.findIndex(q=>!q.done); return steps.map((q,i)=>({...q,current:i===first}));
}
export function serialize(s:GameState){return JSON.stringify(s)}
export function deserialize(raw:string|null):GameState|null{try{if(!raw)return null;const s=JSON.parse(raw) as GameState;if(!s.hero||!s.inventory)return null;const base=newGame(s.hero.name,s.hero.heroClass);s.inventory={...base.inventory,...s.inventory};s.flags=s.flags||{};s.chapter=s.flags.boss3?3:Math.max(s.chapter||1,s.flags.boss2?3:s.flags.boss?2:1);s.equipped=s.equipped||{};s.log=s.log||[];return s}catch{return null}}
