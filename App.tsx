import React,{useEffect,useMemo,useState} from 'react';
import {Pressable,ScrollView,StyleSheet,Text,TextInput,View} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CHAPTER2_LOCATIONS,CHAPTER3_LOCATIONS,Enemy,GameState,HeroClass,ITEMS,ItemId,LOCATIONS,LocationId,damage,deserialize,enemyFor,gainXp,newGame,quests,serialize,totalAtk,totalDef} from './src/game';

const SAVE='ecos-de-aurelia-save-v1';
type Tab='aventura'|'inventario'|'missoes'|'loja';
const clone=(s:GameState):GameState=>JSON.parse(JSON.stringify(s));
const rand=(a:number,b:number)=>a+Math.random()*(b-a);

function SceneArt({location,enemy}:{location:LocationId;enemy?:Enemy|null}){
 const L=LOCATIONS[location];
 return <View style={[styles.scene,{backgroundColor:L.sky}]}>
  {Array.from({length:26}).map((_,i)=><View key={i} style={[styles.star,{left:`${(i*37)%96}%`,top:8+(i*23)%105,opacity:.35+(i%5)/8}]}/>)}
  <View style={[styles.moon,{backgroundColor:L.accent}]}/>
  <View style={[styles.mountain,{left:-35,backgroundColor:'#00000033'}]}/><View style={[styles.mountain,{right:-45,backgroundColor:'#00000055'}]}/>
  {location==='vila'&&<><View style={styles.house}/><View style={[styles.house,{left:210,height:78}]}/><View style={styles.towerSmall}/></>}
  {location==='floresta'&&[25,85,155,235,305].map((x,i)=><View key={x} style={[styles.tree,{left:x,height:95+(i%3)*28}]}/>) }
  {location==='ruinas'&&[35,125,230,315].map(x=><View key={x} style={[styles.pillar,{left:x}]}/>) }
  {location==='caverna'&&[45,135,245,325].map((x,i)=><View key={x} style={[styles.crystal,{left:x,transform:[{rotate:`${i%2?18:-16}deg`}]}]}/>) }
  {location==='torre'&&<><View style={styles.bigTower}/><View style={styles.towerWindow}/></>}
  {location==='porto'&&<><View style={styles.ship}/><View style={styles.mast}/><View style={[styles.ship,{left:230,height:44}]}/></>}
  {location==='arquivo'&&[40,120,210,300].map(x=><View key={x} style={[styles.shelf,{left:x}]}/>) }
  {location==='salao'&&[35,115,200,285].map(x=><View key={x} style={[styles.plaque,{left:x}]}/>) }
  {location==='farol'&&<><View style={styles.lighthouse}/><View style={styles.beam}/></>}
  {location==='capital'&&[30,105,190,275].map((x,i)=><View key={x} style={[styles.house,{left:x,height:82+(i%2)*36}]}/>) }
  {location==='jardim'&&[35,110,190,275].map(x=><View key={x} style={[styles.flower,{left:x}]}/>) }
  {location==='coracao'&&<View style={styles.heart}><Text style={styles.heartGlyph}>♥</Text></View>}
  <View style={[styles.ground,{backgroundColor:L.ground}]}/>
  {enemy?<View style={[styles.enemyArt,{backgroundColor:enemy.color}]}><Text style={styles.enemyGlyph}>{enemy.glyph}</Text></View>
  :<View style={styles.heroArt}><Text style={styles.heroGlyph}>◆</Text></View>}
  <View style={styles.sceneCaption}><Text style={styles.sceneName}>{L.name}</Text><Text style={styles.sceneSub}>{L.subtitle}</Text></View>
 </View>
}
function Bar({value,max,color,label}:{value:number;max:number;color:string;label:string}){
 return <View style={styles.barWrap}><Text style={styles.barLabel}>{label} {Math.max(0,Math.ceil(value))}/{max}</Text><View style={styles.barBg}><View style={[styles.barFill,{width:`${Math.max(0,Math.min(100,value/max*100))}%`,backgroundColor:color}]}/></View></View>
}
export default function App(){
 const [state,setState]=useState<GameState|null>(null);const [name,setName]=useState('Kael');const [heroClass,setHeroClass]=useState<HeroClass>('guerreiro');
 const [tab,setTab]=useState<Tab>('aventura');const [enemy,setEnemy]=useState<Enemy|null>(null);const [story,setStory]=useState<string|null>(null);const [loaded,setLoaded]=useState(false);
 useEffect(()=>{AsyncStorage.getItem(SAVE).then(raw=>{setState(deserialize(raw));setLoaded(true)}).catch(()=>setLoaded(true))},[]);
 useEffect(()=>{if(state)AsyncStorage.setItem(SAVE,serialize(state)).catch(()=>{})},[state]);
 const questList=useMemo(()=>state?quests(state):[],[state]);
 function update(fn:(s:GameState)=>void){setState(prev=>{if(!prev)return prev;const s=clone(prev);fn(s);return s})}
 function log(s:GameState,msg:string){s.log=[msg,...s.log].slice(0,30)}
 function start(){const s=newGame(name,heroClass);setState(s);setEnemy(null);setStory('Você acorda na praça de Brumalta sem lembrar como chegou. Todos conhecem seu rosto. Ninguém ousa dizer seu nome em voz alta. A anciã Mira espera junto ao sino.')}
 function travel(loc:LocationId){if(enemy)return;if(CHAPTER3_LOCATIONS.includes(loc)&&!state?.flags.boss2){setStory('A Capital só acorda depois do Farol. Termine o Capítulo 2 para abrir o capítulo final.');return}if(CHAPTER2_LOCATIONS.includes(loc)&&!state?.flags.boss){setStory('Esse caminho ainda está selado pelo esquecimento. Termine o Capítulo 1 e derrote o Guardião Cinzento para abrir o Capítulo 2.');return}update(s=>{s.location=loc;log(s,`Você viajou para ${LOCATIONS[loc].name}.`)});setStory(null)}
 function talkMira(){
  if(!state||state.location!=='vila')return;
  if(state.flags.boss&&!state.flags.chave){update(s=>{s.flags.chave=true;s.chapter=2;s.inventory.chaveSino=1;s.inventory.pocaoEco+=2;log(s,'Mira entregou a Chave do Sino e 2 Poções do Eco. Capítulo 2 aberto: Porto das Marés Mortas.')});setStory('MIRA: “A vila lembrou da guerra esta noite. Agora os navios voltaram sem tripulação. Leve a Chave do Sino ao Porto das Marés Mortas e descubra quem deu a primeira ordem.”');return}
  if(state.flags.boss2&&!state.flags.capitalAberta){update(s=>{s.flags.capitalAberta=true;s.chapter=3;s.inventory.elixirFinal+=1;log(s,'Mira tocou o sino pela décima quarta vez. Capítulo 3 aberto: Capital Adormecida. +1 Elixir da Aurora.')});setStory('MIRA: “O Almirante lembrou, mas a Capital continua dormindo. A Rainha do Esquecimento guarda o Coração. Acorde a cidade, atravesse o Jardim das Horas e decida: lembrar de tudo, ou esquecer para sempre?”');return}
  if(state.flags.boss3){setStory('MIRA: “O sino agora toca só as horas verdadeiras. Obrigada por nos devolver o passado — e o futuro.”');return}
  if(state.flags.boss2){setStory('MIRA: “Você devolveu o nome dele e a vila escolheu lembrar. Isso é mais corajoso que vencer uma guerra.”');return}
  if(!state.flags.mira){setStory('MIRA: “O Coração de Aurélia foi partido para que o reino esquecesse uma guerra. Mas o esquecimento virou uma fome. Traga-me 3 ervas luminosas e eu devolvo um pedaço do seu passado.”');return}
  if(state.herbs>=3&&!state.flags.ervasEntregues){update(s=>{s.flags.ervasEntregues=true;s.inventory.erva=0;s.hero.reputation+=2;s.hero.gold+=60;log(s,'Mira preparou o chá da memória: você viu uma torre e ouviu sua própria voz pedindo perdão. +60 ouro.')});setStory('A memória volta como um relâmpago: você estava na Torre quando o Coração se partiu. Mira sussurra: “Então não fuja do Guardião. Pergunte o que ele guarda.”');return}
  setStory('MIRA: “As ruínas guardam a verdade. A caverna guarda o fragmento. A torre guarda o preço. Vá com o coração inteiro, mesmo partido.”');
 }
 function talkPlace(){
  if(!state)return;
  if(state.location==='porto')setStory(state.flags.porto?'CAPITÃ LUME: “A Carta da Maré prova que a ordem veio do Farol. O Arquivo Submerso guarda o registro completo.”':'CAPITÃ LUME: “Meu navio voltou sem ninguém, mas com as velas cheias de nomes. Derrote o Marinheiro Sem Rosto e pegue a Carta da Maré.”');
  if(state.location==='arquivo')setStory(state.flags.arquivo?'ARQUIVISTA: “O Registro está com você. No Salão dos Nomes, decidirá se Brumalta aguenta a verdade.”':'ARQUIVISTA: “A guerra não foi vencida, foi arquivada. O Arquivista Afogado guarda o Registro entre ordens seladas.”');
  if(state.location==='salao'&&!state.flags.salao)setStory('As placas sussurram. Ler todos os nomes devolve a verdade e reputação, mas fere o coração. Selar o salão protege a vila e rende ouro dos anciãos. Escolha abaixo.');
  if(state.location==='farol')setStory(state.flags.boss2?'O farol agora guia navios de verdade. O horizonte voltou.':'O feixe do farol apaga o horizonte. O Almirante Sem Nome espera no topo.');
  if(state.location==='capital')setStory(state.flags.capital?'A Capital acordou: sinos, risos e choro ao mesmo tempo. O Jardim das Horas abriu.':'Todos repetem o mesmo dia. O Sonâmbulo Armado patrulha a praça sem acordar.');
  if(state.location==='jardim')setStory(state.flags.jardim?'As horas voltaram a correr. A Coroa do Eco aponta para o Coração.':'Relógios florescem nas árvores. O Guardião das Horas cobra cada minuto vendido.');
  if(state.location==='coracao')setStory(state.flags.boss3?'O Coração bate inteiro sobre o lago de estrelas. Aurélia lembra — e continua.':'A Rainha do Esquecimento aguarda sua decisão final.');
 }
 function chooseNames(kind:'verdade'|'proteger'){update(s=>{s.flags.salao=true;s.flags.salaoVerdade=kind==='verdade';if(kind==='verdade'){s.hero.reputation+=6;s.hero.hp=Math.max(1,s.hero.hp-25);log(s,'Você leu os nomes em voz alta. Brumalta lembrou — e chorou. Reputação +6, -25 de vida.')}else{s.hero.gold+=180;s.hero.reputation=Math.max(0,s.hero.reputation-2);log(s,'Você selou o Salão. Os anciãos pagaram 180 de ouro pelo silêncio.')}});setStory('Uma última placa se acende sozinha: o nome do Almirante está no Farol. É hora de terminar o Capítulo 2.')}
 function chooseOath(kind:'juramento'|'ouro'){update(s=>{s.flags.mira=true;if(kind==='juramento'){s.hero.reputation+=3;log(s,'Você jurou proteger Brumalta. Reputação +3.')}else{s.hero.gold+=70;log(s,'Você cobrou pelo risco. +70 ouro. Mira sorriu sem aprovar.')}});setStory('Mira entrega um mapa desenhado em casca de árvore. “Floresta primeiro. E cuidado: os lobos farejam lembranças.”')}
 function explore(){
  if(!state||enemy)return;
  if(state.location==='floresta'&&state.herbs<3&&Math.random()<0.72){update(s=>{s.herbs++;s.inventory.erva=s.herbs;log(s,`Você colheu uma Erva Luminosa (${s.herbs}/3).`)});return}
  if(state.location==='caverna'&&state.flags.ruinas&&!state.inventory.fragmento&&!state.flags.fragmentoGuardado){setEnemy(enemyFor('caverna',state.hero.level));setStory('Um Morcego de Cristal desce do teto cantando com a sua voz. Atrás dele, o Fragmento pulsa.');return}
  setEnemy(enemyFor(state.location,state.hero.level));setStory(null);
 }
 function enterTower(){
  if(!state)return;
  if(!state.inventory.fragmento){setStory('A Torre não tem porta para você — ainda. Ela exige o Fragmento da Caverna do Eco Fundo.');return}
  setEnemy(enemyFor('torre',state.hero.level,true));setStory(enemyFor('torre',state.hero.level,true).intro);
 }
 function enterFarol(){
  if(!state)return;
  if(!state.flags.salao){setStory('O Farol exige uma decisão do Salão dos Nomes antes de revelar o Almirante.');return}
  const e=enemyFor('farol',state.hero.level,true);setEnemy(e);setStory(e.intro);
 }
 function enterCoracao(){
  if(!state)return;
  if(!state.flags.jardim){setStory('O Coração exige a Coroa do Eco do Jardim das Horas.');return}
  const e=enemyFor('coracao',state.hero.level,true);setEnemy(e);setStory(e.intro);
 }
 function finishVictory(s:GameState,e:Enemy){
  s.victories++;s.hero.gold+=e.gold;log(s,`Vitória sobre ${e.name}! +${e.xp} XP, +${e.gold} ouro.`);gainXp(s,e.xp).forEach(m=>log(s,m));
  if(e.id==='ruinas'&&!s.flags.ruinas){s.flags.ruinas=true;log(s,'Na Sentinela quebrada havia uma placa: “Nós escolhemos esquecer. Ele apenas obedeceu.”')}
  if(e.id==='caverna'&&s.flags.ruinas&&!s.inventory.fragmento){s.inventory.fragmento=1;s.flags.fragmentoGuardado=true;log(s,'Você pegou o Fragmento de Aurélia. Ele mostra uma criança escondendo uma chave sob o sino.')}
  if(e.id==='porto'&&!s.flags.porto){s.flags.porto=true;s.inventory.cartaMare=1;log(s,'Você pegou a Carta da Maré Morta: a ordem de partida veio do Farol.')}
  if(e.id==='arquivo'&&!s.flags.arquivo){s.flags.arquivo=true;s.inventory.registro=1;log(s,'Você recuperou o Registro da Guerra. A primeira ordem tem assinatura e selo.')}
  if(e.id==='almirante'){s.flags.boss2=true;s.ending='capitulo2';log(s,'O Almirante recuperou o nome e apagou o feixe do esquecimento. FIM DO CAPÍTULO 2.')}
  if(e.id==='capital'&&!s.flags.capital){s.flags.capital=true;log(s,'A Capital acordou de uma vez: vinte anos de manhãs atrasadas.')}
  if(e.id==='jardim'&&!s.flags.jardim){s.flags.jardim=true;s.inventory.coroaEco=1;log(s,'Você pegou a Coroa do Eco. As horas vendidas voltaram ao reino.')}
  if(e.id==='rainha'){s.flags.boss3=true;s.inventory.coracaoInteiro=1;s.ending=s.flags.salaoVerdade?'verdade':'protecao';log(s,'A Rainha se dissolve em pétalas. O Coração de Aurélia bate inteiro. FIM DA CAMPANHA.')}
  if(e.boss&&e.id==='guardiao'){s.flags.boss=true;s.chapter=2;s.inventory.fragmento=0;log(s,'O Guardião se ajoelha. “Finalmente alguém perguntou.” O Capítulo 1 termina — e a memória do reino começa a voltar.')}
 }
 function battle(action:'ataque'|'habilidade'|'defender'|'fugir'){
  if(!state||!enemy)return;
  if(action==='fugir'&&!enemy.boss){setEnemy(null);update(s=>log(s,'Você escapou para a névoa.'));return}
  const s=clone(state);const e={...enemy};let guard=false;
  if(action==='ataque'){const d=damage(totalAtk(s),e.def,1,rand(.9,1.15));e.hp-=d;log(s,`Você atacou ${e.name}: ${d} de dano.`)}
  if(action==='habilidade'){
   const cost=s.hero.heroClass==='maga'?16:12;
   if(s.hero.mp<cost){log(s,'Mana insuficiente para a habilidade.')}else{s.hero.mp-=cost;const d=damage(totalAtk(s),e.def,1.75,rand(.95,1.2));e.hp-=d;log(s,`Habilidade especial! ${d} de dano em ${e.name}.`)}
  }
  if(action==='defender'){guard=true;s.hero.mp=Math.min(s.hero.maxMp,s.hero.mp+10);log(s,'Você se defendeu e recuperou 10 de mana.')}
  if(e.hp<=0){finishVictory(s,e);setState(s);setEnemy(null);if(e.id==='rainha')setStory(state.flags.salaoVerdade?'FINAL DA VERDADE: você leu os nomes e agora devolve todas as memórias. Aurélia chora, perdoa e reconstrói. O sino toca a primeira hora de um reino novo. FIM DA CAMPANHA — obrigado por jogar Ecos de Aurélia.':'FINAL DA PROTEÇÃO: você selou o salão e agora guarda as memórias mais dolorosas no Coração. Aurélia lembra o suficiente para não repetir a guerra. FIM DA CAMPANHA — obrigado por jogar Ecos de Aurélia.');else if(e.id==='almirante')setStory('O Almirante diz o próprio nome pela primeira vez em vinte anos. Os navios do porto acendem lanternas. Brumalta lembra da guerra — e escolhe não repeti-la. FIM DO CAPÍTULO 2. Continue explorando, subindo de nível e completando o inventário.');else if(e.boss)setStory('O Guardião entrega a Chave do Sino. “No próximo capítulo, Brumalta lembrará da guerra — e de quem a começou.” FIM DO CAPÍTULO 1. Você pode continuar explorando, subir de nível e completar seu inventário.');return}
  const ed=damage(e.atk,totalDef(s),guard?0.45:1,rand(.85,1.15));s.hero.hp-=ed;log(s,`${e.name} revidou: ${ed} de dano.`);
  if(s.hero.hp<=0){s.hero.hp=Math.ceil(s.hero.maxHp/2);s.hero.gold=Math.max(0,s.hero.gold-30);s.location='vila';log(s,'Você desmaiou e acordou na Vila. Mira cobrou 30 de ouro pelo chá.');setEnemy(null);setStory('Mira: “Morrer também é uma forma de esquecer. Não tente de novo.”')}
  setState(s);setEnemy(e);
 }
 function useItem(id:ItemId){
  if(!state||state.inventory[id]<=0)return;const item=ITEMS[id];
  update(s=>{
   if(item.kind==='arma'){s.equipped.weapon=id;log(s,`Equipou ${item.name}.`);return}
   if(item.kind==='armadura'){s.equipped.armor=id;log(s,`Equipou ${item.name}.`);return}
   if(item.kind==='amuleto'){s.equipped.amulet=id;log(s,`Equipou ${item.name}.`);return}
   if(id==='pocao'){s.inventory.pocao--;s.hero.hp=Math.min(s.hero.maxHp,s.hero.hp+45);log(s,'Poção Rubra: +45 de vida.')}
   if(id==='pocaoEco'){s.inventory.pocaoEco--;s.hero.hp=Math.min(s.hero.maxHp,s.hero.hp+90);s.hero.mp=Math.min(s.hero.maxMp,s.hero.mp+25);log(s,'Poção do Eco: +90 de vida e +25 de mana.')}
   if(id==='elixirFinal'){s.inventory.elixirFinal--;s.hero.hp=s.hero.maxHp;s.hero.mp=s.hero.maxMp;log(s,'Elixir da Aurora: vida e mana cheias.')}
   if(id==='pocaoMaior'){s.inventory.pocaoMaior--;s.hero.hp=s.hero.maxHp;s.hero.mp=Math.min(s.hero.maxMp,s.hero.mp+20);log(s,'Elixir do Amanhecer: vida cheia.')}
  });
 }
 function buy(id:ItemId){if(!state)return;const item=ITEMS[id];if(state.hero.gold<item.price)return;update(s=>{s.hero.gold-=item.price;s.inventory[id]++;log(s,`Comprou ${item.name}.`)})}
 function rest(){update(s=>{if(s.hero.gold<15)return;s.hero.gold-=15;s.hero.hp=s.hero.maxHp;s.hero.mp=s.hero.maxMp;log(s,'Você descansou na estalagem. Vida e mana cheias.')})}
 if(!loaded)return <View style={styles.center}><Text style={styles.title}>Ecos de Aurélia</Text><Text style={styles.muted}>Carregando seu destino…</Text></View>;
 if(!state)return <ScrollView contentContainerStyle={styles.create}><StatusBar style="light"/>
  <Text style={styles.kicker}>RPG ORIGINAL • CAMPANHA COMPLETA</Text><Text style={styles.title}>Ecos de{'\n'}Aurélia</Text>
  <Text style={styles.intro}>Um reino vendeu suas memórias para esquecer uma guerra. Agora o sino toca treze vezes, os lobos farejam lembranças e só você ouve o Coração partido chamar.</Text>
  <Text style={styles.label}>Nome do herói</Text><TextInput value={name} onChangeText={setName} style={styles.input} maxLength={18}/>
  {([['guerreiro','⚔ Guerreiro','Vida alta, defesa firme, juramento pesado.'],['maga','✦ Maga','Mana profunda e dano arcano devastador.'],['arqueiro','➶ Arqueiro','Equilíbrio, precisão e instinto de caçador.']] as [HeroClass,string,string][]).map(([c,t,d])=>
   <Pressable key={c} onPress={()=>setHeroClass(c)} style={[styles.classCard,heroClass===c&&styles.selected]}><Text style={styles.cardTitle}>{t}</Text><Text style={styles.muted}>{d}</Text></Pressable>)}
  <Pressable style={styles.primary} onPress={start}><Text style={styles.primaryText}>Começar a aventura</Text></Pressable>
  <Text style={styles.muted}>Android • iOS • Web • Save automático no aparelho</Text>
 </ScrollView>;
 const h=state.hero;
 return <View style={styles.root}><StatusBar style="light"/>
  <ScrollView contentContainerStyle={styles.content}>
   <View style={styles.header}><View><Text style={styles.heroName}>{h.name} • Nv. {h.level}</Text><Text style={styles.muted}>{h.heroClass} • ATQ {totalAtk(state)} • DEF {totalDef(state)} • Rep. {h.reputation}</Text></View><Text style={styles.gold}>◉ {h.gold}</Text></View>
   <Bar label="Vida" value={h.hp} max={h.maxHp} color="#ff5d73"/><Bar label="Mana" value={h.mp} max={h.maxMp} color="#58c8ff"/>
   <SceneArt location={state.location} enemy={enemy}/>
   <Text style={styles.desc}>{enemy?enemy.intro:LOCATIONS[state.location].description}</Text>
   {enemy&&<Bar label={enemy.name} value={enemy.hp} max={enemy.maxHp} color="#ffb36e"/>}
   {story&&<View style={styles.story}><Text style={styles.storyText}>{story}</Text></View>}
   {tab==='aventura'&&<>
    {enemy?<View style={styles.grid}>
      <Action label="⚔ Atacar" onPress={()=>battle('ataque')}/><Action label="✦ Habilidade" onPress={()=>battle('habilidade')}/>
      <Action label="⛨ Defender" onPress={()=>battle('defender')}/><Action label="↩ Fugir" onPress={()=>battle('fugir')}/>
      <Action label={`◍ Poção (${state.inventory.pocao})`} onPress={()=>useItem('pocao')}/>{state.inventory.pocaoEco>0&&<Action label={`◍ Poção do Eco (${state.inventory.pocaoEco})`} onPress={()=>useItem('pocaoEco')}/>}
    </View>:<>
     <View style={styles.grid}>
      {state.location==='vila'&&<Action label="◉ Falar com Mira" onPress={talkMira}/>}
      <Action label="✧ Explorar / lutar" onPress={explore}/>
      {state.location==='vila'&&<Action label="☾ Descansar (15◉)" onPress={rest}/>}
      {state.location==='torre'&&<Action label="♜ Enfrentar Guardião" onPress={enterTower}/>}
      {(CHAPTER2_LOCATIONS.includes(state.location)||CHAPTER3_LOCATIONS.includes(state.location))&&<Action label="◉ Conversar / ouvir" onPress={talkPlace}/>}
      {state.location==='farol'&&!state.flags.boss2&&<Action label="⚓ Enfrentar o Almirante" onPress={enterFarol}/>}
      {state.location==='coracao'&&!state.flags.boss3&&<Action label="♛ Enfrentar a Rainha" onPress={enterCoracao}/>}
     </View>
     {state.location==='salao'&&!state.flags.salao&&story?.startsWith('As placas')&&<View style={styles.grid}><Action label="Ler os nomes (verdade)" onPress={()=>chooseNames('verdade')}/><Action label="Selar o salão (proteger)" onPress={()=>chooseNames('proteger')}/></View>}
     {story?.startsWith('MIRA: “O Coração')&&!state.flags.mira&&<View style={styles.grid}><Action label="Jurar proteger a vila" onPress={()=>chooseOath('juramento')}/><Action label="Cobrar 70 de ouro" onPress={()=>chooseOath('ouro')}/></View>}
     <Text style={styles.section}>Mapa de Aurélia</Text>
     <View style={styles.grid}>{(Object.keys(LOCATIONS) as LocationId[]).map(loc=><Action key={loc} label={`${state.location===loc?'◆ ':(CHAPTER2_LOCATIONS.includes(loc)&&!state.flags.boss)||(CHAPTER3_LOCATIONS.includes(loc)&&!state.flags.boss2)?'🔒 ':'◇ '}${LOCATIONS[loc].name}`} onPress={()=>travel(loc)}/>)}</View>
    </>}
   </>}
   {tab==='inventario'&&<>{(Object.keys(ITEMS) as ItemId[]).filter(id=>state.inventory[id]>0).map(id=><View key={id} style={styles.row}><Text style={styles.cardTitle}>{ITEMS[id].glyph} {ITEMS[id].name} ×{state.inventory[id]}</Text><Text style={styles.muted}>{ITEMS[id].desc}</Text>{ITEMS[id].kind!=='missao'&&<Pressable style={styles.smallBtn} onPress={()=>useItem(id)}><Text style={styles.btnText}>{ITEMS[id].kind==='consumivel'?'Usar':'Equipar'}</Text></Pressable>}</View>)}</>}
   {tab==='missoes'&&<>{questList.map(q=><View key={q.title} style={[styles.row,q.current&&styles.selected]}><Text style={styles.cardTitle}>{q.done?'✓':q.current?'◆':'◇'} Cap. {q.chapter} — {q.title}</Text><Text style={styles.muted}>{q.desc}</Text></View>)}
    <Pressable style={styles.danger} onPress={async()=>{await AsyncStorage.removeItem(SAVE);setState(null);setEnemy(null)}}><Text style={styles.btnText}>Apagar save e recomeçar</Text></Pressable></>}
   {tab==='loja'&&<>{(['pocao','pocaoMaior','espada','cajado','arco','armadura','amuleto',...(state.flags.boss?['pocaoEco','laminaMare','mantoArquivo','seloNome']:[]),...(state.flags.boss2?['elixirFinal','armaAurora','mantoAurora']:[])] as ItemId[]).map(id=><View key={id} style={styles.row}><Text style={styles.cardTitle}>{ITEMS[id].glyph} {ITEMS[id].name} — {ITEMS[id].price}◉</Text><Text style={styles.muted}>{ITEMS[id].desc}</Text><Pressable style={[styles.smallBtn,h.gold<ITEMS[id].price&&styles.disabled]} onPress={()=>buy(id)}><Text style={styles.btnText}>Comprar</Text></Pressable></View>)}</>}
   <Text style={styles.section}>Crônica</Text>
   {state.log.slice(0,8).map((l,i)=><Text key={i} style={styles.log}>• {l}</Text>)}
  </ScrollView>
  <View style={styles.tabs}>{([['aventura','◆ Aventura'],['inventario','▣ Itens'],['missoes','☰ Missões'],['loja','◉ Loja']] as [Tab,string][]).map(([t,label])=><Pressable key={t} onPress={()=>setTab(t)} style={styles.tab}><Text style={[styles.tabText,tab===t&&styles.tabActive]}>{label}</Text></Pressable>)}</View>
 </View>
}
function Action({label,onPress}:{label:string;onPress:()=>void}){return <Pressable style={styles.action} onPress={onPress}><Text style={styles.actionText}>{label}</Text></Pressable>}
const styles=StyleSheet.create({
 root:{flex:1,backgroundColor:'#0b1026'},center:{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:'#0b1026',padding:24},
 create:{flexGrow:1,backgroundColor:'#0b1026',padding:24,paddingTop:54,gap:14},kicker:{color:'#ffd76e',fontWeight:'800',letterSpacing:2},
 title:{color:'#fff',fontSize:52,fontWeight:'900',lineHeight:54},intro:{color:'#c9d2ff',fontSize:17,lineHeight:25},label:{color:'#fff',fontWeight:'700'},
 input:{backgroundColor:'#182040',color:'#fff',borderRadius:14,padding:16,fontSize:18,borderWidth:1,borderColor:'#3a4a86'},
 classCard:{backgroundColor:'#151d3d',borderRadius:18,padding:18,borderWidth:1,borderColor:'#2c3a6e'},selected:{borderColor:'#ffd76e',backgroundColor:'#25204a'},
 cardTitle:{color:'#fff',fontSize:17,fontWeight:'800'},muted:{color:'#aeb9e8',lineHeight:21},primary:{backgroundColor:'#ffd76e',borderRadius:18,padding:18,alignItems:'center'},
 primaryText:{color:'#20163a',fontSize:18,fontWeight:'900'},content:{padding:18,paddingTop:48,paddingBottom:110,gap:12,maxWidth:760,width:'100%',alignSelf:'center'},
 header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},heroName:{color:'#fff',fontSize:22,fontWeight:'900'},gold:{color:'#ffd76e',fontSize:20,fontWeight:'900'},
 barWrap:{gap:4},barLabel:{color:'#dbe3ff',fontWeight:'700'},barBg:{height:12,backgroundColor:'#1b2447',borderRadius:99,overflow:'hidden'},barFill:{height:'100%',borderRadius:99},
 scene:{height:300,borderRadius:26,overflow:'hidden',position:'relative'},star:{position:'absolute',width:4,height:4,borderRadius:99,backgroundColor:'#fff'},
 moon:{position:'absolute',right:34,top:28,width:58,height:58,borderRadius:99,opacity:.92},mountain:{position:'absolute',bottom:42,width:260,height:260,transform:[{rotate:'45deg'}]},
 ground:{position:'absolute',left:0,right:0,bottom:0,height:74},house:{position:'absolute',left:45,bottom:62,width:82,height:66,backgroundColor:'#2a1f3d',borderTopWidth:18,borderTopColor:'#6e3b5e'},
 towerSmall:{position:'absolute',left:160,bottom:62,width:42,height:128,backgroundColor:'#241b38'},tree:{position:'absolute',bottom:58,width:34,backgroundColor:'#123528',borderTopLeftRadius:40,borderTopRightRadius:40},
 pillar:{position:'absolute',bottom:62,width:30,height:142,backgroundColor:'#4d4166'},crystal:{position:'absolute',bottom:66,width:34,height:128,backgroundColor:'#65d9ff',opacity:.85,borderRadius:8},
 bigTower:{position:'absolute',alignSelf:'center',bottom:60,width:104,height:205,backgroundColor:'#24182f'},towerWindow:{position:'absolute',alignSelf:'center',bottom:190,width:30,height:42,borderRadius:16,backgroundColor:'#ffd76e'},
 ship:{position:'absolute',left:45,bottom:64,width:110,height:38,backgroundColor:'#3a2a4d',borderBottomLeftRadius:28,borderBottomRightRadius:28},
 mast:{position:'absolute',left:95,bottom:96,width:6,height:118,backgroundColor:'#d9c7a7'},
 shelf:{position:'absolute',bottom:62,width:58,height:150,backgroundColor:'#173f35',borderWidth:3,borderColor:'#7bf1d355'},
 plaque:{position:'absolute',bottom:92,width:58,height:82,backgroundColor:'#8a6d3b',borderRadius:8,borderWidth:2,borderColor:'#ffd6a5'},
 lighthouse:{position:'absolute',alignSelf:'center',bottom:60,width:72,height:215,backgroundColor:'#e8e3d9',borderTopWidth:34,borderTopColor:'#ff8fab'},
 beam:{position:'absolute',right:20,top:52,width:190,height:26,backgroundColor:'#ffd76e66',transform:[{rotate:'-12deg'}]},
 flower:{position:'absolute',bottom:72,width:42,height:92,backgroundColor:'#2e7a5c',borderTopLeftRadius:30,borderTopRightRadius:30,borderWidth:4,borderColor:'#a7f3d0'},
 heart:{position:'absolute',alignSelf:'center',bottom:92,width:118,height:118,borderRadius:59,backgroundColor:'#ff5d8f',alignItems:'center',justifyContent:'center',borderWidth:3,borderColor:'#ffd6e8'},
 heartGlyph:{color:'#fff',fontSize:64,fontWeight:'900'},
 enemyArt:{position:'absolute',alignSelf:'center',bottom:72,width:112,height:112,borderRadius:56,alignItems:'center',justifyContent:'center',borderWidth:3,borderColor:'#ffffff66'},
 enemyGlyph:{color:'#fff',fontSize:58,fontWeight:'900'},heroArt:{position:'absolute',alignSelf:'center',bottom:76,width:72,height:72,borderRadius:36,backgroundColor:'#ffd76e',alignItems:'center',justifyContent:'center'},
 heroGlyph:{color:'#34245e',fontSize:38},sceneCaption:{position:'absolute',left:18,bottom:14},sceneName:{color:'#fff',fontSize:25,fontWeight:'900'},sceneSub:{color:'#e8ecff'},
 desc:{color:'#c9d2ff',fontSize:16,lineHeight:24},story:{backgroundColor:'#1a2148',borderLeftWidth:4,borderLeftColor:'#ffd76e',borderRadius:16,padding:16},storyText:{color:'#fff',lineHeight:24,fontSize:16},
 grid:{flexDirection:'row',flexWrap:'wrap',gap:10},action:{flexGrow:1,flexBasis:'46%',backgroundColor:'#1d2852',borderRadius:16,padding:16,alignItems:'center',borderWidth:1,borderColor:'#354786'},
 actionText:{color:'#fff',fontWeight:'800',textAlign:'center'},section:{color:'#fff',fontSize:21,fontWeight:'900',marginTop:8},
 row:{backgroundColor:'#151d3d',borderRadius:18,padding:16,gap:8,borderWidth:1,borderColor:'#2c3a6e'},smallBtn:{alignSelf:'flex-start',backgroundColor:'#ffd76e',borderRadius:12,paddingHorizontal:16,paddingVertical:10},
 btnText:{color:'#20163a',fontWeight:'900'},disabled:{opacity:.35},danger:{backgroundColor:'#ff5d73',borderRadius:16,padding:16,alignItems:'center'},
 log:{color:'#aeb9e8',lineHeight:21},tabs:{position:'absolute',left:0,right:0,bottom:0,flexDirection:'row',backgroundColor:'#0e1533',paddingBottom:22,paddingTop:12,borderTopWidth:1,borderTopColor:'#2c3a6e'},
 tab:{flex:1,alignItems:'center'},tabText:{color:'#8f9bd0',fontWeight:'800'},tabActive:{color:'#ffd76e'},
});
