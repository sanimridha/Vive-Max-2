import { useEffect, useRef, useState } from 'react'

export const useOnUnmount = onUnmount =>
  useEffect(() => {
    return () => onUnmount && onUnmount()
  }, [])

export const useOnMount = onMount =>
  useEffect(() => {
    onMount && onMount()
  }, [])

// Custom hook same as class components
export function useObjectState(initialObject) {
  const [state, setStateData] = useState(initialObject)
  const syncInitialData = useRef(initialObject)
  function setState(newValues = {}) {
    const finalResult = {
      ...syncInitialData.current,
      ...newValues,
    }
    syncInitialData.current = finalResult
    setStateData(finalResult)
  }

  return [state, setState]
}
