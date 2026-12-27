import * as migration_20261226_164823_awal from './20261226_164823_awal';
import * as migration_20261227_040942_dua_bahasa from './20261227_040942_dua_bahasa';

export const migrations = [
  {
    up: migration_20261226_164823_awal.up,
    down: migration_20261226_164823_awal.down,
    name: '20261226_164823_awal',
  },
  {
    up: migration_20261227_040942_dua_bahasa.up,
    down: migration_20261227_040942_dua_bahasa.down,
    name: '20261227_040942_dua_bahasa'
  },
];
