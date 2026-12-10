export const useNavigationResetOnMount = () => {
    const navigationStore = useNavigationStore()

    onMounted(() => {
        navigationStore.resetNavState()
    })
}
