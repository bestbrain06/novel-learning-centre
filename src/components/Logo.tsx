type LogoProps = { light?: boolean };

function Page() {
  return (
    <>
      <path d="M29 10C22 4 12 3 3 6v31c9-2 19-1 26 5z" />
      <path d="M8 13v21M13 11v24M18 12v26M23 15v28" strokeWidth={2.2} />
    </>
  );
}

export default function Logo({ light = false }: LogoProps) {
  return (
    <a
      href="#top"
      className={`flex items-center gap-2.5 ${light ? "text-white" : "text-navy"}`}
    >
      <svg
        width="58"
        height="46"
        viewBox="0 0 58 46"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g>
          <Page />
        </g>
        <g transform="translate(58 0) scale(-1 1)">
          <Page />
        </g>
      </svg>
      <span className="flex flex-col leading-none">
        <b className="font-logo text-2xl font-extrabold tracking-[0.05em]">
          NOVEL
        </b>
        <span className="mt-1 text-[10.5px] font-bold">
          Community Learning Centre
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold ${light ? "text-gold" : "text-teal"}`}
        >
          Learn • Grow • Flourish
        </span>
      </span>
    </a>
  );
}
