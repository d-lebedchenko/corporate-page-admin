import * as migration_20251002_160256 from './20251002_160256';

export const migrations = [
  {
    up: migration_20251002_160256.up,
    down: migration_20251002_160256.down,
    name: '20251002_160256'
  },
];
