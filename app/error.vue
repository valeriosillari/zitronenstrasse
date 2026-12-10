<template>
    <NuxtLayout>
        <OrganismsErrorPage :title="title" is-reload-home />
    </NuxtLayout>
</template>

<script setup lang="ts">
useNavigationResetOnMount()

defineProps<{
    title?: string
}>()
</script>
