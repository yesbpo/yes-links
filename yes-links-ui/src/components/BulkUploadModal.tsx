'use client';

import React from 'react';
import { Modal } from '@yesbpo/ui';
import { BulkUpload } from './BulkUpload';

interface BulkUploadModalProps {
  /** Controla la visibilidad del modal */
  open: boolean;
  /** Callback al cerrar el modal */
  onClose: () => void;
  /** Callback que recibe el archivo CSV seleccionado */
  onProcess: (file: File) => Promise<void>;
  /** Indica si se está procesando un archivo */
  isProcessing: boolean;
  /** Porcentaje de progreso (0-100) */
  progress?: number;
}

/**
 * Modal de carga masiva de enlaces via CSV.
 * Envuelve el componente BulkUpload en el Modal estándar de @yes/ui.
 */
export function BulkUploadModal({
  open,
  onClose,
  onProcess,
  isProcessing,
  progress,
}: BulkUploadModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Carga masiva de enlaces"
      size="md"
    >
      <BulkUpload
        onProcess={onProcess}
        isProcessing={isProcessing}
        progress={progress}
        onComplete={onClose}
      />
    </Modal>
  );
}
