export function ContactButton({ label = 'Contact Me', href = '#contact' }: { label?: string; href?: string }) {
  return (
    <a href={href} className="inline-block whitespace-nowrap rounded-full text-white font-medium uppercase tracking-widest px-6 min-[400px]:px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
      style={{ background: 'linear-gradient(120deg,#0b3a66 0%,#0891b2 50%,#2563EB 100%)',
        boxShadow: '0px 4px 4px rgba(0,212,255,0.25), 4px 4px 12px #2F6FED inset', outline: '2px solid white', outlineOffset: '-3px' }}>{label}</a>
  )
}
export function GhostButton({ label = 'View Details', href = '#' }: { label?: string; href?: string }) {
  return (
    <a href={href} className="inline-block rounded-full border-2 border-[#E6F1FF] text-[#E6F1FF] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#E6F1FF]/10 transition-colors">{label}</a>
  )
}
