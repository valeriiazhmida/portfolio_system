/* Декоративна ілюстрація «клубок → пряма»: лінія вирівнюється, наприкінці акцентна крапка. */
export function AboutIllustration() {
  return (
    <svg
      viewBox="28 54 250 96"
      className="h-auto w-full text-text-muted"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path data-art="line" d="M32 102C36 78 58 64 78 70S102 100 92 116 62 140 52 126 44 94 62 84 100 72 118 86 130 120 112 132 76 148 70 130 74 96 96 88 128 82 142 92 154 102 172 102H248" />
      <circle data-art="dot" cx="258" cy="102" r="10" className="fill-accent" stroke="none" />
      <circle data-art="ring" cx="258" cy="102" r="18" className="stroke-accent" strokeOpacity="0.35" />
    </svg>
  );
}
