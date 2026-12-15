import React from 'react';
import { CatStage, MoodId } from '../../config/siteConfig';

interface KikoCatRigProps {
  stage?: CatStage;
  variant?: 'evolution' | 'melted';
  className?: string;
  size?: number;
}

/**
 * Original Vinyl-Toy / Sticker Style Calico Chibi Cat ("Kiko") for Habbies — Build Activity.
 * Features 6 playful activity stages + a hilarious "melted 0% battery" anti-skip state.
 */
export const KikoCatRig: React.FC<KikoCatRigProps> = ({
  stage = 6,
  variant = 'evolution',
  className = '',
  size = 220,
}) => {
  /* =========================================================================
   * SPECIAL STATE: MELTED 0% BATTERY KIKO (3 DAYS MISSED)
   * ========================================================================= */
  if (variant === 'melted') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`select-none ${className}`}
        role="img"
        aria-label="Kiko kucing chibi meleleh kehabisan baterai 0 persen"
      >
        {/* Floating Red 0% Battery Badge */}
        <g className="kiko-bounce">
          <rect
            x="84"
            y="26"
            width="66"
            height="34"
            rx="8"
            fill="#FFE4D9"
            stroke="#16192C"
            strokeWidth="4"
          />
          <rect x="150" y="36" width="8" height="14" rx="3" fill="#16192C" />
          <rect x="91" y="33" width="11" height="20" rx="3" fill="#FF6B35" />
          <text
            x="126"
            y="49"
            textAnchor="middle"
            fill="#16192C"
            fontFamily="Space Mono, monospace"
            fontWeight="700"
            fontSize="15"
          >
            0%
          </text>
        </g>

        {/* Melted Cat Puddle Body */}
        <g className="kiko-melt">
          {/* Floor puddle shadow */}
          <ellipse cx="120" cy="206" rx="92" ry="14" fill="#16192C" opacity="0.14" />

          {/* Limp tail flopped to the right */}
          <path
            d="M188 184C212 184 222 195 212 203C203 209 190 202 185 196"
            fill="#FF6B35"
            stroke="#16192C"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Flat Melted Pancake Cat Blob */}
          <path
            d="M36 184C30 164 46 140 76 134C88 118 148 118 164 136C192 142 206 164 202 186C198 202 172 206 120 206C68 206 42 202 36 184Z"
            fill="#FFFDF8"
            stroke="#16192C"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Orange calico back patch */}
          <path
            d="M46 166C54 146 76 138 92 142C86 158 72 170 50 176Z"
            fill="#FF6B35"
          />
          {/* Charcoal calico patch */}
          <path
            d="M150 138C170 140 186 152 192 168C174 170 158 160 150 138Z"
            fill="#2B304D"
          />

          {/* Flopped Calico Ears */}
          <path
            d="M72 135L46 124L60 150Z"
            fill="#FF6B35"
            stroke="#16192C"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M168 135L194 124L180 150Z"
            fill="#2B304D"
            stroke="#16192C"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Flopped Front Paws */}
          <ellipse cx="64" cy="196" rx="18" ry="9" fill="#FFFDF8" stroke="#16192C" strokeWidth="4" />
          <ellipse cx="174" cy="196" rx="18" ry="9" fill="#FFFDF8" stroke="#16192C" strokeWidth="4" />

          {/* Dizzy X_X Eyes */}
          <path d="M88 158L102 170M102 158L88 170" stroke="#16192C" strokeWidth="4" strokeLinecap="round" />
          <path d="M138 158L152 170M152 158L138 170" stroke="#16192C" strokeWidth="4" strokeLinecap="round" />

          {/* Wavy Dramatic Mouth + Tiny Tongue */}
          <path d="M108 182C113 177 127 177 132 182" stroke="#16192C" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M116 181V191C116 194 124 194 124 191V181Z"
            fill="#FF7A90"
            stroke="#16192C"
            strokeWidth="2.8"
          />

          {/* Dramatic Ghost Soul floating out */}
          <path
            d="M178 96C178 83 196 83 196 96C196 108 190 112 190 120C184 114 178 108 178 96Z"
            fill="#DBEAFE"
            stroke="#16192C"
            strokeWidth="3.2"
          />
          <circle cx="184" cy="95" r="1.8" fill="#16192C" />
          <circle cx="190" cy="95" r="1.8" fill="#16192C" />
        </g>
      </svg>
    );
  }

  /* =========================================================================
   * LEVEL 1: KIKO REBAHAN ON BUTTER CUSHION + COFFEE MUG
   * ========================================================================= */
  if (stage === 1) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`select-none ${className}`}
        role="img"
        aria-label="Kiko Level 1 - Rebahan santai di atas bantal kuning"
      >
        <ellipse cx="120" cy="212" rx="84" ry="12" fill="#16192C" opacity="0.12" />

        {/* Zzz bubbles */}
        <text x="156" y="76" fill="#2563EB" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="24" className="kiko-zzz-1">
          Z
        </text>
        <text x="176" y="54" fill="#FF6B35" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="18" className="kiko-zzz-2">
          z
        </text>

        {/* Giant Butter Cushion */}
        <rect
          x="32"
          y="148"
          width="176"
          height="58"
          rx="28"
          fill="#FFD23F"
          stroke="#16192C"
          strokeWidth="4.5"
        />
        <path d="M52 178H188" stroke="#EAB308" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 10" />

        {/* Cute Cobalt Coffee Mug on Right */}
        <g transform="translate(174, 152)">
          <rect x="0" y="10" width="28" height="30" rx="6" fill="#2563EB" stroke="#16192C" strokeWidth="3.8" />
          <path d="M28 16H34C37 16 37 32 34 32H28" stroke="#16192C" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M8 4C8 -2 13 -2 13 -6M18 4C18 -2 23 -2 23 -6" stroke="#16192C" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        </g>

        {/* Curled Sleeping Kiko */}
        <g className="kiko-bounce">
          {/* Curled body loaf */}
          <ellipse cx="114" cy="146" rx="56" ry="34" fill="#FFFDF8" stroke="#16192C" strokeWidth="4.5" />
          {/* Calico patches on body */}
          <path d="M134 116C152 120 165 132 167 148C149 150 136 138 134 116Z" fill="#2B304D" />
          <ellipse cx="82" cy="144" rx="18" ry="12" fill="#FF6B35" />

          {/* Head resting on paws */}
          <path d="M74 98L64 68L95 82Z" fill="#FF6B35" stroke="#16192C" strokeWidth="4" strokeLinejoin="round" />
          <path d="M142 98L152 68L121 82Z" fill="#2B304D" stroke="#16192C" strokeWidth="4" strokeLinejoin="round" />
          <rect x="64" y="78" width="88" height="68" rx="34" fill="#FFFDF8" stroke="#16192C" strokeWidth="4.5" />
          {/* Orange calico forehead patch */}
          <path d="M71 94C77 80 96 78 104 88C98 99 82 103 68 101Z" fill="#FF6B35" />

          {/* Sleepy closed eyes */}
          <path d="M84 114C88 120 96 120 100 114" stroke="#16192C" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M116 114C120 120 128 120 132 114" stroke="#16192C" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="80" cy="122" r="5" fill="#FF9AA2" opacity="0.75" />
          <circle cx="136" cy="122" r="5" fill="#FF9AA2" opacity="0.75" />
          <path d="M104 123C107 126 110 126 113 123" stroke="#16192C" strokeWidth="3" strokeLinecap="round" />
          {/* Tiny tucked paws */}
          <ellipse cx="88" cy="148" rx="13" ry="8" fill="#FFFDF8" stroke="#16192C" strokeWidth="3.8" />
          <ellipse cx="128" cy="148" rx="13" ry="8" fill="#FFFDF8" stroke="#16192C" strokeWidth="3.8" />
        </g>
      </svg>
    );
  }

  /* =========================================================================
   * LEVELS 2..6: FULL EXPRESSIVE CHIBI CALICO KIKO WITH UNIQUE PROPS
   * ========================================================================= */
  const isWarmup = stage === 2;
  const isFocus = stage === 3;
  const isSkate = stage === 4;
  const isPro = stage === 5;
  const isLegend = stage === 6;

  const animClass = isSkate ? 'kiko-skate' : isPro || isLegend ? 'kiko-hover' : 'kiko-bounce';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Kiko kucing calico chibi Level ${stage}`}
    >
      {/* Dynamic Graphic Backdrop Sticker Shape for Lv.5 & Lv.6 */}
      {isLegend && (
        <path
          d="M120 16L138 42L170 34L174 66L204 78L190 108L210 134L184 152L188 184L156 188L142 216L120 198L98 216L84 188L52 184L56 152L30 134L50 108L36 78L66 66L70 34L102 42Z"
          fill="#FFF6D1"
          stroke="#16192C"
          strokeWidth="3"
          strokeDasharray="6 6"
          opacity="0.9"
        />
      )}

      {/* Ground Shadow */}
      <ellipse cx="120" cy="218" rx={isSkate ? 76 : 58} ry="10" fill="#16192C" opacity="0.14" />

      <g className={animClass}>
        {/* Hero Cape for Lv.6 Legend */}
        {isLegend && (
          <path
            d="M76 138C50 156 44 186 58 202C84 208 156 208 182 202C196 186 190 156 164 138Z"
            fill="#FF6B35"
            stroke="#16192C"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        )}

        {/* Swinging Calico Tail */}
        <g className="kiko-tail">
          <path
            d="M158 176C186 174 200 152 190 134C183 122 170 126 170 138"
            stroke="#FF6B35"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M158 176C186 174 200 152 190 134C183 122 170 126 170 138"
            stroke="#16192C"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Skateboard for Lv.4 Kiko Ngebut */}
        {isSkate && (
          <g transform="translate(0, 4)">
            <rect
              x="44"
              y="194"
              width="152"
              height="16"
              rx="8"
              fill="#10B981"
              stroke="#16192C"
              strokeWidth="4"
            />
            <circle cx="76" cy="214" r="9" fill="#FFD23F" stroke="#16192C" strokeWidth="3.8" />
            <circle cx="164" cy="214" r="9" fill="#FFD23F" stroke="#16192C" strokeWidth="3.8" />
            {/* Speed wind lines */}
            <path d="M16 146H38M10 164H32M20 182H36" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {/* Chibi Body */}
        <rect
          x="80"
          y="130"
          width="80"
          height="70"
          rx="34"
          fill="#FFFDF8"
          stroke="#16192C"
          strokeWidth="4.5"
        />

        {/* Hoodie / Tee Stripe for Playful Street Look */}
        <path
          d="M84 156C104 166 136 166 156 156V180C156 191 144 198 120 198C96 198 84 191 84 180V156Z"
          fill={isFocus ? '#2563EB' : isSkate ? '#10B981' : isPro ? '#A78BFA' : isLegend ? '#FFD23F' : '#FFE4D9'}
          stroke="#16192C"
          strokeWidth="4"
        />
        {/* Chest Lightning Bolt / Star Emblem */}
        <path
          d="M123 165L113 179H121L117 191L129 176H121L123 165Z"
          fill={isLegend ? '#FF6B35' : '#FFD23F'}
          stroke="#16192C"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Feet */}
        <ellipse cx="98" cy="199" rx="14" ry="9" fill="#FFFDF8" stroke="#16192C" strokeWidth="4" />
        <ellipse cx="142" cy="199" rx="14" ry="9" fill="#FFFDF8" stroke="#16192C" strokeWidth="4" />

        {/* Left Paw */}
        <ellipse
          cx={isWarmup ? 70 : 76}
          cy={isWarmup ? 132 : 162}
          rx="12"
          ry="15"
          transform={isWarmup ? 'rotate(-36 70 132)' : 'rotate(20 76 162)'}
          fill="#FFFDF8"
          stroke="#16192C"
          strokeWidth="4"
        />

        {/* Right Paw */}
        <ellipse
          cx={isWarmup || isLegend ? 170 : 164}
          cy={isWarmup || isLegend ? 132 : 162}
          rx="12"
          ry="15"
          transform={isWarmup || isLegend ? 'rotate(36 170 132)' : 'rotate(-20 164 162)'}
          fill="#FFFDF8"
          stroke="#16192C"
          strokeWidth="4"
        />

        {/* Lv.3 Clipboard & Checkmark Prop */}
        {isFocus && (
          <g transform="translate(154, 146) rotate(8)">
            <rect x="0" y="0" width="34" height="42" rx="6" fill="#FFD23F" stroke="#16192C" strokeWidth="3.5" />
            <rect x="9" y="-5" width="16" height="9" rx="3" fill="#16192C" />
            <path d="M9 17L14 22L25 11" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="9" y1="30" x2="25" y2="30" stroke="#16192C" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* Lv.6 Golden Trophy Prop */}
        {isLegend && (
          <g transform="translate(166, 92) rotate(12)">
            <path
              d="M6 8H34V22C34 30 28 36 20 36C12 36 6 30 6 22V8Z"
              fill="#FFD23F"
              stroke="#16192C"
              strokeWidth="3.5"
            />
            <path d="M6 12H0C0 22 4 24 6 24M34 12H40C40 22 36 24 34 24" stroke="#16192C" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="16" y="36" width="8" height="9" fill="#FFD23F" stroke="#16192C" strokeWidth="3" />
            <rect x="10" y="44" width="20" height="7" rx="3" fill="#16192C" />
          </g>
        )}

        {/* Calico Ears (Left Tangerine, Right Charcoal Navy) */}
        <g className="kiko-ear">
          <path d="M76 84L64 42L104 64Z" fill="#FF6B35" stroke="#16192C" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M80 76L73 54L96 67Z" fill="#FFE4D9" />
        </g>
        <g>
          <path d="M164 84L176 42L136 64Z" fill="#2B304D" stroke="#16192C" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M160 76L167 54L144 67Z" fill="#94A3B8" />
        </g>

        {/* Main Rounded-Square Vinyl-Toy Head */}
        <rect
          x="66"
          y="58"
          width="108"
          height="84"
          rx="42"
          fill="#FFFDF8"
          stroke="#16192C"
          strokeWidth="4.5"
        />

        {/* Signature Calico Forehead & Cheek Patches */}
        <path d="M76 76C86 60 112 58 122 72C113 86 92 92 70 88Z" fill="#FF6B35" />
        <path d="M148 112C159 112 169 118 172 126C163 136 150 138 142 130C140 122 142 114 148 112Z" fill="#2B304D" opacity="0.9" />

        {/* Lv.2 Sports Headband */}
        {isWarmup && (
          <g>
            <path
              d="M68 84C96 76 144 76 172 84V94C144 86 96 86 68 94V84Z"
              fill="#FF6B35"
              stroke="#16192C"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <circle cx="120" cy="84" r="6" fill="#FFD23F" stroke="#16192C" strokeWidth="2.8" />
          </g>
        )}

        {/* Lv.5 Chunky Studio Headphones */}
        {isPro && (
          <g>
            <path
              d="M62 104C62 52 178 52 178 104"
              stroke="#10B981"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M62 104C62 52 178 52 178 104"
              stroke="#16192C"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <rect x="50" y="88" width="18" height="34" rx="9" fill="#2563EB" stroke="#16192C" strokeWidth="4" />
            <rect x="172" y="88" width="18" height="34" rx="9" fill="#2563EB" stroke="#16192C" strokeWidth="4" />
          </g>
        )}

        {/* Lv.6 Cool Sunglasses Pushed Up on Forehead */}
        {isLegend && (
          <g transform="translate(0, -14)">
            <rect x="78" y="68" width="34" height="20" rx="8" fill="#16192C" stroke="#FFD23F" strokeWidth="3.2" />
            <rect x="128" y="68" width="34" height="20" rx="8" fill="#16192C" stroke="#FFD23F" strokeWidth="3.2" />
            <line x1="112" y1="76" x2="128" y2="76" stroke="#FFD23F" strokeWidth="4" />
            <line x1="85" y1="74" x2="94" y2="82" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="135" y1="74" x2="144" y2="82" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {/* Eyes */}
        {isPro || isLegend ? (
          /* Star-Powered Beaming Eyes */
          <g>
            <path d="M98 94L101 101L108 104L101 107L98 114L95 107L88 104L95 101Z" fill="#16192C" />
            <path d="M142 94L145 101L152 104L145 107L142 114L139 107L132 104L139 101Z" fill="#16192C" />
            <circle cx="98" cy="104" r="2.2" fill="#FFD23F" />
            <circle cx="142" cy="104" r="2.2" fill="#FFD23F" />
          </g>
        ) : (
          <g className="kiko-blink">
            <circle cx="98" cy="105" r="8.5" fill="#16192C" />
            <circle cx="95" cy="101.5" r="3" fill="#FFFFFF" />
            <circle cx="101" cy="108" r="1.4" fill="#FFFFFF" />

            <circle cx="142" cy="105" r="8.5" fill="#16192C" />
            <circle cx="139" cy="101.5" r="3" fill="#FFFFFF" />
            <circle cx="145" cy="108" r="1.4" fill="#FFFFFF" />
          </g>
        )}

        {/* Lv.3 Round Cobalt Glasses */}
        {isFocus && (
          <g>
            <circle cx="98" cy="105" r="16" fill="#DBEAFE" fillOpacity="0.35" stroke="#2563EB" strokeWidth="4" />
            <circle cx="142" cy="105" r="16" fill="#DBEAFE" fillOpacity="0.35" stroke="#2563EB" strokeWidth="4" />
            <line x1="114" y1="105" x2="126" y2="105" stroke="#2563EB" strokeWidth="4" />
          </g>
        )}

        {/* Cheeks */}
        <ellipse cx="83" cy="117" rx="7.5" ry="4.5" fill="#FF9AA2" opacity="0.8" />
        <ellipse cx="157" cy="117" rx="7.5" ry="4.5" fill="#FF9AA2" opacity="0.8" />

        {/* Nose + Playful Cat Grin */}
        <path d="M116.5 112L120 115.5L123.5 112Z" fill="#FF6B35" />
        {isSkate || isLegend ? (
          <path
            d="M109 119C113 128 127 128 131 119Z"
            fill="#FF6B35"
            stroke="#16192C"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M110 119C113 124 120 123 120 117C120 123 127 124 130 119"
            stroke="#16192C"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Bold Comic Whiskers */}
        <path d="M68 108L54 105M68 117L55 120" stroke="#16192C" strokeWidth="3" strokeLinecap="round" />
        <path d="M172 108L186 105M172 117L185 120" stroke="#16192C" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Playful Floating XP Crystals / Sparks for Lv.4+ */}
      {stage >= 4 && (
        <g>
          <path
            d="M36 62L41 72L51 77L41 82L36 92L31 82L21 77L31 72Z"
            fill="#FFD23F"
            stroke="#16192C"
            strokeWidth="2.5"
            className="kiko-spark"
          />
          <path
            d="M202 52L206 60L214 64L206 68L202 76L198 68L190 64L198 60Z"
            fill="#10B981"
            stroke="#16192C"
            strokeWidth="2.2"
            className="kiko-spark"
          />
        </g>
      )}
    </svg>
  );
};

interface KikoMoodStickerProps {
  mood: MoodId;
  size?: number;
  className?: string;
}

/**
 * Die-cut Square-Rounded Vinyl Sticker Face for Kiko's 5 Moods.
 */
export const KikoMoodSticker: React.FC<KikoMoodStickerProps> = ({
  mood,
  size = 54,
  className = '',
}) => {
  const bgMap: Record<MoodId, string> = {
    'luar-biasa': '#D9F9EC',
    senang: '#FFF6D1',
    biasa: '#DBEAFE',
    kurang: '#FFE4D9',
    sedih: '#EFE9FF',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Stiker Mood Kiko ${mood}`}
    >
      <rect x="4" y="4" width="72" height="72" rx="20" fill={bgMap[mood]} stroke="#16192C" strokeWidth="3.5" />
      {/* Calico ears */}
      <path d="M21 32L17 15L33 23Z" fill="#FF6B35" stroke="#16192C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M59 32L63 15L47 23Z" fill="#2B304D" stroke="#16192C" strokeWidth="3" strokeLinejoin="round" />
      {/* Face */}
      <rect x="17" y="23" width="46" height="39" rx="19" fill="#FFFDF8" stroke="#16192C" strokeWidth="3" />
      {/* Orange calico spot */}
      <path d="M21 30C25 24 34 24 38 28C35 34 26 36 19 35Z" fill="#FF6B35" />

      {/* Mood-specific Manga Faces */}
      {mood === 'luar-biasa' && (
        <>
          <path d="M30 37L32 41L36 43L32 45L30 49L28 45L24 43L28 41Z" fill="#10B981" />
          <path d="M50 37L52 41L56 43L52 45L50 49L48 45L44 43L48 41Z" fill="#10B981" />
          <path d="M34 50C36 56 44 56 46 50Z" fill="#FF6B35" stroke="#16192C" strokeWidth="2.2" />
        </>
      )}

      {mood === 'senang' && (
        <>
          <path d="M26 43C28 38 33 38 35 43" stroke="#16192C" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M45 43C47 38 52 38 54 43" stroke="#16192C" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M35 49C37 53 43 53 45 49" stroke="#16192C" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="23" cy="48" r="3" fill="#FF9AA2" />
          <circle cx="57" cy="48" r="3" fill="#FF9AA2" />
        </>
      )}

      {mood === 'biasa' && (
        <>
          <rect x="24" y="38" width="13" height="8" rx="3" fill="#16192C" />
          <rect x="43" y="38" width="13" height="8" rx="3" fill="#16192C" />
          <line x1="37" y1="42" x2="43" y2="42" stroke="#16192C" strokeWidth="3" />
          <line x1="36" y1="52" x2="44" y2="52" stroke="#16192C" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}

      {mood === 'kurang' && (
        <>
          <line x1="25" y1="42" x2="35" y2="44" stroke="#16192C" strokeWidth="3" strokeLinecap="round" />
          <line x1="55" y1="42" x2="45" y2="44" stroke="#16192C" strokeWidth="3" strokeLinecap="round" />
          <path d="M35 53C38 49 42 49 45 53" stroke="#16192C" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}

      {mood === 'sedih' && (
        <>
          <circle cx="30" cy="43" r="3.2" fill="#16192C" />
          <circle cx="50" cy="43" r="3.2" fill="#16192C" />
          <path d="M27 48C25.5 52 29 53 27 48Z" fill="#2563EB" stroke="#2563EB" strokeWidth="1.5" />
          <path d="M53 48C51.5 52 55 53 53 48Z" fill="#2563EB" stroke="#2563EB" strokeWidth="1.5" />
          <path d="M35 54C38 50 42 50 45 54" stroke="#16192C" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};
