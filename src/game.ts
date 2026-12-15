export type HeroClass = 'guerreiro' | 'maga' | 'arqueiro';
export type LocationId = 'vila' | 'floresta' | 'ruinas' | 'caverna' | 'torre';
export type ItemId = 'pocao' | 'pocaoMaior' | 'erva' | 'espada' | 'cajado' | 'arco' | 'armadura' | 'amuleto' | 'fragmento';
export interface Enemy { id:string; name:string; hp:number; maxHp:number; atk:number; def:number; xp:number; gold:number; boss?:boolean; color:string; glyph:string; intro:string }
export interface Hero { name:string; heroClass:HeroClass; level:number; xp:number; hp:number; maxHp:number; mp:number; maxMp:number; atk:number; def:number; gold:number; reputation:number }
export interface GameState { hero:Hero; location:LocationId; inventory:Record<ItemId,number>; equipped:{weapon?:ItemId; armor?:ItemId; amulet?:ItemId}; flags:Record<string,boolean>; herbs:number; victories:number; ending?:string; log:string[] }
export const LOCATIONS:Record<LocationId,{name:string;subtitle:string;description:string;sky:string;ground:string;accent:string}> = {
 vila:{name:'Vila Brumalta',subtitle:'Onde o sino tocou sem ninguém',description:'Casas de pedra dormem sob névoa azul. No centro, o sino da praça marca horas que ainda não aconteceram — e todos fingem não ouvir.',sky:'#26355f',ground:'#1d2b24',accent:'#ffd76e'},
 floresta:{name:'Floresta dos Sussurros',subtitle:'Árvores que lembram nomes',description:'Folhas prateadas repetem vozes antigas. Ervas luminosas crescem onde uma estrela caiu, mas lobos de sombra farejam quem colhe.',sky:'#173d35',ground:'#10251d',accent:'#7dffb2'},
 ruinas:{name:'Ruínas de Véspera',subtitle:'A cidade que escolheu esquecer',description:'Arcos quebrados guardam brasões sem dono. Cada pedra traz uma data apagada, como se o passado tivesse sido editado à força.',sky:'#4a3358',ground:'#2b2135',accent:'#ff9de2'},
 caverna:{name:'Caverna do Eco Fundo',subtitle:'O coração partido de Aurélia',description:'Cristais cantam quando você respira. No fundo, um fragmento do Coração de Aurélia pulsa — e algo antigo pulsa de volta.',sky:'#101a3a',ground:'#0a0f24',accent:'#65d9ff'},
 torre:{name:'Torre do Guardião Cinzento',subtitle:'Capítulo 1 — o preço da memória',description:'A torre não tem porta: ela se abre para quem carrega uma verdade. No topo, o Guardião espera para cobrar o que a vila esqueceu.',sky:'#3a2038',ground:'#1c1424',accent:'#ffb36e'},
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
};
export function createHero(name:string,heroClass:HeroClass):Hero{
 const base={guerreiro:{hp:120,mp:30,atk:16,def:9},maga:{hp:88,mp:70,atk:19,def:5},arqueiro:{hp:102,mp:45,atk:18,def:7}}[heroClass];
 return {name:name.trim()||'Kael',heroClass,level:1,xp:0,hp:base.hp,maxHp:base.hp,mp:base.mp,maxMp:base.mp,atk:base.atk,def:base.def,gold:90,reputation:0};
}
export function newGame(name:string,heroClass:HeroClass):GameState{
 return {hero:createHero(name,heroClass),location:'vila',inventory:{pocao:3,pocaoMaior:0,erva:0,espada:0,cajado:0,arco:0,armadura:0,amuleto:0,fragmento:0},equipped:{},flags:{},herbs:0,victories:0,log:['O sino de Brumalta tocou treze vezes. A décima terceira foi só para você.']};
}
export function totalAtk(s:GameState){return s.hero.atk+(s.equipped.weapon?ITEMS[s.equipped.weapon].power:0)+(s.equipped.amulet?3:0)}
export function totalDef(s:GameState){return s.hero.def+(s.equipped.armor?ITEMS[s.equipped.armor].power:0)+(s.equipped.amulet?3:0)}
export function damage(atk:number,def:number,mult=1,roll=1){return Math.max(1,Math.round((atk*mult-def*0.55)*roll))}
export function gainXp(s:GameState,amount:number):string[]{
 const msgs:string[]=[]; s.hero.xp+=amount;
 while(s.hero.xp>=s.hero.level*60){s.hero.xp-=s.hero.level*60;s.hero.level++;s.hero.maxHp+=18;s.hero.maxMp+=8;s.hero.atk+=3;s.hero.def+=2;s.hero.hp=s.hero.maxHp;s.hero.mp=s.hero.maxMp;msgs.push(`Nível ${s.hero.level}! Vida e mana restauradas.`)}
 return msgs;
}
export function enemyFor(location:LocationId,level:number,boss=false):Enemy{
 if(boss)return{id:'guardiao',name:'Guardião Cinzento',hp:210,maxHp:210,atk:24,def:9,xp:160,gold:220,boss:true,color:'#8d8fa8',glyph:'♜',intro:'“Toda memória tem um preço, pequeno eco. Pague — ou torne-se parte do esquecimento.”'};
 const table:Record<LocationId,[string,string,string,number,number,number]> = {
  vila:['Rato de Névoa','◉','#9db4ff',42,10,2],floresta:['Lobo de Sombra','♞','#315c4d',62,13,3],ruinas:['Sentinela Quebrada','♟','#7a6a9a',84,15,6],caverna:['Morcego de Cristal','✧','#3d7ea6',74,16,4],torre:['Eco Armado','♜','#6e5570',98,18,7]};
 const [name,glyph,color,hp,atk,def]=table[location]; const scale=1+(level-1)*0.12;
 return{id:location,name,hp:Math.round(hp*scale),maxHp:Math.round(hp*scale),atk:Math.round(atk*scale),def,xp:28+level*8,gold:22+level*7,color,glyph,intro:`${name} surge entre as sombras de ${LOCATIONS[location].name}.`};
}
export interface Quest{title:string;desc:string;done:boolean;current:boolean}
export function quests(s:GameState):Quest[]{
 const steps=[
  {title:'O sino de treze badaladas',desc:'Fale com a anciã Mira na Vila Brumalta.',done:!!s.flags.mira},
  {title:'Ervas que brilham',desc:`Colha 3 ervas luminosas na Floresta (${Math.min(3,s.herbs)}/3).`,done:s.herbs>=3||!!s.flags.ervasEntregues},
  {title:'A verdade nas ruínas',desc:'Derrote a Sentinela das Ruínas de Véspera.',done:!!s.flags.ruinas},
  {title:'O coração partido',desc:'Recupere o Fragmento na Caverna do Eco Fundo.',done:s.inventory.fragmento>0||!!s.flags.boss},
  {title:'O preço da memória',desc:'Enfrente o Guardião Cinzento na Torre.',done:!!s.flags.boss},
 ];
 const first=steps.findIndex(q=>!q.done); return steps.map((q,i)=>({...q,current:i===first}));
}
export function serialize(s:GameState){return JSON.stringify(s)}
export function deserialize(raw:string|null):GameState|null{try{if(!raw)return null;const s=JSON.parse(raw) as GameState;return s.hero&&s.inventory?s:null}catch{return null}}
