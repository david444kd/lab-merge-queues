'use client'

type MergeResultProps = {
  merged: number[]
}

export default function MergeResult({ merged }: MergeResultProps) {
  if (!merged.length) return null

  return (
    <div className='space-y-4 animate-fade-in'>
      <div className='text-center'>
        <h3 className='text-2xl font-bold text-foreground mb-2'>
          Результат объединения
        </h3>
        <p className='text-muted-foreground'>Элементы чередуются</p>
      </div>
      <div className='flex flex-wrap gap-3 justify-center p-6 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-2xl border-2 border-dashed border-primary/30'>
        {merged.map((num, idx) => {
          const isFromQueue1 = idx % 2 === 0
          return (
            <div
              key={`merged-${idx}`}
              className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg shadow-xl animate-bounce-in ${
                isFromQueue1
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground'
              }`}
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              {num}
            </div>
          )
        })}
      </div>
    </div>
  )
}
