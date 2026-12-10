
export default function Footer() {
  return (
  <footer
  className="
    fixed
    bottom-0
    left-0
    z-50
    w-full
    grid
    grid-cols-[1fr_auto]
    items-center
    gap-1
    h-[32px]
    border-t
    border-slate-800
    px-4
    py-1
    bg-slate-950
  "
>
  <span
    className="
      text-[10px]
      font-bold
      tracking-wider
      text-slate-400
      whitespace-nowrap
    "
  >
    © OT FORM / ROSTER AUTO COUNT
  </span>

  <a
    href="https://wa.me"
    target="_blank"
    rel="noopener noreferrer"
    className="
      text-[10px]
      font-bold
      tracking-wider
      text-emerald-400
      hover:text-emerald-300
      decoration-emerald-500/50
      underline-offset-2
      transition-colors
      whitespace-nowrap
    "
  >
    By - Nazmi Mik 📞😎
  </a>
</footer>

  );
}
