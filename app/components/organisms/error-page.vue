<template>
    <div class="b-error-page">
        <div class="container">
            <!-- css bg as svg | compass -->
            <span class="svg-icon-compass" />

            <h1>{{ title }}</h1>

            <NuxtLink
                :to="HOME_LINK.url"
                :external="isReloadHome"
                class="btn is-error-home-link"
            >
                Back to Homepage
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
import HOME_LINK from '@Config/homeLink'

withDefaults(
    defineProps<{
        title?: string
        isReloadHome?: boolean
    }>(),
    {
        title: 'Something went wrong.',
    }
)

const runtimeConfig = useRuntimeConfig()

useHead({
    title: `Ops! Error Page | ${runtimeConfig.public.headTitleString}`,
})
</script>

<style lang="sass">
.b-error-page
    padding: $space_04 $space_00
    text-align: center

.svg-icon-compass
    display: block
    width: 260px
    height: 260px
    margin: 30px auto
    background-image: url('~/assets/svg/compass.svg')
</style>
