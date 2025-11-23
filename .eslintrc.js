module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
  },
  extends: [
    'eslint:recommended',
    '@vue/eslint-config-typescript',
    'plugin:vue/vue3-essential', // 或 vue3-strong
  ],
  rules: {
    // 只关 template v-for key 警告，其余保留
    'vue/require-v-for-key': 'off',
  },
}