import { useEffect, useRef, useState } from 'react';
import './CineTransition.css';

const ROUTE_LABELS = {
  '/': 'HOME',
  '/teams': 'TEAMS',
  '/domains': 'DOMAINS',
  '/achievements': 'ACHIEVEMENTS',
  '/alumni': 'ALUMNI',
};

function formatRouteLabel(path) {
  if (!path) return 'SYS';
  if (ROUTE_LABELS[path]) return ROUTE_LABELS[path];
  const cleaned = path.replace(/^\/+|\/+$/g, '').replace(/[-_]+/g, ' ');
  return cleaned ? cleaned.toUpperCase() : 'HOME';
}

function SideWheel({ cx, cy, r, angle, isRear = false }) {
  const lugCount = isRear ? 14 : 12;
  const lugs = Array.from({ length: lugCount }, (_, idx) => {
    const deg = (360 / lugCount) * idx;
    return (
      <rect
        key={idx}
        x={-2.3}
        y={-r - 2.6}
        width={4.6}
        height={3.6}
        rx={0.9}
        transform={`rotate(${deg})`}
        fill="#242933"
        stroke="#0b0d11"
        strokeWidth="0.8"
      />
    );
  });

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <ellipse cx="0" cy={r + 2} rx={r * 0.9} ry="2.8" fill="#050608" opacity="0.9" />

      <g transform={`rotate(${angle})`}>
        {lugs}

        <circle
          cx="0"
          cy="0"
          r={r}
          fill="#101318"
          stroke="#2f3542"
          strokeWidth="2.2"
        />

        <circle
          cx="0"
          cy="0"
          r={r * 0.72}
          fill="none"
          stroke="#1c212b"
          strokeWidth="1.4"
        />

        <circle
          cx="0"
          cy="0"
          r={r * 0.56}
          fill="#131720"
          stroke="#4b5563"
          strokeWidth="1.1"
          strokeDasharray="3.5 2"
        />
        <path
          d={`M ${r * 0.32} ${-r * 0.42} A ${r * 0.54} ${r * 0.54} 0 0 1 ${r * 0.52} ${-r * 0.12}`}
          stroke="#c8102e"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        <circle
          cx="0"
          cy="0"
          r={r * 0.46}
          fill="#171b24"
          stroke="#c8102e"
          strokeWidth="1.9"
        />

        {[0, 72, 144, 216, 288].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="0"
            x2="0"
            y2={-r * 0.39}
            transform={`rotate(${deg})`}
            stroke="#aeb7c7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}

        <circle cx="0" cy="0" r={r * 0.16} fill="#c8102e" />
        <circle cx="0" cy="0" r={r * 0.06} fill="#f8fafc" />
      </g>
    </g>
  );
}

function CoiloverShock({ topX, topY, botX, botY }) {
  const dx = botX - topX;
  const dy = botY - topY;
  const len = Math.hypot(dx, dy);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  return (
    <g transform={`translate(${topX}, ${topY}) rotate(${angleDeg})`}>
      <rect x="2" y="-4.8" width="8" height="2.8" rx="1.2" fill="#64748b" />
      <line x1="0" y1="0" x2={len} y2="0" stroke="#cbd5e1" strokeWidth="2.1" strokeLinecap="round" />
      {[0.24, 0.38, 0.52, 0.66].map((t, idx) => (
        <line
          key={idx}
          x1={len * t - 1.3}
          y1="-3.6"
          x2={len * t + 1.3}
          y2="3.6"
          stroke="#c8102e"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

function BajaSideBuggySVG({ progress }) {
  const rearAngle = progress * 15;
  const frontAngle = progress * 18.5;

  const chassisCompress = Math.sin((progress / 100) * Math.PI * 12) * 1.2;
  const rearWheelX = 76;
  const rearWheelY = 98;
  const frontWheelX = 252;
  const frontWheelY = 100;

  return (
    <svg
      className="cine-buggy-svg"
      viewBox="0 0 330 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g className="cine-wind-group">
        <line x1="8" y1="24" x2="62" y2="24" stroke="#cbd5e1" strokeWidth="1.3" strokeLinecap="round" opacity="0.28" />
        <line x1="20" y1="37" x2="76" y2="37" stroke="#c8102e" strokeWidth="1.5" strokeLinecap="round" opacity="0.42" />
        <line x1="12" y1="50" x2="64" y2="50" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" opacity="0.2" />
      </g>

      <g className="cine-smoke-group">
        <circle cx="46" cy="108" r="5.5" fill="#9c8570" fillOpacity="0.22" />
        <circle cx="32" cy="104" r="8.5" fill="#cbd5e1" fillOpacity="0.11" />
        <circle cx="16" cy="100" r="11.5" fill="#94a3b8" fillOpacity="0.07" />
        <circle cx="54" cy="111" r="2.6" fill="#c8102e" fillOpacity="0.34" />
        <circle cx="39" cy="112" r="2.1" fill="#9c8570" fillOpacity="0.34" />
      </g>

      <g transform={`translate(0, ${chassisCompress})`}>
        <path
          d="M86 58H116V75H83L86 58Z"
          fill="#171b24"
          stroke="#475569"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M97 58V49C97 47.2 98.5 45.8 100.4 45.8H109"
          stroke="#94a3b8"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <rect x="100" y="62" width="11" height="7" rx="1.2" fill="#232936" />

        <path
          d="M122 71L128 39C128.5 36.8 130.8 36 133 36.8L141 40L135 71H122Z"
          fill="#141821"
          stroke="#8b95a7"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="137" y1="45" x2="162" y2="56" stroke="#c8102e" strokeWidth="1.8" strokeLinecap="round" />

        <line x1="170" y1="65" x2="157" y2="49" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse
          cx="155"
          cy="47"
          rx="2.3"
          ry="7.4"
          transform="rotate(-28 155 47)"
          fill="#141821"
          stroke="#f1f5f9"
          strokeWidth="2"
        />

        <path
          d="M117 76L132 68H204L264 72L270 78H117V76Z"
          fill="#151821"
          stroke="#2d3444"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M134 73H204L261 75"
          stroke="#c8102e"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        <path
          d="M79 77L102 22C103.6 18.2 107.2 15.8 111.4 15.8H150C154 15.8 157.8 17.4 160.5 20.4L204 68L264 72L272 78H77L79 77Z"
          stroke="#c8102e"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <line x1="107" y1="16.5" x2="126" y2="76" stroke="#c8102e" strokeWidth="3" strokeLinecap="round" />
        <line x1="154" y1="16.5" x2="126" y2="76" stroke="#9e0c24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="118" y1="51" x2="186" y2="60" stroke="#c8102e" strokeWidth="2.5" strokeLinecap="round" />

        <path
          d="M262 66L276 72L269 82H257"
          stroke="#cbd5e1"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <CoiloverShock
        topX={98}
        topY={56 + chassisCompress}
        botX={rearWheelX + 3}
        botY={rearWheelY - 4}
      />
      <line
        x1="86"
        y1={76 + chassisCompress}
        x2={rearWheelX}
        y2={rearWheelY}
        stroke="#94a3b8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="109"
        y1={76 + chassisCompress}
        x2={rearWheelX + 5}
        y2={rearWheelY + 2}
        stroke="#64748b"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <CoiloverShock
        topX={224}
        topY={67 + chassisCompress}
        botX={frontWheelX - 2}
        botY={frontWheelY - 4}
      />
      <line
        x1="213"
        y1={72 + chassisCompress}
        x2={frontWheelX}
        y2={frontWheelY - 3}
        stroke="#94a3b8"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <line
        x1="216"
        y1={78 + chassisCompress}
        x2={frontWheelX}
        y2={frontWheelY + 2}
        stroke="#cbd5e1"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <SideWheel cx={rearWheelX} cy={rearWheelY} r={21} angle={rearAngle} isRear={true} />
      <SideWheel cx={frontWheelX} cy={frontWheelY} r={17.5} angle={frontAngle} isRear={false} />
    </svg>
  );
}

function OffroadTrackSVG() {
  return (
    <div className="cine-offroad-scene" aria-hidden="true">
      <svg
        className="cine-terrain-layer cine-terrain-ground"
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="topsoilGrad" x1="0" y1="10" x2="0" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#261f1d" />
            <stop offset="100%" stopColor="#161314" />
          </linearGradient>
          <linearGradient id="subsoilGrad" x1="0" y1="30" x2="0" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#121013" />
            <stop offset="100%" stopColor="#08090c" />
          </linearGradient>
        </defs>

        <path
          d="M0 14C36 10 68 17 108 13C148 9 182 16 226 14C270 12 310 8 356 14C402 19 442 10 490 13C538 16 582 9 630 14C672 18 698 11 720 14C756 10 788 17 828 13C868 9 902 16 946 14C990 12 1030 8 1076 14C1122 19 1162 10 1210 13C1258 16 1302 9 1350 14C1392 18 1418 11 1440 14V68H0V14Z"
          fill="url(#topsoilGrad)"
        />

        <path
          d="M0 14C36 10 68 17 108 13C148 9 182 16 226 14C270 12 310 8 356 14C402 19 442 10 490 13C538 16 582 9 630 14C672 18 698 11 720 14C756 10 788 17 828 13C868 9 902 16 946 14C990 12 1030 8 1076 14C1122 19 1162 10 1210 13C1258 16 1302 9 1350 14C1392 18 1418 11 1440 14"
          fill="none"
          stroke="#6b564c"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        <path
          d="M0 32C60 27 125 36 195 31C265 26 335 35 410 31C485 27 560 36 635 31C675 28 700 30 720 32C780 27 845 36 915 31C985 26 1055 35 1130 31C1205 27 1280 36 1355 31C1395 28 1420 30 1440 32V68H0V32Z"
          fill="url(#subsoilGrad)"
        />
        <path
          d="M0 32C60 27 125 36 195 31C265 26 335 35 410 31C485 27 560 36 635 31C675 28 700 30 720 32C780 27 845 36 915 31C985 26 1055 35 1130 31C1205 27 1280 36 1355 31C1395 28 1420 30 1440 32"
          fill="none"
          stroke="#2c2423"
          strokeWidth="1.4"
        />

        <path d="M22 21Q74 18 128 22" stroke="#473834" strokeWidth="2" strokeLinecap="round" />
        <path d="M188 23Q255 20 322 22" stroke="#7a242e" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M396 20Q462 24 532 20" stroke="#473834" strokeWidth="2" strokeLinecap="round" />
        <path d="M585 22Q640 19 695 22" stroke="#3b2f2c" strokeWidth="1.8" strokeLinecap="round" />

        <path d="M742 21Q794 18 848 22" stroke="#473834" strokeWidth="2" strokeLinecap="round" />
        <path d="M908 23Q975 20 1042 22" stroke="#7a242e" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M1116 20Q1182 24 1252 20" stroke="#473834" strokeWidth="2" strokeLinecap="round" />
        <path d="M1305 22Q1360 19 1415 22" stroke="#3b2f2c" strokeWidth="1.8" strokeLinecap="round" />

        <polygon points="48,42 62,36 76,43 68,50 52,49" fill="#2d313c" stroke="#181a20" strokeWidth="1" />
        <polygon points="142,46 154,40 165,47 152,52" fill="#3d3231" />
        <polygon points="248,39 266,34 278,41 267,48 251,47" fill="#272b36" stroke="#15171d" strokeWidth="1" />
        <polygon points="365,45 378,39 390,46 376,52" fill="#4f262b" />
        <polygon points="488,40 504,35 516,42 502,49 490,47" fill="#2d313c" />
        <polygon points="618,45 630,40 641,46 629,51" fill="#3a302f" />

        <polygon points="768,42 782,36 796,43 788,50 772,49" fill="#2d313c" stroke="#181a20" strokeWidth="1" />
        <polygon points="862,46 874,40 885,47 872,52" fill="#3d3231" />
        <polygon points="968,39 986,34 998,41 987,48 971,47" fill="#272b36" stroke="#15171d" strokeWidth="1" />
        <polygon points="1085,45 1098,39 1110,46 1096,52" fill="#4f262b" />
        <polygon points="1208,40 1224,35 1236,42 1222,49 1210,47" fill="#2d313c" />
        <polygon points="1338,45 1350,40 1361,46 1349,51" fill="#3a302f" />

        <circle cx="112" cy="26" r="1.8" fill="#6b564c" />
        <circle cx="198" cy="48" r="2.2" fill="#3d3534" />
        <circle cx="328" cy="27" r="1.6" fill="#7a242e" />
        <circle cx="432" cy="49" r="2" fill="#383d4a" />
        <circle cx="556" cy="26" r="1.8" fill="#6b564c" />
        <circle cx="674" cy="47" r="2.1" fill="#3d3534" />

        <circle cx="832" cy="26" r="1.8" fill="#6b564c" />
        <circle cx="918" cy="48" r="2.2" fill="#3d3534" />
        <circle cx="1048" cy="27" r="1.6" fill="#7a242e" />
        <circle cx="1152" cy="49" r="2" fill="#383d4a" />
        <circle cx="1276" cy="26" r="1.8" fill="#6b564c" />
        <circle cx="1394" cy="47" r="2.1" fill="#3d3534" />
      </svg>
    </div>
  );
}

export default function CineTransition({
  isActive = false,
  fromPath = '/',
  toPath = '/teams',
  duration = 3200,
  minDuration = 3000,
  loop = true,
  onComplete,
}) {
  const [progress, setProgress] = useState(0);
  const lastProgressRef = useRef(-1);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 650 : false
  );

  const sourceLabel = formatRouteLabel(fromPath);
  const destinationLabel = formatRouteLabel(toPath);
  const effectiveDuration = Math.max(duration, minDuration);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 650px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isActive) {
      lastProgressRef.current = -1;
      const resetId = requestAnimationFrame(() => setProgress(0));
      return () => cancelAnimationFrame(resetId);
    }

    let rafId;
    const startTime = performance.now();
    let hasCompletedOnce = false;

    const tick = (now) => {
      const elapsed = now - startTime;
      const cycleElapsed = elapsed % effectiveDuration;
      const raw = elapsed >= effectiveDuration && !loop ? 1 : cycleElapsed / effectiveDuration;

      const eased = 1 - Math.pow(1 - raw, 2);
      const nextProgress = Math.round(eased * 100);

      if (nextProgress !== lastProgressRef.current) {
        lastProgressRef.current = nextProgress;
        setProgress(nextProgress);
      }

      if (!hasCompletedOnce && elapsed >= effectiveDuration) {
        hasCompletedOnce = true;
        if (typeof onCompleteRef.current === 'function') {
          onCompleteRef.current();
        }
      }

      if (!loop && elapsed >= effectiveDuration) {
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, effectiveDuration, loop]);

  if (!isActive) return null;

  const horizontalTravel = isMobile ? (progress - 50) * 0.45 : (progress - 50) * 1.25;

  return (
    <div className="cine-transition" role="status" aria-live="polite">
      <div className="cine-curtain">
        <div className="cine-stage">
          <div className="cine-road-signs">
            <div className="cine-signboard cine-sign-origin">
              <span className="cine-sign-tag">From:</span>
              <strong className="cine-sign-title">{sourceLabel}</strong>
              <span className="cine-sign-post" aria-hidden="true" />
            </div>

            <div className="cine-sign-connector" aria-hidden="true">
              <span className="cine-connector-line" />
              <span className="cine-connector-chevrons">»»»</span>
              <span className="cine-connector-line" />
            </div>

            <div className="cine-signboard cine-sign-dest">
              <span className="cine-sign-tag">To:</span>
              <strong className="cine-sign-title">{destinationLabel}</strong>
              <span className="cine-sign-post" aria-hidden="true" />
            </div>
          </div>

          <div className="cine-track-stage">
            <OffroadTrackSVG />

            <div
              className="cine-buggy-runner"
              style={{
                transform: `translate3d(${horizontalTravel}%, 0, 0)`,
              }}
            >
              <BajaSideBuggySVG progress={progress} />
            </div>
          </div>

          <div className="cine-bottom-telemetry">
            <div className="cine-telemetry-meta">
              <span className="cine-status-label">
                {loop ? '' : 'ROUTE LOCK'} // {sourceLabel} → {destinationLabel}
              </span>
              <span className="cine-percent-readout" data-numeric>
                {progress}
                <small>%</small>
              </span>
            </div>

            <div className="cine-meter-track">
              <div
                className="cine-meter-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}