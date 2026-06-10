'use client';

import React from 'react';
import { RefreshCw } from 'lucide-react';
import { Toast } from '@yesbpo/ui';
import { logger } from '@/lib/logger';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface RemediationToastProps {
  type: ToastType;
  title: string;
  message: string;
  remediation?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  onDismiss?: () => void;
  progress?: number;
  progressLabel?: string;
}

/**
 * Notificación de sistema con soporte para mensajes de remediación,
 * acciones y progreso. Utiliza @yes/ui Toast como componente base.
 */
export function RemediationToast({
  type,
  title,
  message,
  remediation,
  action,
  onDismiss,
  progress,
  progressLabel = 'Procesando...',
}: RemediationToastProps) {
  // Observabilidad: registrar evento de toast
  React.useEffect(() => {
    logger.info({
      event: 'toast_rendered',
      toast_type: type,
      toast_title: title,
    }, `Toast rendered: ${title}`);
  }, [type, title]);

  // Construir descripción extendida para el Toast base.
  // El contenido adicional (remediación, progreso) se renderiza fuera del Toast.
  const handleDismiss = (_id: string) => {
    if (onDismiss) onDismiss();
  };

  const handleActionClick = () => {
    logger.info(
      { event: 'toast_action_clicked', action_label: action?.label },
      `Toast action clicked: ${action?.label}`,
    );
    action?.onClick();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--yes-space-2)' }}>
      {/* Barra de progreso superior */}
      {progress !== undefined && (
        <div
          style={{
            height: 4,
            background: 'var(--yes-color-border)',
            borderRadius: 'var(--yes-radius-full)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: 'var(--yes-color-primary)',
              transition: 'width 300ms ease',
            }}
          />
        </div>
      )}

      {/* Toast base de @yes/ui */}
      <Toast
        id="remediation-toast"
        variant={type}
        title={title}
        description={message}
        duration={4000}
        onDismiss={handleDismiss}
      />

      {/* Sección de remediación */}
      {remediation && (
        <div
          style={{
            padding: 'var(--yes-space-3)',
            borderRadius: 'var(--yes-radius-card)',
            background: 'var(--yes-color-bg)',
            border: '1px solid var(--yes-color-border)',
            fontSize: 'var(--yes-text-xs)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--yes-space-2)',
              marginBottom: 'var(--yes-space-2)',
            }}
          >
            <RefreshCw size={12} aria-hidden="true" style={{ color: 'var(--yes-color-primary)' }} />
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--yes-color-text)',
              }}
            >
              REMEDIATION
            </span>
          </div>
          <p style={{ margin: 0, color: 'var(--yes-color-text-muted)' }}>{remediation}</p>
        </div>
      )}

      {/* Botón de acción */}
      {action && (
        <button
          type="button"
          onClick={handleActionClick}
          style={{
            width: '100%',
            padding: 'var(--yes-space-2) var(--yes-space-4)',
            borderRadius: 'var(--yes-radius-btn)',
            border: '1px solid var(--yes-color-primary)',
            background: 'var(--yes-color-primary)',
            color: 'var(--yes-color-surface)',
            fontSize: 'var(--yes-text-xs)',
            fontWeight: 'var(--yes-weight-medium)' as React.CSSProperties['fontWeight'],
            cursor: 'pointer',
          }}
        >
          {action.label}
        </button>
      )}

      {/* Información de progreso */}
      {progress !== undefined && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 10,
            color: 'var(--yes-color-text-muted)',
            paddingTop: 'var(--yes-space-1)',
            borderTop: '1px solid var(--yes-color-border)',
          }}
        >
          <span>{progressLabel}</span>
          <span
            style={{
              fontFamily: 'var(--yes-font-mono)',
              fontWeight: 600,
              color: 'var(--yes-color-primary)',
            }}
          >
            {progress}%
          </span>
        </div>
      )}
    </div>
  );
}
