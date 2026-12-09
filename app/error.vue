<template>
    <NuxtLayout>
        <div class="error-container">
            <div class="container">
                <!-- css bg as svg | compass -->
                <span class="svg-icon-compass" />

                <h1>{{ title }}</h1>

                <NuxtLink :to="HOME_LINK.url" class="error-home-link" external>
                    Back to Homepage
                </NuxtLink>
            </div>
        </div>
    </NuxtLayout>
</template>

<script setup lang="ts">
import HOME_LINK from '@Config/homeLink'

useNavigationResetOnMount()

const runtimeConfig = useRuntimeConfig()

const props = defineProps({
    title: {
        type: String,
        default: 'Page not found.',
    },
})
const { title } = props

useHead({
    title: `Ops! Error Page | ${runtimeConfig.public.headTitleString}`,
})
</script>

<style lang="sass">
// main page container
.error-container
    margin: 40px auto
    text-align: center

.error-home-link
    display: inline-block
    background: $color_btn_bg
    border: 1px solid $color_btn_border
    color: $color_btn_txt
    padding: 4px 7.5px
    text-decoration: none

    &:hover
        border-color: $color_btn_border_hvr
        color: $color_btn_txt_hvr

.svg-icon-compass
    display: block
    width: 260px
    height: 260px
    margin: 30px auto
    background-image: url('assets/svg/compass.svg')
</style>
