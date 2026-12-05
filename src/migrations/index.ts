import * as migration_20261205_181521_init from './20261205_181521_init';

export const migrations = [
  {
    up: migration_20261205_181521_init.up,
    down: migration_20261205_181521_init.down,
    name: '20261205_181521_init'
  },
];
