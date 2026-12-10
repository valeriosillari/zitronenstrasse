<template>
    <OrganismsErrorPage v-if="!page" />

    <div v-else class="b-page-detail">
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
const path = route.params.path
const urlReference = Array.isArray(path) ? path.join('/') : path

const runtimeConfig = useRuntimeConfig()
const requestEvent = useRequestEvent()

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

if (!page && requestEvent) {
    setResponseStatus(requestEvent, 404, 'Not Found')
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

useNavigationResetOnMount()

if (page) {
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
}
</script>

<style lang="sass">
.b-page-detail
    position: relative
    min-height: 100%
    padding: $space_04 $space_00
</style>
