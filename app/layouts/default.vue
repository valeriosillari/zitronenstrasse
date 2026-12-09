<template>
    <MoleculesNoJsFallback />

    <MoleculesSplashscreen />

    <OrganismsHeader />

    <div role="main" class="main-container">
        <slot />
    </div>

    <OrganismsFooter />
</template>

<script lang="ts" setup>
const navigationStore = useNavigationStore()
const route = useRoute()
const isHtmlClassJsEnabled = ref(false)

useHead({
    htmlAttrs: {
        class: computed(() => (isHtmlClassJsEnabled.value ? 'js' : 'no-js')),
    },
    bodyAttrs: {
        class: computed(() =>
            navigationStore.isNavOpen ? 'is-navigation-open-body' : ''
        ),
    },
})

watch(
    () => route.fullPath,
    () => navigationStore.resetNavState()
)

onMounted(() => {
    isHtmlClassJsEnabled.value = true
})
</script>

<style lang="sass">
.main-container
    min-height: $map_height

.page-enter-active,
.page-leave-active
    transition: all 0.5s

.page-enter-from,
.page-leave-to
    opacity: 0
    filter: blur(1rem)
</style>
