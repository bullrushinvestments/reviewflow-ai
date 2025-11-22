import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ReviewFlow AI',
  description: 'AI-powered review response automation that generates personalized, brand-aligned responses to customer reviews across all platforms while learning from your business tone and values. Transforms review management from a time-consuming chore into a strategic customer retention and reputation building system.',
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">ReviewFlow AI</h1>
      <p className="mt-4 text-lg">AI-powered review response automation that generates personalized, brand-aligned responses to customer reviews across all platforms while learning from your business tone and values. Transforms review management from a time-consuming chore into a strategic customer retention and reputation building system.</p>
    </main>
  )
}
