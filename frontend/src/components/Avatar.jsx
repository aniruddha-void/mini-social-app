import { useId } from 'react';

export const AVATAR_IDS = [
  'avatar-1',
  'avatar-2',
  'avatar-3',
  'avatar-4',
  'avatar-5',
  'avatar-6',
  'avatar-7',
  'avatar-8',
];

function Avatar({ id, size = 40, className = '' }) {
  const uid = useId();
  const safeId = AVATAR_IDS.includes(id) ? id : 'avatar-1';
  const clipId = `clip-${safeId}-${uid}`;
  const glowId = `glow-${safeId}-${uid}`;

  const renderArtwork = () => {
    switch (safeId) {
      case 'avatar-2':
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#F0E4CF" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#2B3F5E" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#1F3049"
                  opacity=".4"
                />
              </g>
              <g transform="translate(0 -3)">
                <path d="M43.5 56 H56.5 V73 Q56.5 80.5 50 80.5 Q43.5 80.5 43.5 73 Z" fill="#CD9262" />
                <path d="M43.5 58 H56.5 V63 Q50 71.5 43.5 63 Z" fill="#B67A4D" />
                <path
                  d="M42.6 72.2 Q42.6 82.3 50 82.3 Q57.4 82.3 57.4 72.2"
                  stroke="#1F3049"
                  strokeOpacity=".6"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="33.6" cy="47" r="3.2" fill="#CD9262" />
              <circle cx="66.4" cy="47" r="3.2" fill="#CD9262" />
              <path
                d="M33.5 42 C33.5 29 41.0 24.5 50 24.5 C59.0 24.5 66.5 29 66.5 42 C66.5 54 60.0 63.5 50 63.5 C40.0 63.5 33.5 54 33.5 42 Z"
                fill="#CD9262"
              />
              <path
                d="M33.5 43 C33.5 57 40.5 64.8 50 64.8 C59.5 64.8 66.5 57 66.5 43 C65.5 50 64 53 61 56 C58 60 54 61.8 50 61.8 C46 61.8 42 60 39 56 C36 53 34.5 50 33.5 43 Z"
                fill="#2B1D17"
                opacity=".5"
              />
              <path d="M44 52 Q50 49.8 56 52 Q50 53.6 44 52 Z" fill="#2B1D17" opacity=".5" />
              <path
                d="M31 52 C28 46 30 40 28.8 34 C28 25 38 18.5 50 18.5 C62 18.5 72 25 71.2 34 C70 40 72 46 69 52 C67.6 47.5 66.8 43 66.4 38.5 C62.5 33.5 57 31.5 51 31 C45 33 38.5 32.5 33.6 38.5 C33.2 43 32.4 47.5 31 52 Z"
                fill="#2B1D17"
              />
              <path
                d="M38 25.5 Q45 20.5 52 24 M54 23.5 Q61 21.5 65 27"
                stroke="#52403A"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
                opacity=".6"
              />
              <g stroke="#2B1D17" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 39.6 Q43.6 37.9 47.4 39.4" />
                <path d="M52.6 39.4 Q56.4 37.9 60.2 39.6" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#B67A4D" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#5A2C1E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'avatar-3':
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#D3E6F2" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#D9A33B" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#B7832A"
                  opacity=".4"
                />
                <path
                  d="M27 79 C27 65 37 60.5 50 60.5 C63 60.5 73 65 73 79 C73 85 66 87 50 87 C34 87 27 85 27 79 Z"
                  fill="#B7832A"
                />
                <ellipse cx="50" cy="75" rx="12.5" ry="8.5" fill="#8A6020" />
              </g>
              <g transform="translate(0 -3)">
                <path d="M43.5 56 H56.5 V73 Q56.5 80.5 50 80.5 Q43.5 80.5 43.5 73 Z" fill="#B27A4F" />
                <path d="M43.5 58 H56.5 V63 Q50 71.5 43.5 63 Z" fill="#976340" />
                <g stroke="#F4E6BE" strokeWidth="1.6" strokeLinecap="round" fill="none">
                  <path d="M45.5 81 L44.6 93" />
                  <path d="M54.5 81 L55.4 93" />
                </g>
                <circle cx="44.5" cy="93.6" r="1.5" fill="#F4E6BE" />
                <circle cx="55.5" cy="93.6" r="1.5" fill="#F4E6BE" />
              </g>
              <circle cx="33.6" cy="47" r="3.2" fill="#B27A4F" />
              <circle cx="66.4" cy="47" r="3.2" fill="#B27A4F" />
              <path
                d="M33.5 42 C33.5 29 41.0 24.5 50 24.5 C59.0 24.5 66.5 29 66.5 42 C66.5 54 60.0 63.5 50 63.5 C40.0 63.5 33.5 54 33.5 42 Z"
                fill="#B27A4F"
              />
              <ellipse cx="50" cy="29" rx="16.5" ry="6" fill="#19120F" />
              <circle cx="35.5" cy="33" r="6.5" fill="#19120F" />
              <circle cx="42" cy="28" r="7" fill="#19120F" />
              <circle cx="50" cy="25.5" r="7.5" fill="#19120F" />
              <circle cx="58" cy="28" r="7" fill="#19120F" />
              <circle cx="64.5" cy="33" r="6.5" fill="#19120F" />
              <circle cx="32.5" cy="42" r="4.8" fill="#19120F" />
              <circle cx="67.5" cy="42" r="4.8" fill="#19120F" />
              <g stroke="#19120F" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 38.300000000000004 Q43.6 36.6 47.4 38.1" />
                <path d="M52.6 38.1 Q56.4 36.6 60.2 38.300000000000004" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#976340" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#3A1D14" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <g fill="#FFFFFF" fillOpacity=".14" stroke="#2A1D17" strokeWidth="1.7">
                <circle cx="43.4" cy="45.8" r="5.6" />
                <circle cx="56.6" cy="45.8" r="5.6" />
              </g>
              <path d="M48.9 45 Q50 43.9 51.1 45" stroke="#2A1D17" strokeWidth="1.7" fill="none" strokeLinecap="round" />
              <path d="M37.9 45 L34 44.2 M62.1 45 L66 44.2" stroke="#2A1D17" strokeWidth="1.7" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'avatar-4':
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#E1E0EA" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#7E2F3C" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#5F222D"
                  opacity=".4"
                />
              </g>
              <g transform="translate(0 -3)">
                <path d="M43.5 56 H56.5 V73 Q56.5 80.5 50 80.5 Q43.5 80.5 43.5 73 Z" fill="#8F5C3B" />
                <path d="M43.5 58 H56.5 V63 Q50 71.5 43.5 63 Z" fill="#794A2E" />
                <path
                  d="M42.6 72.2 Q42.6 82.3 50 82.3 Q57.4 82.3 57.4 72.2"
                  stroke="#5F222D"
                  strokeOpacity=".6"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="33.6" cy="47" r="3.2" fill="#8F5C3B" />
              <circle cx="66.4" cy="47" r="3.2" fill="#8F5C3B" />
              <path
                d="M33.5 42 C33.5 29 41.0 24.5 50 24.5 C59.0 24.5 66.5 29 66.5 42 C66.5 54 60.0 63.5 50 63.5 C40.0 63.5 33.5 54 33.5 42 Z"
                fill="#8F5C3B"
              />
              <path
                d="M33.6 43 C32.2 29 40 22.6 50 22.6 C60 22.6 67.8 29 66.4 43 C65.8 37.5 63.5 33.6 60.5 32 C54 34.2 46 34.2 39.5 32 C36.5 33.6 34.2 37.5 33.6 43 Z"
                fill="#241914"
                opacity=".94"
              />
              <g stroke="#241914" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 39.6 Q43.6 37.9 47.4 39.4" />
                <path d="M52.6 39.4 Q56.4 37.9 60.2 39.6" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#794A2E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#2E140D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'avatar-5':
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#F8DDCB" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#0F6B5C" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#0A5448"
                  opacity=".4"
                />
              </g>
              <path
                d="M50 20.5 C34 20.5 29 33 30 48 C31 64 29 80 26 95 L42 95 C41 85 40.5 75 39 66 L61 66 C59.5 75 59 85 58 95 L74 95 C71 80 69 64 70 48 C71 33 66 20.5 50 20.5 Z"
                fill="#1B1411"
              />
              <g transform="translate(0 -3)">
                <path d="M44.2 56 H55.8 V73 Q55.8 80.5 50 80.5 Q44.2 80.5 44.2 73 Z" fill="#F0C29B" />
                <path d="M44.2 58 H55.8 V63 Q50 71.5 44.2 63 Z" fill="#DBA67C" />
                <path
                  d="M43.300000000000004 72.2 Q43.300000000000004 82.3 50 82.3 Q56.699999999999996 82.3 56.699999999999996 72.2"
                  stroke="#0A5448"
                  strokeOpacity=".6"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="34.6" cy="47" r="3.2" fill="#F0C29B" />
              <circle cx="65.4" cy="47" r="3.2" fill="#F0C29B" />
              <path
                d="M34.5 42 C34.5 29 42.0 24.5 50 24.5 C58.0 24.5 65.5 29 65.5 42 C65.5 54 59.0 63.5 50 63.5 C41.0 63.5 34.5 54 34.5 42 Z"
                fill="#F0C29B"
              />
              <path
                d="M33.3 47 C30.5 28 40 20.5 50 20.5 C60 20.5 69.5 28 66.7 47 C64.2 46.2 62.2 44 61.7 41 C60.5 33 56 27 50 25 C44 27 39.5 33 38.3 41 C37.8 44 35.8 46.2 33.3 47 Z"
                fill="#1B1411"
              />
              <g stroke="#1B1411" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 39.6 Q43.6 37.9 47.4 39.4" />
                <path d="M52.6 39.4 Q56.4 37.9 60.2 39.6" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#DBA67C" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#8A4132" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'avatar-6':
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#E6F2EF" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <path
                d="M62.5 28 C72 23.5 80.5 31 79.5 43.5 C78.8 54 75 62 70.5 68.5 C70 61 70 55 67.5 49 C66 43 64.5 35 62.5 28 Z"
                fill="#3A2619"
              />
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#D96B52" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#B54D36"
                  opacity=".4"
                />
              </g>
              <g transform="translate(0 -3)">
                <path d="M44.2 56 H55.8 V73 Q55.8 80.5 50 80.5 Q44.2 80.5 44.2 73 Z" fill="#D8A073" />
                <path d="M44.2 58 H55.8 V63 Q50 71.5 44.2 63 Z" fill="#C28859" />
                <path
                  d="M43.300000000000004 72.2 Q43.300000000000004 82.3 50 82.3 Q56.699999999999996 82.3 56.699999999999996 72.2"
                  stroke="#B54D36"
                  strokeOpacity=".6"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="34.6" cy="47" r="3.2" fill="#D8A073" />
              <circle cx="65.4" cy="47" r="3.2" fill="#D8A073" />
              <path
                d="M34.5 42 C34.5 29 42.0 24.5 50 24.5 C58.0 24.5 65.5 29 65.5 42 C65.5 54 59.0 63.5 50 63.5 C41.0 63.5 34.5 54 34.5 42 Z"
                fill="#D8A073"
              />
              <path
                d="M34.5 44 C32.5 28 40.5 21 50 21 C59.5 21 67.5 28 65.5 44 C65 38 62.5 33.5 58.5 31.5 C53.5 33.5 46.5 33.5 41.5 31.5 C37.5 33.5 35 38 34.5 44 Z"
                fill="#3A2619"
              />
              <ellipse cx="64.4" cy="30.2" rx="3.1" ry="2.2" transform="rotate(-35 64.4 30.2)" fill="#0A5448" />
              <g stroke="#3A2619" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 38.300000000000004 Q43.6 36.6 47.4 38.1" />
                <path d="M52.6 38.1 Q56.4 36.6 60.2 38.300000000000004" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#C28859" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#6B2F22" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <g fill="#FFFFFF" fillOpacity=".14" stroke="#2B1E19" strokeWidth="1.7">
                <rect x="37.4" y="40.8" width="11.4" height="10" rx="3.6" />
                <rect x="51.2" y="40.8" width="11.4" height="10" rx="3.6" />
              </g>
              <path d="M48.8 44.6 H51.2" stroke="#2B1E19" strokeWidth="1.7" fill="none" strokeLinecap="round" />
              <path d="M37.4 44.2 L34.8 43.6 M62.6 44.2 L65.2 43.6" stroke="#2B1E19" strokeWidth="1.7" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'avatar-7':
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#D3E6F2" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#F0CC55" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#CFA93A"
                  opacity=".4"
                />
              </g>
              <circle cx="31" cy="40" r="9" fill="#1A1210" />
              <circle cx="28" cy="52" r="8" fill="#1A1210" />
              <circle cx="31" cy="64" r="7.5" fill="#1A1210" />
              <circle cx="69" cy="40" r="9" fill="#1A1210" />
              <circle cx="72" cy="52" r="8" fill="#1A1210" />
              <circle cx="69" cy="64" r="7.5" fill="#1A1210" />
              <circle cx="38" cy="27" r="10" fill="#1A1210" />
              <circle cx="50" cy="22" r="11" fill="#1A1210" />
              <circle cx="62" cy="27" r="10" fill="#1A1210" />
              <g transform="translate(0 -3)">
                <path d="M44.2 56 H55.8 V73 Q55.8 80.5 50 80.5 Q44.2 80.5 44.2 73 Z" fill="#A8714A" />
                <path d="M44.2 58 H55.8 V63 Q50 71.5 44.2 63 Z" fill="#915C39" />
                <path
                  d="M43.300000000000004 72.2 Q43.300000000000004 82.3 50 82.3 Q56.699999999999996 82.3 56.699999999999996 72.2"
                  stroke="#CFA93A"
                  strokeOpacity=".6"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="34.6" cy="47" r="3.2" fill="#A8714A" />
              <circle cx="65.4" cy="47" r="3.2" fill="#A8714A" />
              <path
                d="M34.5 42 C34.5 29 42.0 24.5 50 24.5 C58.0 24.5 65.5 29 65.5 42 C65.5 54 59.0 63.5 50 63.5 C41.0 63.5 34.5 54 34.5 42 Z"
                fill="#A8714A"
              />
              <circle cx="41" cy="29" r="6.5" fill="#1A1210" />
              <circle cx="50" cy="26.5" r="6.8" fill="#1A1210" />
              <circle cx="59" cy="29" r="6.5" fill="#1A1210" />
              <circle cx="35" cy="34" r="5" fill="#1A1210" />
              <circle cx="65" cy="34" r="5" fill="#1A1210" />
              <ellipse cx="50" cy="29" rx="15" ry="5.5" fill="#1A1210" />
              <g stroke="#1A1210" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 39.6 Q43.6 37.9 47.4 39.4" />
                <path d="M52.6 39.4 Q56.4 37.9 60.2 39.6" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#915C39" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#2E140D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'avatar-8':
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#F0E4CF" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#8CBCE0" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#6A9BC4"
                  opacity=".4"
                />
              </g>
              <path
                d="M31 63 C27.5 42 30 22 50 20 C70 22 72.5 42 69 63 C66 65 62 63.5 60.5 61 L39.5 61 C38 63.5 34 65 31 63 Z"
                fill="#2E1E16"
              />
              <g transform="translate(0 -3)">
                <path d="M44.2 56 H55.8 V73 Q55.8 80.5 50 80.5 Q44.2 80.5 44.2 73 Z" fill="#C98E60" />
                <path d="M44.2 58 H55.8 V63 Q50 71.5 44.2 63 Z" fill="#B2784C" />
                <path
                  d="M43.300000000000004 72.2 Q43.300000000000004 82.3 50 82.3 Q56.699999999999996 82.3 56.699999999999996 72.2"
                  stroke="#6A9BC4"
                  strokeOpacity=".6"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="34.6" cy="47" r="3.2" fill="#C98E60" />
              <circle cx="65.4" cy="47" r="3.2" fill="#C98E60" />
              <path
                d="M34.5 42 C34.5 29 42.0 24.5 50 24.5 C58.0 24.5 65.5 29 65.5 42 C65.5 54 59.0 63.5 50 63.5 C41.0 63.5 34.5 54 34.5 42 Z"
                fill="#C98E60"
              />
              <path
                d="M34 47 C31.5 28 41 21.5 50 21.5 C59 21.5 68.5 28 66 47 C64.5 41 62 37 58.5 33.5 C53 37 44 38 38 41.5 C36 43 34.8 45 34 47 Z"
                fill="#2E1E16"
              />
              <g stroke="#2E1E16" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 39.6 Q43.6 37.9 47.4 39.4" />
                <path d="M52.6 39.4 Q56.4 37.9 60.2 39.6" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#B2784C" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#5A2619" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'avatar-1':
      default:
        return (
          <g clipPath={`url(#${clipId})`}>
            <rect width="100" height="100" fill="#E6F2EF" />
            <rect width="100" height="100" fill={`url(#${glowId})`} opacity="1" />
            <g transform="translate(50 97) scale(1.12) translate(-50 -97)">
              <g transform="translate(0 -3)">
                <path d="M8 100 C8 81 27 73 50 73 C73 73 92 81 92 100 Z" fill="#0F6B5C" />
                <path
                  d="M64 74.5 C81 78 92 87 92 100 H72 C72 91 69.5 80 64 74.5 Z"
                  fill="#0A5448"
                  opacity=".4"
                />
              </g>
              <g transform="translate(0 -3)">
                <path d="M43.5 56 H56.5 V73 Q56.5 80.5 50 80.5 Q43.5 80.5 43.5 73 Z" fill="#E8B58C" />
                <path d="M43.5 58 H56.5 V63 Q50 71.5 43.5 63 Z" fill="#D49A70" />
                <path
                  d="M42.6 72.2 Q42.6 82.3 50 82.3 Q57.4 82.3 57.4 72.2"
                  stroke="#0A5448"
                  strokeOpacity=".6"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="33.6" cy="47" r="3.2" fill="#E8B58C" />
              <circle cx="66.4" cy="47" r="3.2" fill="#E8B58C" />
              <path
                d="M33.5 42 C33.5 29 41.0 24.5 50 24.5 C59.0 24.5 66.5 29 66.5 42 C66.5 54 60.0 63.5 50 63.5 C40.0 63.5 33.5 54 33.5 42 Z"
                fill="#E8B58C"
              />
              <path
                d="M33 44 C31 27 40 19.5 50 19.5 C60 19.5 69 27 67 44 C66 38 64.5 34 62 32.5 C56 36 44 36 38 32.5 C35.5 34 34 38 33 44 Z"
                fill="#1E1613"
              />
              <path
                d="M41 24.5 Q50 20.8 59 24.5"
                stroke="#4A3A32"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
                opacity=".55"
              />
              <g stroke="#1E1613" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M39.8 39.6 Q43.6 37.9 47.4 39.4" />
                <path d="M52.6 39.4 Q56.4 37.9 60.2 39.6" />
              </g>
              <ellipse cx="43.6" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <ellipse cx="56.4" cy="45.8" rx="1.95" ry="2.15" fill="#1F1612" />
              <path d="M50 47.2 Q52 50.6 49.4 51.2" stroke="#D49A70" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              <path d="M44.7 55.3 Q50 59.1 55.3 55.3" stroke="#7A3E2D" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Avatar ${safeId.replace('avatar-', '')}`}
      className={className || undefined}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        display: 'block',
        borderRadius: '50%',
        flex: 'none',
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
        <radialGradient id={glowId} cx="28%" cy="18%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity=".38" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {renderArtwork()}
      <circle
        cx="50"
        cy="50"
        r="49.3"
        fill="none"
        stroke="#13201C"
        strokeOpacity=".08"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export default Avatar;
