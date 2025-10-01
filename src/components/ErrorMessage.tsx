'use client'

type ErrorMessageProps = {
  message?: string
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null
  return (
    <div className='text-center'>
      <p className='text-destructive text-sm font-medium bg-destructive/10 py-3 px-6 rounded-lg inline-block animate-shake'>
        {message}
      </p>
    </div>
  )
}
