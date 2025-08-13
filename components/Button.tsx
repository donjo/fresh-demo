import type { JSX } from "preact";

export interface ButtonProps extends JSX.HTMLAttributes<HTMLButtonElement> {}

export function Button(props: ButtonProps) {
  const baseClass = "inline-flex items-center justify-center px-4 py-2 rounded-lg border border-slate-300/60 bg-white/70 text-slate-700 shadow-sm transition-colors hover:bg-white/90 hover:border-slate-400 active:scale-[.98] [&:disabled]:opacity-50 [&:disabled]:cursor-not-allowed";
  return (
    <button
      type="button"
      {...props}
      class={`${baseClass} ${props.class ?? ""}`}
    />
  );
}
