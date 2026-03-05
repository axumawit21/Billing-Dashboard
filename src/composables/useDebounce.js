import { ref, watch, onUnmounted } from 'vue'

export function useDebounce(value, delay = 300) {
    const debouncedValue = ref(value.value)
    let timeout = null

    watch(value, (newVal) => {
        if (timeout) clearTimeout(timeout)
        timeout = setTimeout(() => {
            debouncedValue.value = newVal
        }, delay)
    })

    onUnmounted(() => {
        if (timeout) clearTimeout(timeout)
    })

    return debouncedValue
}
