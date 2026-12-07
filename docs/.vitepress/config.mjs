import { defineConfig } from 'vitepress'

const groups = [
  ['Discovery', [['Business problem','business'], ['Competitive analysis','competition'], ['Market opportunities','opportunities'], ['Customer personas','personas'], ['Jobs to be done','jobs']]],
  ['Design decisions', [['Review 2 plan','plan'], ['Review 3 Build A/B','build'], ['Review 4 Improve','improve'], ['Design alternatives','alternatives'], ['Evidence and feature decisions','decisions'], ['Customer journey','journey'], ['Customer testing plan','testing']]],
  ['Research record', [['AI quality control','ai'], ['Peer feedback','peer'], ['Team contributions','team'], ['Original sources','sources'], ['Submission and rubric audit','submission']]]
]

export default defineConfig({
  title: 'AutoClarity',
  description: 'Understanding the repair estimate before authorization | IS117 research',
  base: '/autoclarity-research/',
  appearance: false,
  themeConfig: {
    nav: [{text: 'Research', link: '/business'}, {text: 'Plan', link: '/plan'}, {text: 'Build A/B', link: '/build'}, {text: 'Improve', link: '/improve'}, {text: 'Sources', link: '/sources'}, {text: 'Submission', link: '/submission'}],
    sidebar: groups.map(([text, pages]) => ({ text, items: pages.map(([text, path]) => ({text, link: '/' + path})) })),
    search: {provider: 'local'},
    footer: {message: 'AutoClarity · IS117-005 · Research phase'}
  }
})
