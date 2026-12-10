<template>
    <NuxtLayout>
        <OrganismsErrorPage
            :title="error.statusMessage"
            is-reload-home
        />
    </NuxtLayout>
</template>

<script setup lang="ts">
useNavigationResetOnMount()

defineProps<{
    error: {
        statusMessage?: string
    }
}>()
</script>
