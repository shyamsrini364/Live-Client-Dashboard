import { createContext, useContext, useEffect, useState } from 'react'
import { scenarios, DEFAULT_SCENARIO } from '../data/dummyData'

const STORAGE_KEY = 'ppt-dashboard-scenario'

const ScenarioContext = createContext(null)

function readStoredScenarioKey() {
  if (typeof window === 'undefined') return DEFAULT_SCENARIO
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored && scenarios[stored] ? stored : DEFAULT_SCENARIO
}

export function ScenarioProvider({ children }) {
  const [scenarioKey, setScenarioKey] = useState(readStoredScenarioKey)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, scenarioKey)
  }, [scenarioKey])

  const value = {
    scenarioKey,
    setScenarioKey,
    scenario: scenarios[scenarioKey],
    scenarios,
  }

  return <ScenarioContext.Provider value={value}>{children}</ScenarioContext.Provider>
}

export function useScenario() {
  const context = useContext(ScenarioContext)
  if (!context) {
    throw new Error('useScenario must be used within a ScenarioProvider')
  }
  return context
}
