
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
      <span className="
        text-[10px]
        font-bold
        tracking-wider
        text-slate-400
        whitespace-nowrap
      ">
        © OT FORM / ROSTER AUTO COUNT
      </span>

      <span className="
        text-[10px]
        font-bold
        tracking-wider
        text-slate-400
        whitespace-nowrap
      ">
        BY - KJL Z3 SIBLING
      </span>
    </footer>
  );
}
