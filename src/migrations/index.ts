// import * as migration_20260624_175917_events2 from './20260624_175917_events2'
import * as migration_20260625_071952_campaigns from './20260625_071952_campaigns'

export const migrations = [
  // {
  //   up: migration_20260624_175917_events2.up,
  //   down: migration_20260624_175917_events2.down,
  //   name: '20260624_175917_events2',
  // },
  {
    up: migration_20260625_071952_campaigns.up,
    down: migration_20260625_071952_campaigns.down,
    name: '20260625_071952_campaigns',
  },
]
