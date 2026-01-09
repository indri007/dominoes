'use client'

import { useState, useMemo } from 'react'

type DominoCard = [number, number]

const defaultDominoes: DominoCard[] = [
  [6, 1], [4, 3], [5, 1], [3, 4], [1, 1], [3, 4], [1, 2]
]

export default function Home() {
  const [dominoes, setDominoes] = useState<DominoCard[]>(defaultDominoes)
  const [removeNumber, setRemoveNumber] = useState<string>('')

  // Calculate double numbers
  const doubleCount = useMemo(() => {
    return dominoes.filter(([a, b]) => a === b).length
  }, [dominoes])

  // Format source data for display
  const sourceDisplay = useMemo(() => {
    return dominoes.map(([a, b]) => `[${a},${b}]`).join('')
  }, [dominoes])

  const sortAscending = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = a[0] + a[1]
      const totalB = b[0] + b[1]
      
      if (totalA !== totalB) {
        return totalA - totalB
      }
      
      // If totals are equal, prioritize domino cards with smaller numbers
      // Compare the smaller number in each domino first
      const minA = Math.min(a[0], a[1])
      const minB = Math.min(b[0], b[1])
      
      if (minA !== minB) {
        return minA - minB
      }
      
      // If min numbers are equal, compare the larger numbers
      const maxA = Math.max(a[0], a[1])
      const maxB = Math.max(b[0], b[1])
      
      return maxA - maxB
    })
    setDominoes(sorted)
  }

  const sortDescending = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = a[0] + a[1]
      const totalB = b[0] + b[1]
      
      if (totalA !== totalB) {
        return totalB - totalA
      }
      
      // If totals are equal, prioritize domino cards with larger numbers
      // Compare the larger number in each domino first
      const maxA = Math.max(a[0], a[1])
      const maxB = Math.max(b[0], b[1])
      
      if (maxA !== maxB) {
        return maxB - maxA
      }
      
      // If max numbers are equal, compare the smaller numbers
      const minA = Math.min(a[0], a[1])
      const minB = Math.min(b[0], b[1])
      
      return minB - minA
    })
    setDominoes(sorted)
  }

  const flipCards = () => {
    const flipped = dominoes.map(([a, b]): DominoCard => [b, a])
    setDominoes(flipped)
  }

  const removeDuplicates = () => {
    // Count occurrences of each normalized domino
    const counts = new Map<string, number>()
    dominoes.forEach(domino => {
      const normalized = [Math.min(domino[0], domino[1]), Math.max(domino[0], domino[1])]
      const key = normalized.join(',')
      counts.set(key, (counts.get(key) || 0) + 1)
    })
    
    // Keep only dominoes that appear exactly once
    const filtered = dominoes.filter(domino => {
      const normalized = [Math.min(domino[0], domino[1]), Math.max(domino[0], domino[1])]
      const key = normalized.join(',')
      return counts.get(key) === 1
    })
    
    setDominoes(filtered)
  }

  const removeByTotal = () => {
    const targetTotal = parseInt(removeNumber)
    if (isNaN(targetTotal)) return
    
    const filtered = dominoes.filter(([a, b]) => a + b !== targetTotal)
    setDominoes(filtered)
    setRemoveNumber('')
  }

  const resetData = () => {
    setDominoes(defaultDominoes)
    setRemoveNumber('')
  }

  return (
    <div className="container">
      <h1>Dominoes</h1>
      
      <div className="section">
        <div className="section-title">Source</div>
        <div className="source-data">{sourceDisplay}</div>
      </div>

      <div className="section">
        <div className="section-title">Double Numbers</div>
        <div className="double-count">{doubleCount}</div>
      </div>

      <div className="dominoes-grid">
        {dominoes.map((domino, index) => (
          <DominoCard key={index} domino={domino} />
        ))}
      </div>

      <div className="controls">
        <button className="btn" onClick={sortAscending}>
          Sort (ASC)
        </button>
        <button className="btn" onClick={sortDescending}>
          Sort (DESC)
        </button>
        <button className="btn" onClick={flipCards}>
          Flip
        </button>
        <button className="btn" onClick={removeDuplicates}>
          Remove Dup
        </button>
        <button className="btn" onClick={resetData}>
          Reset
        </button>
      </div>

      <div className="remove-section">
        <input
          type="text"
          className="number-input"
          placeholder="Input Number"
          value={removeNumber}
          onChange={(e) => setRemoveNumber(e.target.value)}
        />
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <button className="btn" onClick={removeByTotal}>
          Remove
        </button>
      </div>
    </div>
  )
}

function DominoCard({ domino }: { domino: DominoCard }) {
  const [top, bottom] = domino

  return (
    <div className="domino-card">
      <div className="domino-half">{top}</div>
      <div className="domino-half">{bottom}</div>
    </div>
  )
}