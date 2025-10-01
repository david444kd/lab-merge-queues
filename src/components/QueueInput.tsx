'use client'

import { Input } from '@/components/ui/input'

type QueueInputProps = {
  label: string
  color: 'primary' | 'secondary'
  items: number[]
  register: any
  validation: any
}

export default function QueueInput({
  label,
  color,
  items,
  register,
  validation,
}: QueueInputProps) {
  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-2'>
        <div className={`w-3 h-3 rounded-full bg-${color} animate-pulse`} />
        <label className='text-sm font-semibold text-foreground'>{label}</label>
      </div>
      <Input
        {...register(validation.name, { validate: validation.fn })}
        className={`text-lg h-14 border-2 focus:border-${color} transition-all duration-300`}
      />
      <div className='flex flex-wrap gap-2 min-h-[60px] p-4 bg-card rounded-xl border-2 border-border'>
        {items.map((num, idx) => (
          <div
            key={`${validation.name}-${idx}`}
            className={`w-12 h-12 rounded-lg bg-${color} text-${color}-foreground flex items-center justify-center font-bold text-lg shadow-lg animate-scale-in`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  )
}
