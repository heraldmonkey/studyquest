import { defineComponent, h } from 'vue'
import LabelPeeler from './LabelPeeler.vue'
import ScrubClean from './ScrubClean.vue'
import BubbleMath from './BubbleMath.vue'
import MemoryMatch from './MemoryMatch.vue'

const variant = (v) => defineComponent({
  inheritAttrs: false,
  setup(_, { attrs }) { return () => h(ScrubClean, { ...attrs, variant: v }) }
})

// gameId (see data/content.js) -> component
export const GAME_COMPONENTS = {
  'label-peeler': LabelPeeler,
  'window-wipe': variant('window'),
  'coin-restore': variant('coin'),
  'bubble-math': BubbleMath,
  'memory-match': MemoryMatch
}
