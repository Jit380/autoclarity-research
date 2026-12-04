import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-hero-image': () => h('figure', {class: 'quote-card'}, [
        h('figcaption', 'Fictional estimate · Shop A'),
        h('strong', '$164.00'),
        h('p', 'Cabin air filter replacement'),
        h('dl', ['Parts','$48','Labor','$108','Shop fee','$8'].map((item,i) => h(i % 2 ? 'dd' : 'dt', item)))
      ])
    })
  }
}
