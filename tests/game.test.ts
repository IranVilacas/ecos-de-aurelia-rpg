import test from 'node:test';import assert from 'node:assert/strict';
import {newGame,damage,gainXp,enemyFor,quests,serialize,deserialize,totalAtk} from '../src/game';
test('cria herói por classe',()=>{const s=newGame('Lira','maga');assert.equal(s.hero.name,'Lira');assert.ok(s.hero.maxMp>60);assert.equal(s.location,'vila')});
test('dano respeita defesa e mínimo',()=>{assert.ok(damage(20,5)>damage(20,15));assert.equal(damage(1,99),1)});
test('xp sobe nível e restaura',()=>{const s=newGame('Kael','guerreiro');s.hero.hp=10;const m=gainXp(s,200);assert.ok(s.hero.level>1);assert.equal(s.hero.hp,s.hero.maxHp);assert.ok(m.length>0)});
test('boss e inimigos por cenário',()=>{assert.equal(enemyFor('torre',3,true).boss,true);assert.match(enemyFor('floresta',1).name,/Lobo/)});
test('missões avançam em ordem',()=>{const s=newGame('Kael','arqueiro');assert.equal(quests(s)[0].current,true);s.flags.mira=true;assert.equal(quests(s)[1].current,true)});
test('equipamento aumenta ataque e save serializa',()=>{const s=newGame('Kael','guerreiro');const before=totalAtk(s);s.equipped.weapon='espada';assert.equal(totalAtk(s),before+7);assert.equal(deserialize(serialize(s))?.hero.name,'Kael');assert.equal(deserialize('x'),null)});
