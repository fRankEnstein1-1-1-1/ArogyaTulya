import { motion, useReducedMotion } from 'framer-motion'
export default function Reveal({ children, className = '', delay = 0, ...props }) {
  const reduce = useReducedMotion()
  return <motion.div
    className={className}
    initial={reduce ? false : { opacity: 0, y: 28 }}
    whileInView={reduce ? {} : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.16 }}
    transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    {...props}
  >{children}</motion.div>
}
