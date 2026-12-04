import type { ReactNode } from 'react'
export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[28px] sm:rounded-[36px] border border-white/10 bg-white/[0.03] backdrop-blur-sm ${className}`}>{children}</div>
)
export const Chip = ({ children, on, onClick, className = '' }: { children: ReactNode; on?: boolean; onClick?: () => void; className?: string }) => {
  const base = `rounded-full border px-4 py-2 text-xs sm:text-sm uppercase tracking-wider font-medium transition-colors ${className}`
  const style = on ? 'border-[#B600A8] bg-[#B600A8]/20 text-white' : 'border-white/20 text-[#D7E2EA] hover:bg-white/10'
  return onClick
    ? <button type="button" aria-pressed={on} onClick={onClick} className={`${base} ${style} focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B600A8]`}>{children}</button>
    : <span className={`${base} ${style}`}>{children}</span>
}
export const Label = ({ children }: { children: ReactNode }) => <p className="uppercase tracking-widest text-[10px] sm:text-xs text-[#D7E2EA]/50">{children}</p>
