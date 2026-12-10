
export default function Footer() {
  return (

    
<footer
  className="
    fixed
    bottom-0
    left-0
    z-50
    w-full
    h-[32px]
    grid
    grid-cols-[1fr_auto]
    items-center
    gap-2
    overflow-hidden
    border-t
    border-slate-800
    px-3
    bg-slate-950
  "
>
  {/* COPYRIGHT */}
  <span
    className="
      min-w-0
      truncate
      text-[10px]
      font-bold
      tracking-wider
      text-slate-400
      whitespace-nowrap
    "
  >
    © OT FORM / ROSTER AUTO COUNT
  </span>

  {/* WHATSAPP CONTACT */}
  <a
    href="https://wa.me/60149236577"
    target="_blank"
    rel="noopener noreferrer"
    className="
      text-[10px]
      font-bold
      tracking-wider
      text-emerald-400
      hover:text-emerald-300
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
