import * as migration_20261207_091144_initial from './20261207_091144_initial';
import * as migration_20261211_084220_add_products_collection from './20261211_084220_add_products_collection';

export const migrations = [
  {
    up: migration_20261207_091144_initial.up,
    down: migration_20261207_091144_initial.down,
    name: '20261207_091144_initial',
  },
  {
    up: migration_20261211_084220_add_products_collection.up,
    down: migration_20261211_084220_add_products_collection.down,
    name: '20261211_084220_add_products_collection'
  },
];
