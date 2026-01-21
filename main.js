const character = {
  name: 'Элиндор',
  class: 'Воин',
  level: 50,
  stats: {
    strength: 85,
    agility: 45,
    intelligence: 20,
    hp: { current: 420, max: 500 },
    mana: { current: 50, max: 100 }
  },
  inventory: ['Меч рассвета', 'Стальной щит', 'Зелье здоровья', 'Ключ от старого храма'],
  location: {
    zone: 'Забытые земли',
    coordinates: { x: 123.7, y: 87.2, z: 0 }
  },
  guild: {
    name: 'Хранители клятвы',
    rank: 'Капитан'
  }
};

const party = [
  { name: 'Элиндор', class: 'Воин' },
  { name: 'Милара', class: 'Маг' },
  { name: 'Торгрим', class: 'Жрец' },
  { name: 'Сильванна', class: 'Лучник' }
];

const {name: characterName, class: characterClass, level} = character;

const {stats: {strength, intelligence}, location: {zone}} = character;

const {stats: {hp:{current: currentHP, max: maxHP}}} = character;

const {guild: {name: guildName}, title = 'Странник'} = character;

const {inventory: [primaryWeapon, , potion]} = character;
console.log(primaryWeapon, potion)

const {location: {coordinates: {x, y}}} = character;

