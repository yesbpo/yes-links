'use client'

import React, { useState } from 'react'
import { Modal, Input, Button } from '@yesbpo/ui'
import { TagInput } from './TagInput/TagInput'

export interface CreateLinkPayload {
  target_url: string
  short_code?: string
  campaign?: string
  tags?: string[]
}

export interface CreateLinkOverlayProps {
  isOpen: boolean
  onClose: () => void
  onSubmit?: (payload: CreateLinkPayload) => Promise<void> | void
}

/**
 * CreateLinkOverlay — modal para crear un enlace corto con analíticas integradas.
 * Usa Modal, Input y Button de @yes/ui, y TagInput local para gestión de etiquetas.
 */
export const CreateLinkOverlay: React.FC<CreateLinkOverlayProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [targetUrl, setTargetUrl] = useState('')
  const [shortCode, setShortCode] = useState('')
  const [campaign, setCampaign] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleTagAdd(tag: string) {
    setTags((prev) => (prev.includes(tag) ? prev : [...prev, tag]))
  }

  function handleTagRemove(tag: string) {
    setTags((prev) => prev.filter((t) => t !== tag))
  }

  async function handleSubmit(event: React.BaseSyntheticEvent) {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await (onSubmit
        ? onSubmit({
            target_url: targetUrl,
            short_code: shortCode || undefined,
            campaign: campaign || undefined,
            tags,
          })
        : new Promise<void>((resolve) => setTimeout(resolve, 500)))
      onClose()
    } finally {
      setIsSubmitting(false)
    }
  }

  const footer = (
    <Button
      type="button"
      tone="secondary"
      disabled={isSubmitting}
      onClick={onClose}
    >
      Cancelar
    </Button>
  )

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title="Crear Enlace Nuevo"
      size="md"
      footer={footer}
    >
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: 'var(--yes-space-4)' }}
      >
        <Input
          label="URL de Destino"
          name="target_url"
          type="url"
          placeholder="https://ejemplo.com/pagina-destino"
          value={targetUrl}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTargetUrl(e.target.value)}
          disabled={isSubmitting}
          required
          hint="Ingresa la URL completa a la que apuntará el enlace corto"
        />

        <Input
          label="Código Corto"
          name="short_code"
          placeholder="mi-enlace (opcional — se genera automáticamente)"
          value={shortCode}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setShortCode(e.target.value)}
          disabled={isSubmitting}
          hint="Opcional — se generará automáticamente si se deja vacío"
        />

        <Input
          label="Campaña"
          name="campaign"
          placeholder="Ej: Q1 2024 Marketing / Lanzamiento Producto"
          value={campaign}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCampaign(e.target.value)}
          disabled={isSubmitting}
        />

        {/* TagInput gestiona etiquetas como array de strings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span
            style={{
              fontSize: 'var(--yes-text-xs)',
              fontWeight: 'var(--yes-weight-semibold)',
              lineHeight: 1.4,
            }}
          >
            Etiquetas
          </span>
          <TagInput
            tags={tags}
            onTagAdd={handleTagAdd}
            onTagRemove={handleTagRemove}
            placeholder="Añadir etiqueta..."
            disabled={isSubmitting}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--yes-space-2)', paddingTop: 'var(--yes-space-4)' }}>
          <Button type="submit" tone="primary" disabled={isSubmitting} isLoading={isSubmitting}>
            {isSubmitting ? 'Creando...' : 'Crear Enlace'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
