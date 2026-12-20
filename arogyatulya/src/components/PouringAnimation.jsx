import { useReducedMotion } from 'framer-motion'

export default function PouringAnimation() {
  const reduce = useReducedMotion()
  return <div className={`pour-scene ${reduce ? 'reduce-motion' : ''}`} aria-label="Illustration of chai pouring into a handmade clay cup">
    <div className="pour-glow"/>
    <div className="floating-leaf leaf-one">✦</div><div className="floating-leaf leaf-two">✧</div>
    <svg className="pour-art" viewBox="0 0 640 520" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="cupBody" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#d9c9a9"/><stop offset=".45" stopColor="#a98e68"/><stop offset="1" stopColor="#6e573d"/></linearGradient>
        <linearGradient id="tea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#bd7a3c"/><stop offset="1" stopColor="#713c20"/></linearGradient>
        <linearGradient id="stream" x1="0" x2="1"><stop offset="0" stopColor="#a85d2d"/><stop offset=".5" stopColor="#e1ad6e"/><stop offset="1" stopColor="#8e4d28"/></linearGradient>
        <clipPath id="insideCup"><path d="M190 292 Q320 315 450 292 L425 440 Q320 484 215 440Z"/></clipPath>
      </defs>
      <ellipse cx="322" cy="465" rx="208" ry="24" fill="#604b32" opacity=".15"/>
      <path d="M94 115 Q145 64 216 100 L250 128 Q211 169 154 167 Q112 161 94 115Z" fill="#8b6b47" opacity=".85"/>
      <path d="M114 116 Q159 84 205 111" fill="none" stroke="#d8c49f" strokeWidth="7" strokeLinecap="round"/>
      <path className="chai-stream" d="M196 145 C208 193 250 219 272 282" fill="none" stroke="url(#stream)" strokeWidth="13" strokeLinecap="round"/>
      <path d="M196 145 C208 193 250 219 272 282" fill="none" stroke="#f0c58e" strokeWidth="3" strokeLinecap="round" opacity=".55"/>
      <path d="M190 286 Q320 307 450 286 L425 439 Q320 479 215 439Z" fill="url(#cupBody)" stroke="#6c563c" strokeWidth="4"/>
      <g clipPath="url(#insideCup)">
        <rect x="180" y="330" width="280" height="150" fill="url(#tea)" className="tea-fill"/>
        <ellipse cx="320" cy="330" rx="137" ry="22" fill="#d99a5d" className="tea-surface"/>
        <path className="ripple ripple-a" d="M240 329 Q320 345 400 329" fill="none" stroke="#f1c18a" strokeWidth="3" opacity=".8"/>
        <path className="ripple ripple-b" d="M270 335 Q320 345 370 335" fill="none" stroke="#f1c18a" strokeWidth="2" opacity=".65"/>
      </g>
      <ellipse cx="320" cy="291" rx="132" ry="26" fill="#d6c3a2" stroke="#6c563c" strokeWidth="5"/>
      <ellipse cx="320" cy="293" rx="115" ry="16" fill="#5b3422"/>
      <ellipse cx="320" cy="294" rx="108" ry="11" fill="#b87842" className="tea-top"/>
      <path d="M447 321 Q535 292 531 359 Q526 420 427 410" fill="none" stroke="#927654" strokeWidth="25"/>
      <path d="M451 326 Q511 309 512 358 Q508 394 433 393" fill="none" stroke="#d4c09e" strokeWidth="12"/>
      <path d="M215 370 Q320 391 425 370" fill="none" stroke="#e8d7b8" strokeWidth="3" opacity=".35"/>
      <path d="M283 402 Q320 414 357 402" fill="none" stroke="#6b5138" strokeWidth="2" opacity=".3"/>
      <g className="steam steam-a"><path d="M274 266 C240 226 298 207 269 166 C249 137 283 118 279 91" /></g>
      <g className="steam steam-b"><path d="M331 265 C365 224 313 199 346 162 C368 136 340 114 354 83" /></g>
      <g className="steam steam-c"><path d="M376 267 C408 239 377 216 401 188 C419 168 401 148 415 128" /></g>
    </svg>
    <div className="pour-caption"><span className="caption-rule"/>A LITTLE PAUSE. A LOT OF SOUL.</div>
  </div>
}
