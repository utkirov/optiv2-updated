import vue from 'eslint-plugin-vue'

export default [
  ...vue.configs['flat/essential'],
  {
    rules: {
      // Имена компонентов и страниц задаёт структура папок Nuxt.
      'vue/multi-word-component-names': 'off',
      'no-unused-vars': ['error', { caughtErrors: 'none' }],
      'no-dupe-keys': 'error',
      'no-unreachable': 'error',
      'no-constant-condition': 'error',
    },
  },
]
