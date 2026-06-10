'use client'

import React, { useState } from 'react'
import { Input } from '@yesbpo/ui'

interface TagInputProps {
  /** Lista de etiquetas actuales */
  tags: string[]
  /** Callback para agregar una nueva etiqueta */
  onTagAdd: (tag: string) => void
  /** Callback para eliminar una etiqueta existente */
  onTagRemove: (tag: string) => void
  /** Placeholder del campo de texto */
  placeholder?: string
  /** Deshabilitar el componente */
  disabled?: boolean
}

/**
 * TagInput — campo de texto que permite gestionar etiquetas como chips dismissibles.
 * Agrega etiquetas al presionar Enter o coma. Elimina etiquetas con el botón X.
 * Construido sobre primitivos @yes/ui (Input).
 */
export function TagInput({
  tags,
  onTagAdd,
  onTagRemove,
  placeholder = 'Añadir etiqueta...',
  disabled = false,
}: TagInputProps) {
  const [inputValue, setInputValue] = useState('')

  function commitTag(raw: string) {
    const trimmed = raw.trim()
    if (trimmed) {
      onTagAdd(trimmed)
    }
    setInputValue('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      commitTag(inputValue)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value
    if (val.endsWith(',')) {
      commitTag(val.slice(0, -1))
    } else {
      setInputValue(val)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--yes-space-2)',
      }}
    >
      {tags.length > 0 && (
        <ul
          role="list"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--yes-space-1)',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {tags.map((tag) => (
            <li
              key={tag}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '2px 8px',
                borderRadius: 'var(--yes-radius-badge)',
                background: 'var(--yes-color-badge-blue)',
                color: 'var(--yes-color-badge-blue-fg)',
                fontFamily: 'var(--yes-font-sans)',
                fontSize: 'var(--yes-text-xs)',
                fontWeight: 600,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              <span>{tag}</span>
              <button
                type="button"
                aria-label={`eliminar ${tag}`}
                disabled={disabled}
                onClick={() => onTagRemove(tag)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  color: 'inherit',
                  lineHeight: 1,
                  fontSize: '0.75rem',
                }}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <Input
        label="Etiquetas"
        hideLabel
        placeholder={placeholder}
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />
    </div>
  )
}
