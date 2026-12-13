import { motion, type HTMLMotionProps } from 'motion/react'

type Variant = 'primary' | 'ghost' | 'ok' | 'danger'
const styles: Record<Variant, string> = {
  primary: 'bg-violet-500 hover:bg-violet-400 text-white shadow-lg shadow-violet-500/20',
  ghost: 'bg-zinc-800/80 hover:bg-zinc-700 text-zinc-100 border border-zinc-700',
  ok: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20',
  danger: 'bg-rose-600 hover:bg-rose-500 text-white',
}

export function Button({ variant = 'primary', className = '', ...props }: HTMLMotionProps<'button'> & { variant?: Variant }) {
  return (
    <motion.button
      whileHover={{ scale: props.disabled ? 1 : 1.03 }}
      whileTap={{ scale: props.disabled ? 1 : 0.96 }}
      className={`rounded-xl px-4 py-2 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}
