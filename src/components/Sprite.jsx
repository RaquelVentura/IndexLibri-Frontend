// Dibujos compartidos: se usan con <use href="#logo" />
export default function Sprite() {
  return (
    <svg width="0" height="0" className="sprite" aria-hidden="true">
      <defs>
        <symbol id="ave" viewBox="0 0 120 200" overflow="visible">
        <path d="M41 100l15 8-13 36-13-5z" fill="#1f7fb5"/>
        <path d="M35 138c-4 14-8 24-13 36M41 141c-2 14-4 26-8 40" stroke="#1f7fb5" strokeWidth="2.600" fill="none"/>
        <path d="M24 170c6 3 6 12 0 22-7-3-10-14 0-22z" fill="#1f7fb5"/>
        <path d="M35 178c6 4 5 12-2 21-6-4-8-14 2-21z" fill="#45cbbd"/>
        <path d="M48 28C54 10 74 8 85 21c7 9 6 20 3 29 7 19 2 43-15 56-9 7-22 6-28-2C34 88 36 64 44 48c-2-7 0-14 4-20z" fill="#d1722f"/>
        <path d="M47 29C54 10 74 8 85 21c4 5 5 11 5 17-12 3-24 6-33 16-4 5-8 4-12-3-2-8-1-15 2-22z" fill="#1c8a80"/>
        <path d="M46 44C33 62 31 88 42 106l12 12c12-17 16-41 8-62-4-10-11-15-16-12z" fill="#1c8a80"/>
        <path d="M37 84c0 13 6 25 17 34 9-12 13-26 12-42-9 10-19 13-29 8z" fill="#1f7fb5"/>
        <path d="M45 92c1 8 4 14 9 20M55 88c1 6 1 11 0 17" stroke="#9fe8df" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M88 24C76 12 58 15 46 33c13-9 28-10 43-3z" fill="#6ff0e0"/>
        <path d="M89 29C76 24 62 27 49 39c14 5 28 4 41 0z" fill="#0a2a33"/>
        <circle cx="74" cy="33" r="3.600" fill="#fff"/>
        <circle cx="74.800" cy="33" r="1.900" fill="#0a2a33"/>
        <path d="M81 48c6 7 6 15 1 22-6-6-7-14-1-22z" fill="#0a2a33"/>
        <path d="M88 28c11-1 21 4 28 14-10 0-20 0-28-2z" fill="var(--pico,#0a2a33)"/>
        <path d="M63 106l3 9M74 102l3 10" stroke="var(--pico,#0a2a33)" strokeWidth="3.500" strokeLinecap="round"/>
        </symbol>
        <symbol id="hojas" viewBox="0 0 40 30" overflow="visible">
        <path d="M0 28C2 12 12 2 28 0c0 16-10 27-28 28z" fill="#4f9a4a"/>
        <path d="M4 28c10-3 22-1 32 8-12 6-24 3-32-8z" fill="#8bbf4d"/>
        </symbol>
        <symbol id="logo" viewBox="0 0 200 200">
        <path d="M8 127c38-13 66-9 98-11 34-1 58-2 86-12" stroke="#a8683a" strokeWidth="10" fill="none" strokeLinecap="round"/>
        <path d="M150 112c12 6 20 14 26 26" stroke="#a8683a" strokeWidth="6" fill="none" strokeLinecap="round"/>
        <use href="#hojas" x="172" y="124" width="26" height="20"/>
        <path d="M118 48h20v64h-20z" fill="#d1722f"/>
        <path d="M118 57h20v7h-20z" fill="#fff"/>
        <path d="M140 34h18v77h-18z" fill="#c8d56a"/>
        <path d="M140 94h18v7h-18z" fill="#0b3540"/>
        <path d="M161 52l16-4 14 56-16 4z" fill="#45cbbd"/>
        <path d="M163.500 62l16-4 1.700 7-16 4z" fill="#fff"/>
        <use href="#ave" x="4" y="4" width="114" height="190"/>
        </symbol>
        <symbol id="pluma" viewBox="0 0 60 100">
        <path d="M18 0v66M42 0v46" stroke="currentColor" strokeWidth="3"/>
        <ellipse cx="18" cy="78" rx="10" ry="17" fill="currentColor"/>
        <ellipse cx="42" cy="58" rx="10" ry="17" fill="currentColor"/>
        </symbol>
      </defs>
    </svg>
  );
}
