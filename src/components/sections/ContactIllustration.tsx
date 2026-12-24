/* Декоративна ілюстрація (до `lg` маленька): конверт із листом, до надсилання з літачком, після — з галочкою. */
export function ContactIllustration({ sent }: { sent: boolean }) {
  return (
    <div className="flex justify-center lg:justify-start">
      <svg
        viewBox="32 0 288 220"
        className="h-auto w-24 text-accent lg:w-48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle data-art="halo" cx="132" cy="122" r="90" className="fill-canvas" stroke="none" />
        {/* Лист, що визирає з конверта */}
        <g data-art="letter">
          <rect x="74" y="66" width="116" height="100" rx="8" className="fill-surface" />
          <path d="M92 88h56M92 102h80M92 116h66" />
        </g>
        {/* Конверт */}
        <g data-art="envelope">
          <path
            d="M52 112l80 52 80-52v76a8 8 0 0 1-8 8H60a8 8 0 0 1-8-8z"
            className="fill-surface"
          />
          <path d="m56 192 56-42M208 192l-56-42" />
        </g>
        {sent ? (
          <>
            <circle cx="236" cy="62" r="34" className="fill-accent" />
            <path d="m220 62 11 11 22-23" className="stroke-surface" strokeWidth="5" />
          </>
        ) : (
          <>
            {/* Слід і паперовий літачок */}
            <path data-art="trail" d="M200 88c34 8 52-10 38-24s-30 12-4 18c18 4 32-10 38-28" strokeDasharray="4 8" />
            <g data-art="plane">
              <path d="m250 40 58-26-22 58-12-22z" className="fill-accent" />
              <path d="m274 50 34-36" className="stroke-surface" />
            </g>
          </>
        )}
        {/* Дрібні акценти */}
        <path data-art="spark" d="M40 62v16M32 70h16" />
        <path data-art="spark" d="M268 142v12M262 148h12" />
        <circle data-art="spark" cx="78" cy="30" r="4" />
        <circle data-art="spark" cx="244" cy="184" r="3" className="fill-accent" />
      </svg>
    </div>
  );
}
