'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { validateQueue } from '@/lib/validators'
import { Shuffle } from 'lucide-react'
import QueueInput from './QueueInput'
import MergeButton from './MergeButton'
import ErrorMessage from './ErrorMessage'
import MergeResult from './MergeResult'

type FormValues = {
  queue1: string
  queue2: string
}

export default function QueueMerge() {
  const [merged, setMerged] = useState<number[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
    trigger,
  } = useForm<FormValues>({
    defaultValues: { queue1: '1,3,5', queue2: '2,4,6' },
    mode: 'onChange',
  })

  const parseQueue = (input: string): number[] =>
    input?.trim()
      ? input
          .split(',')
          .map(Number)
          .filter(n => !isNaN(n))
      : []

  const q1 = watch('queue1')
  const q2 = watch('queue2')

  useEffect(() => {
    if (touchedFields.queue1) trigger('queue1')
    if (touchedFields.queue2) trigger('queue2')
  }, [q1, q2, trigger, touchedFields])

  const onSubmit = (data: FormValues) => {
    const q1Arr = parseQueue(data.queue1)
    const q2Arr = parseQueue(data.queue2)

    setIsAnimating(true)
    setShowResult(false)

    setTimeout(() => {
      const result: number[] = []
      for (let i = 0; i < q1Arr.length; i++) {
        result.push(q1Arr[i], q2Arr[i])
      }
      setMerged(result)
      setIsAnimating(false)
      setShowResult(true)
    }, 1200)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center p-6'>
      <div className='w-full max-w-4xl space-y-8'>
        <div className='text-center space-y-3 animate-fade-in'>
          <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4'>
            <Shuffle className='w-8 h-8 text-primary' />
          </div>
          <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent'>
            Визуализатор объединения очередей
          </h1>
          <p className='text-muted-foreground text-lg'>
            Наблюдайте, как две очереди чередуясь объединяются в одну
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
          <div className='grid md:grid-cols-2 gap-6'>
            <QueueInput
              label='Очередь 1'
              color='primary'
              items={parseQueue(q1)}
              register={register}
              validation={{
                name: 'queue1',
                fn: (value: string) =>
                  validateQueue(value, parseQueue(q2).length),
              }}
            />
            <QueueInput
              label='Очередь 2'
              color='secondary'
              items={parseQueue(q2)}
              register={register}
              validation={{
                name: 'queue2',
                fn: (value: string) =>
                  validateQueue(value, parseQueue(q1).length),
              }}
            />
          </div>
          <MergeButton
            disabled={isAnimating || !!errors.queue1 || !!errors.queue2}
            isAnimating={isAnimating}
          />
          <ErrorMessage
            message={errors.queue1?.message || errors.queue2?.message}
          />
        </form>
        {showResult && <MergeResult merged={merged} />}
      </div>
    </div>
  )
}
