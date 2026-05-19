import type { ReactNode } from 'react'

export type AuthLayoutProps = {
  banner: ReactNode
  content: ReactNode
}

export function AuthLayout({ banner, content }: AuthLayoutProps) {
  return (
    <div className="min-h-svh w-full bg-bg p-4 sm:p-6">
      <div className="mx-auto flex max-w-4xl min-h-auth-shell flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-lg sm:min-h-auth-shell-sm md:max-w-5xl md:flex-row">
        {banner}
        <main className="flex w-full flex-1 flex-col justify-center p-6 sm:p-8 md:w-1/2 md:shrink-0">
          {content}
        </main>
      </div>
    </div>
  )
}
