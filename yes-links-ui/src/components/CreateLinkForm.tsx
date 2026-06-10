import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Input, Button } from '@yesbpo/ui'
import { TagInput } from './TagInput'
import { i18n } from '@/lib/i18n'

const t = i18n.links
const schema = z.object({
  target_url: z.string()
    .url({ message: `${t.validation.urlInvalid} Remediation: ${t.validation.urlRemediation}` })
    .min(1, t.validation.urlRequired),
  campaign: z.string().optional(),
  tags: z.array(z.string()),
})

type FormValues = z.infer<typeof schema>

interface CreateLinkFormProps {
  onSubmit: (data: FormValues) => Promise<void>
  isSubmitting: boolean
}

export const CreateLinkForm: React.FC<CreateLinkFormProps> = ({ onSubmit, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { tags: [] },
  })

  const tags = watch('tags')

  const onFormSubmit = async (data: FormValues) => {
    await onSubmit(data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 rounded-xl border border-muted bg-background p-6 shadow-sm">
      <Input
        {...register('target_url')}
        label={t.targetUrl}
        placeholder={t.urlPlaceholder}
        error={errors.target_url?.message?.split(' Remediation: ')[0]}
      />

      <Input
        {...register('campaign')}
        label={t.campaignOptional}
        placeholder={t.campaignPlaceholder}
      />

      <div className="space-y-2">
        <span className="block text-sm font-medium leading-none" style={{ color: 'var(--yes-color-field-label)' }}>
          {t.tagsOptional}
        </span>
        <TagInput
          tags={tags}
          onTagAdd={(tag) => setValue('tags', [...tags, tag])}
          onTagRemove={(tag) => setValue('tags', tags.filter((t) => t !== tag))}
          placeholder={t.tagsPlaceholder}
        />
      </div>

      <Button
        type="submit"
        tone="primary"
        isLoading={isSubmitting}
        disabled={isSubmitting}
        style={{ width: '100%' }}
      >
        {isSubmitting ? t.creatingButton : t.createButton}
      </Button>
    </form>
  )
}
