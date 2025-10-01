'use client'

import { Button } from '@/components/ui/button'
import { Shuffle, Sparkles } from 'lucide-react'

type MergeButtonProps = {
  disabled: boolean
  isAnimating: boolean
}

export default function MergeButton({
  disabled,
  isAnimating,
}: MergeButtonProps) {
  return (
    <div className='flex justify-center'>
      <Button
        type='submit'
        disabled={disabled}
        className='h-14 px-8 text-lg font-semibold bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
      >
        {isAnimating ? (
          <>
            <Sparkles className='w-5 h-5 mr-2 animate-spin' />
            Объединение...
          </>
        ) : (
          <>
            <Shuffle className='w-5 h-5 mr-2' />
            Объединить очереди
          </>
        )}
      </Button>
    </div>
  )
}
