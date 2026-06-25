import * as migration_20260624_175917_events2 from './20260624_175917_events2'

export const migrations = [
  {
    up: migration_20260624_175917_events2.up,
    down: migration_20260624_175917_events2.down,
    name: '20260624_175917_events2',
  },
]
