// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
    rules: {
        // I trust data coming from richtext by API
        'vue/no-v-html': 'off',
        // Vue 3 can handle multiple root nodes
        'vue/no-multiple-template-root': 'off',
    },
})
