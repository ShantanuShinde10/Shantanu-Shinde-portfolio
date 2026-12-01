export function ContactButton({ label = 'Contact Me', href = '#contact' }: { label?: string; href?: string }) {
  return (
    <a href={href} className="inline-block whitespace-nowrap rounded-full text-white font-medium uppercase tracking-widest px-6 min-[400px]:px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
      style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}>{label}</a>
  )
}
export function GhostButton({ label = 'View Details', href = '#' }: { label?: string; href?: string }) {
  return (
    <a href={href} className="inline-block rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors">{label}</a>
  )
}
