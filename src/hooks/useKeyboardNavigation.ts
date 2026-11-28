import { useEffect } from 'react'
import { useUniverse } from '../context/useUniverse'

export function useKeyboardNavigation(): void {
  const {
    activeDestination,
    selectedProjectId,
    selectedSkillId,
    setSelectedProjectId,
    setSelectedSkillId,
    closePanel,
    goHome,
  } = useUniverse()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable

      if (isEditable) return

      if (event.key === 'Escape') {
        if (selectedProjectId) {
          event.preventDefault()
          setSelectedProjectId(null)
          return
        }
        if (selectedSkillId) {
          event.preventDefault()
          setSelectedSkillId(null)
          return
        }
        if (activeDestination !== 'home') {
          event.preventDefault()
          closePanel()
        }
      } else if (event.key === 'Home') {
        event.preventDefault()
        goHome()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    activeDestination,
    selectedProjectId,
    selectedSkillId,
    setSelectedProjectId,
    setSelectedSkillId,
    closePanel,
    goHome,
  ])
}
