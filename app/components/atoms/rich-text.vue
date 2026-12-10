<template>
    <div class="b-rich-text" v-html="safeRichText" />
</template>

<script lang="ts" setup>
const props = defineProps<{
    richText: string
}>()

// Dynamic Import
// Load sanitize-html dynamically so it only loads when this component is created.
// Avoid issue for pages with no rich text (wrong route / id pages)
const { default: sanitizeHtml } = await import('sanitize-html')
const safeRichText = sanitizeHtml(props.richText)
</script>

<style lang="sass">
.b-rich-text
    b
        color: $color_text_accent
        font-weight: 400

    h2
        margin-top: $space_04

    h3
        @include font-size($h4-font-size)
        margin-top: $space_03
</style>
