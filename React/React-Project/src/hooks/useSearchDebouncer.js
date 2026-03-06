import { useEffect, useState } from "react";

function useSearchDebouncer(value) {
    const [debouncedValue, setDebouncedValue] = useState('')
    
    useEffect(() => {
        const delayDebouncer = setTimeout(() => {
            setDebouncedValue(value)
        }, 300)

        return () => clearTimeout(delayDebouncer)
    }, [value])

    return debouncedValue
}

export default useSearchDebouncer