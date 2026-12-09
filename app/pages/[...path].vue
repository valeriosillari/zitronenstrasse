<template>
    <div class="b-page-detail">
        <div class="container">
            <h1>
                {{ pageTitle }}
            </h1>

            <AtomsRichText
                v-if="pageDescription"
                :rich-text="pageDescription"
            />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { documentToHtmlString } from '@contentful/rich-text-html-renderer'
import GQL_QUERY_PAGE_BY_URL_REFERENCE from '@/graphql/page'
import type { TypePageCollection } from '@Types/TypePageCollection'

definePageMeta({
    key: (route) => route.path,
})

const route = useRoute()
useNavigationResetOnMount()
const path = route.params.path
const urlReference = Array.isArray(path) ? path.join('/') : path

const runtimeConfig = useRuntimeConfig()

const { data, error } = await useAsyncQuery<TypePageCollection>(
    GQL_QUERY_PAGE_BY_URL_REFERENCE,
    {
        limit: runtimeConfig.public.limitQueryGql,
        urlReference,
    }
)

if (error.value) {
    throw error.value
}

const page = data.value?.pageCollection?.items[0]

const pageNotFoundError = () => {
    return createError({
        statusCode: 404,
        message: 'Page not found. YO',
        fatal: true,
    })
}

if (!page) {
    throw pageNotFoundError()
}

const pageTitle = computed(() => {
    return page?.title
})

const pageDescription = computed(() => {
    if (page?.description) {
        return documentToHtmlString(page?.description.json)
    }
    return false
})

const pageMetaTitle = computed(() => {
    return `${page?.title} | ${runtimeConfig.public.headTitleString}`
})

const urlDynamicUrl = `${runtimeConfig.public.appMainUrl}${route.fullPath}`

useHead({
    title: pageMetaTitle,
    meta: [
        {
            // FB + Linkedin
            property: 'og:title',
            content: pageMetaTitle,
        },

        {
            property: 'og:url',
            content: urlDynamicUrl,
        },

        {
            property: 'og:image:alt',
            content: pageMetaTitle,
        },

        {
            name: 'twitter:title',
            content: pageMetaTitle,
        },

        {
            name: 'twitter:image:alt',
            content: pageMetaTitle,
        },
    ],
    link: [
        {
            rel: 'canonical',
            href: urlDynamicUrl,
        },
    ],
})
</script>

<style lang="sass">
.b-page-detail
    position: relative
    min-height: 100%
    padding: $space_04 $space_00
</style>
