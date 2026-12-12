import { Bar } from './Bar'
import { Footer } from './Footer'

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Bar />
      {children}
      <Footer />
    </>
  )
}
