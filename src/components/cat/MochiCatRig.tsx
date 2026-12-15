import React from 'react';
import { CatStage, MoodId } from '../../config/siteConfig';

interface MochiCatRigProps {
  stage?: CatStage;
  variant?: 'evolution' | 'sulking';
  className?: string;
  size?: number;
}

/**
 * Multi-part animated SVG Chibi Cat ("Mochi") with 6 distinct evolution stages
 * plus an anti-abandonment "ngambek" (sulking under raincloud) state.
 */
export const MochiCatRig: React.FC<MochiCatRigProps> = ({
  stage = 6,
  variant = 'evolution',
  className = '',
  size = 220,
}) => {
  if (variant === 'sulking') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`select-none ${className}`}
        role="img"
        aria-label="Mochi kucing chibi sedang ngambek di bawah awan hujan"
      >
        {/* Ground shadow */}
        <ellipse cx="120" cy="212" rx="58" ry="11" fill="#E9D6C8" opacity="0.7" />

        {/* Animated Raincloud */}
        <g className="cat-bob">
          <path
            d="M78 52C68 52 61 44.5 61 36C61 28 67 21.5 75.5 21C79 12 88 6 99 6C110 6 119 12.5 122 21.5C124.5 20.5 127.5 20 130.5 20C141 20 149.5 27.5 150.5 37.5C157 38.5 162 43.8 162 50C162 57 156 62 148.5 62H81C74 62 70 57 78 52Z"
            fill="#92B4E8"
            stroke="#4A352F"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M84 30C87 22 94 18 102 18"
            stroke="#C7DCFA"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* Falling Raindrops */}
        <g stroke="#5E84C2" strokeWidth="3.5" strokeLinecap="round">
          <line x1="86" y1="68" x2="82" y2="82" className="cat-rain-1" />
          <line x1="112" y1="70" x2="108" y2="84" className="cat-rain-2" />
          <line x1="138" y1="68" x2="134" y2="82" className="cat-rain-3" />
          <line x1="99" y1="78" x2="95" y2="90" className="cat-rain-3" />
          <line x1="126" y1="76" x2="122" y2="88" className="cat-rain-1" />
        </g>

        {/* Curled Tail */}
        <path
          d="M160 185C184 186 192 169 180 158C172 151 163 158 164 166"
          stroke="#FFFDF9"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M160 185C184 186 192 169 180 158C172 151 163 158 164 166"
          stroke="#4A352F"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Chubby Body sitting & sulking */}
        <path
          d="M78 162C74 195 88 208 120 208C152 208 166 195 162 162C159 144 146 136 120 136C94 136 81 144 78 162Z"
          fill="#FFFDF9"
          stroke="#4A352F"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Belly patch */}
        <ellipse cx="120" cy="182" rx="22" ry="17" fill="#FFE7D6" />

        {/* Crossed / folded grumpy paws */}
        <ellipse cx="104" cy="172" rx="13" ry="9" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.5" />
        <ellipse cx="136" cy="172" rx="13" ry="9" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.5" />

        {/* Head with drooping ears */}
        <g>
          {/* Drooping Left Ear */}
          <path
            d="M74 114L50 112L66 135Z"
            fill="#FFFDF9"
            stroke="#4A352F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M70 117L57 116L66 129Z" fill="#FFB8C6" />
          {/* Drooping Right Ear */}
          <path
            d="M166 114L190 112L174 135Z"
            fill="#FFFDF9"
            stroke="#4A352F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M170 117L183 116L174 129Z" fill="#FFB8C6" />

          {/* Main Head */}
          <ellipse cx="120" cy="130" rx="50" ry="42" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" />
          {/* Tabby forehead stripes */}
          <path d="M112 91V101M120 89V103M128 91V101" stroke="#F0A875" strokeWidth="4" strokeLinecap="round" />

          {/* Puffed Sulky Cheeks */}
          <ellipse cx="86" cy="142" rx="10" ry="6.5" fill="#FFB8C6" opacity="0.85" />
          <ellipse cx="154" cy="142" rx="10" ry="6.5" fill="#FFB8C6" opacity="0.85" />

          {/* Grumpy / Pouty Eyes (> <) */}
          <path d="M94 126L107 132L94 137" stroke="#4A352F" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M146 126L133 132L146 137" stroke="#4A352F" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Tiny triangle nose + pouty mouth */}
          <path d="M116.5 137L120 140.5L123.5 137Z" fill="#E8849B" />
          <path d="M111 148C115 143 125 143 129 148" stroke="#4A352F" strokeWidth="3.2" strokeLinecap="round" />

          {/* Whiskers */}
          <path d="M77 135L64 133M77 143L65 146" stroke="#4A352F" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M163 135L176 133M163 143L175 146" stroke="#4A352F" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Little anger/hmph puff */}
        <path
          d="M174 96C180 91 188 94 186 101C185 104 180 105 178 102"
          stroke="#C84B6B"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  /* =========================================================================
   * LEVEL 1: MOCHI SLEEPING COZILY IN A CARDBOARD BOX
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
        aria-label="Mochi Level 1 - Tidur di dalam kardus Habbies"
      >
        <ellipse cx="120" cy="212" rx="68" ry="12" fill="#E9D6C8" opacity="0.7" />

        {/* Floating Zzz */}
        <text x="166" y="76" fill="#C84B6B" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="22" className="cat-zzz-1">
          z
        </text>
        <text x="182" y="56" fill="#E9AE42" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="16" className="cat-zzz-2">
          Z
        </text>

        <g className="cat-box-rock">
          {/* Box Back Rim */}
          <rect x="52" y="120" width="136" height="24" rx="6" fill="#C99363" stroke="#4A352F" strokeWidth="4" />

          {/* Peeking Sleeping Cat Head */}
          <g>
            {/* Ears */}
            <path d="M84 96L77 65L104 82Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" strokeLinejoin="round" />
            <path d="M86 90L82 73L98 83Z" fill="#FFB8C6" />
            <path d="M156 96L163 65L136 82Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" strokeLinejoin="round" />
            <path d="M154 90L158 73L142 83Z" fill="#FFB8C6" />

            {/* Head */}
            <ellipse cx="120" cy="112" rx="44" ry="36" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" />
            <path d="M113 78V87M120 76V89M127 78V87" stroke="#F0A875" strokeWidth="3.8" strokeLinecap="round" />

            {/* Sleeping closed eyes (u u) */}
            <path d="M95 110C99 116 107 116 110 110" stroke="#4A352F" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M130 110C134 116 142 116 145 110" stroke="#4A352F" strokeWidth="3.5" strokeLinecap="round" />

            {/* Cheeks */}
            <ellipse cx="90" cy="119" rx="7.5" ry="4.5" fill="#FFB8C6" opacity="0.8" />
            <ellipse cx="150" cy="119" rx="7.5" ry="4.5" fill="#FFB8C6" opacity="0.8" />

            {/* Nose + tiny smile */}
            <path d="M117 116L120 119L123 116Z" fill="#E8849B" />
            <path d="M115 123C117 125.5 120 125.5 120 122.5C120 125.5 123 125.5 125 123" stroke="#4A352F" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Tiny Paws resting on Box Rim */}
          <ellipse cx="92" cy="133" rx="12" ry="8" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.5" />
          <ellipse cx="148" cy="133" rx="12" ry="8" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.5" />

          {/* Cardboard Box Front */}
          <rect x="48" y="132" width="144" height="76" rx="14" fill="#E7B786" stroke="#4A352F" strokeWidth="4" />
          {/* Side flaps */}
          <path d="M48 132L32 146L48 158Z" fill="#D9A36F" stroke="#4A352F" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M192 132L208 146L192 158Z" fill="#D9A36F" stroke="#4A352F" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Cute box tape & paw stamp */}
          <rect x="106" y="132" width="28" height="16" rx="3" fill="#FFF1CC" stroke="#4A352F" strokeWidth="3" />
          <text
            x="120"
            y="180"
            textAnchor="middle"
            fill="#6E4A35"
            fontFamily="Fredoka, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="1.5"
          >
            HABBIES
          </text>
          <circle cx="120" cy="193" r="3" fill="#C84B6B" opacity="0.65" />
        </g>
      </svg>
    );
  }

  /* =========================================================================
   * LEVEL 2: CURIOUS KITTEN WITH YARN BALL
   * ========================================================================= */
  if (stage === 2) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`select-none ${className}`}
        role="img"
        aria-label="Mochi Level 2 - Kitten penasaran dengan bola benang"
      >
        <ellipse cx="120" cy="212" rx="64" ry="11" fill="#E9D6C8" opacity="0.7" />

        {/* Cute Pink Yarn Ball beside Mochi */}
        <g>
          <path d="M168 198C184 205 198 199 205 207" stroke="#C84B6B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="176" cy="190" r="18" fill="#FAD4DF" stroke="#4A352F" strokeWidth="3.5" />
          <path d="M164 182C172 186 180 186 189 181M161 192C172 195 182 195 192 191M170 174C172 184 176 196 183 205" stroke="#C84B6B" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        <g className="cat-bob">
          {/* Small tail */}
          <path d="M150 184C165 182 172 169 164 160" stroke="#FFFDF9" strokeWidth="11" strokeLinecap="round" />
          <path d="M150 184C165 182 172 169 164 160" stroke="#4A352F" strokeWidth="3.5" strokeLinecap="round" fill="none" />

          {/* Tiny Chibi Kitten Body */}
          <path
            d="M84 162C80 194 92 206 116 206C140 206 152 194 148 162C145 146 135 140 116 140C97 140 87 146 84 162Z"
            fill="#FFFDF9"
            stroke="#4A352F"
            strokeWidth="4"
          />
          <ellipse cx="116" cy="180" rx="18" ry="15" fill="#FFE7D6" />
          <ellipse cx="98" cy="199" rx="11" ry="8" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.5" />
          <ellipse cx="134" cy="199" rx="11" ry="8" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.5" />

          {/* Kitten Head */}
          <g className="cat-ear-l">
            <path d="M77 95L68 58L102 78Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" strokeLinejoin="round" />
            <path d="M80 88L75 68L95 80Z" fill="#FFB8C6" />
          </g>
          <g className="cat-ear-r">
            <path d="M155 95L164 58L130 78Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" strokeLinejoin="round" />
            <path d="M152 88L157 68L137 80Z" fill="#FFB8C6" />
          </g>

          <ellipse cx="116" cy="112" rx="48" ry="41" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" />
          <path d="M108 73V83M116 71V85M124 73V83" stroke="#F0A875" strokeWidth="4" strokeLinecap="round" />

          {/* Wide Sparkling Curious Eyes */}
          <g className="cat-blink">
            <circle cx="96" cy="112" r="8.5" fill="#4A352F" />
            <circle cx="93" cy="109" r="3" fill="#FFFFFF" />
            <circle cx="99" cy="115" r="1.5" fill="#FFFFFF" />
            <circle cx="136" cy="112" r="8.5" fill="#4A352F" />
            <circle cx="133" cy="109" r="3" fill="#FFFFFF" />
            <circle cx="139" cy="115" r="1.5" fill="#FFFFFF" />
          </g>

          <ellipse cx="83" cy="123" rx="8.5" ry="5" fill="#FFB8C6" opacity="0.85" />
          <ellipse cx="149" cy="123" rx="8.5" ry="5" fill="#FFB8C6" opacity="0.85" />

          {/* Cute O mouth ("ooh!") */}
          <path d="M113 119L116 122.5L119 119Z" fill="#E8849B" />
          <ellipse cx="116" cy="129" rx="4.5" ry="5.5" fill="#C84B6B" stroke="#4A352F" strokeWidth="2.5" />

          {/* Whiskers */}
          <path d="M72 117L58 114M72 125L59 128" stroke="#4A352F" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M160 117L174 114M160 125L173 128" stroke="#4A352F" strokeWidth="2.6" strokeLinecap="round" />
        </g>

        {/* Curiosity sparkle */}
        <path d="M180 68L183 76L191 79L183 82L180 90L177 82L169 79L177 76Z" fill="#E9AE42" className="cat-sparkle" />
      </svg>
    );
  }

  /* =========================================================================
   * LEVELS 3, 4, 5, 6: FULL STANDING/SITTING EVOLVING CHIBI MOCHI
   * ========================================================================= */
  const hasRibbon = stage >= 4;
  const hasCape = stage >= 5;
  const hasCrown = stage === 6;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      role="img"
      aria-label={`Mochi kucing chibi Level ${stage}`}
    >
      {/* Royal Halo for Level 5–6 */}
      {stage >= 5 && (
        <circle
          cx="120"
          cy="126"
          r={hasCrown ? 92 : 82}
          fill={hasCrown ? '#FFF0C4' : '#FFE7D6'}
          opacity="0.55"
        />
      )}

      {/* Ground shadow */}
      <ellipse cx="120" cy="215" rx="56" ry="10" fill="#E9D6C8" opacity="0.7" />

      <g className={hasCape ? 'cat-float' : 'cat-bob'}>
        {/* Swinging Striped Tail */}
        <g className="cat-tail">
          <path
            d="M158 175C186 172 198 148 188 130C182 119 169 122 169 133"
            stroke="#FFFDF9"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d="M158 175C186 172 198 148 188 130C182 119 169 122 169 133"
            stroke="#4A352F"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Orange tabby tail tip stripes */}
          <path d="M181 146L190 144M183 135L190 132" stroke="#F0A875" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Star Cape (Level 5 & 6) */}
        {hasCape && (
          <path
            d="M78 144C58 162 54 188 64 202C84 208 156 208 176 202C186 188 182 162 162 144Z"
            fill={hasCrown ? '#C84B6B' : '#92B4E8'}
            stroke="#4A352F"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}

        {/* Chibi Cat Body */}
        <path
          d="M81 154C77 190 90 206 120 206C150 206 163 190 159 154C156 138 144 130 120 130C96 130 84 138 81 154Z"
          fill="#FFFDF9"
          stroke="#4A352F"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Belly Cream Patch */}
        <ellipse cx="120" cy="176" rx="22" ry="19" fill="#FFE7D6" />

        {/* Feet */}
        <ellipse cx="99" cy="202" rx="13" ry="9" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.8" />
        <ellipse cx="141" cy="202" rx="13" ry="9" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3.8" />

        {/* Left Paw */}
        <ellipse
          cx="82"
          cy="160"
          rx="11"
          ry="14"
          transform="rotate(20 82 160)"
          fill="#FFFDF9"
          stroke="#4A352F"
          strokeWidth="3.8"
        />

        {/* Right Paw (Waving from Level 4+) */}
        <g className={stage >= 4 ? 'cat-paw-wave' : ''}>
          <ellipse
            cx={stage >= 4 ? 163 : 158}
            cy={stage >= 4 ? 148 : 160}
            rx="11"
            ry="14"
            transform={stage >= 4 ? 'rotate(-36 163 148)' : 'rotate(-20 158 160)'}
            fill="#FFFDF9"
            stroke="#4A352F"
            strokeWidth="3.8"
          />
          {stage >= 4 && (
            <circle cx="164" cy="145" r="3.5" fill="#FFB8C6" />
          )}
        </g>

        {/* Collar & Bell (Level 3+) */}
        <path
          d="M88 139C102 148 138 148 152 139"
          stroke={hasCrown ? '#E9AE42' : hasRibbon ? '#C84B6B' : '#6AB894'}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M88 139C102 148 138 148 152 139"
          stroke="#4A352F"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Golden Bell */}
        <circle cx="120" cy="150" r="8.5" fill="#F4C753" stroke="#4A352F" strokeWidth="3.2" />
        <circle cx="120" cy="151" r="2.2" fill="#4A352F" />
        <line x1="115" y1="151" x2="125" y2="151" stroke="#4A352F" strokeWidth="2" />

        {/* Ears */}
        <g className="cat-ear-l">
          <path d="M78 88L68 48L104 70Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" strokeLinejoin="round" />
          <path d="M81 82L75 59L97 72Z" fill="#FFB8C6" />
        </g>
        <g className="cat-ear-r">
          <path d="M162 88L172 48L136 70Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" strokeLinejoin="round" />
          <path d="M159 82L165 59L143 72Z" fill="#FFB8C6" />
        </g>

        {/* Cute Bow / Ribbon on Right Ear (Level 4 & 5) */}
        {hasRibbon && !hasCrown && (
          <g transform="translate(152, 62) rotate(18)">
            <path d="M0 0L-14 -8L-12 8Z" fill="#C84B6B" stroke="#4A352F" strokeWidth="3" strokeLinejoin="round" />
            <path d="M0 0L14 -8L12 8Z" fill="#C84B6B" stroke="#4A352F" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="0" cy="0" r="5" fill="#FFD1B8" stroke="#4A352F" strokeWidth="3" />
          </g>
        )}

        {/* Golden Royal Crown (Level 6) */}
        {hasCrown && (
          <g transform="translate(120, 46)">
            <path
              d="M-26 18L-30 -6L-11 6L0 -14L11 6L30 -6L26 18Z"
              fill="#F6C84C"
              stroke="#4A352F"
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="8" r="4.5" fill="#C84B6B" stroke="#4A352F" strokeWidth="2.2" />
            <circle cx="-15" cy="10" r="3" fill="#6AB894" />
            <circle cx="15" cy="10" r="3" fill="#92B4E8" />
          </g>
        )}

        {/* Head */}
        <ellipse cx="120" cy="104" rx="51" ry="42" fill="#FFFDF9" stroke="#4A352F" strokeWidth="4" />

        {/* Forehead Tabby Stripes */}
        <path d="M111 64V75M120 62V77M129 64V75" stroke="#F0A875" strokeWidth="4.2" strokeLinecap="round" />

        {/* Eyes */}
        {stage >= 5 ? (
          /* Happy beaming crescent eyes with sparkles for Level 5 & 6 */
          <g>
            <path d="M90 104C94 95 104 95 108 104" stroke="#4A352F" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M132 104C136 95 146 95 150 104" stroke="#4A352F" strokeWidth="4.2" strokeLinecap="round" />
          </g>
        ) : (
          /* Shiny kawaii eyes for Level 3 & 4 */
          <g className="cat-blink">
            <circle cx="99" cy="103" r="8" fill="#4A352F" />
            <circle cx="96" cy="100" r="2.8" fill="#FFFFFF" />
            <circle cx="102" cy="106" r="1.4" fill="#FFFFFF" />
            <circle cx="141" cy="103" r="8" fill="#4A352F" />
            <circle cx="138" cy="100" r="2.8" fill="#FFFFFF" />
            <circle cx="144" cy="106" r="1.4" fill="#FFFFFF" />
          </g>
        )}

        {/* Rosy Cheeks */}
        <ellipse cx="85" cy="114" rx="9" ry="5.5" fill="#FFB8C6" opacity="0.85" />
        <ellipse cx="155" cy="114" rx="9" ry="5.5" fill="#FFB8C6" opacity="0.85" />

        {/* Cute Cat Nose & :3 Smile */}
        <path d="M116.5 110L120 113.5L123.5 110Z" fill="#E8849B" />
        <path
          d="M110 117C113 122 120 121 120 115C120 121 127 122 130 117"
          stroke="#4A352F"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Whiskers */}
        <path d="M74 108L59 105M74 116L60 119" stroke="#4A352F" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M166 108L181 105M166 116L180 119" stroke="#4A352F" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Sparkles for Level 4+ */}
      {stage >= 4 && (
        <g>
          <path
            d="M44 74L48 84L58 88L48 92L44 102L40 92L30 88L40 84Z"
            fill="#E9AE42"
            className="cat-sparkle"
          />
          <path
            d="M196 64L199 72L207 75L199 78L196 86L193 78L185 75L193 72Z"
            fill="#C84B6B"
            className="cat-sparkle"
          />
        </g>
      )}
      {stage >= 5 && (
        <path
          d="M196 154L199 161L206 164L199 167L196 174L193 167L186 164L193 161Z"
          fill="#E9AE42"
          className="cat-sparkle"
        />
      )}
    </svg>
  );
};

interface MochiMoodFaceProps {
  mood: MoodId;
  size?: number;
  className?: string;
}

/**
 * Compact Chibi Cat Mood Head SVG used in orbiting Hero bubbles, Mini Demo, and Mood Calendar.
 */
export const MochiMoodFace: React.FC<MochiMoodFaceProps> = ({
  mood,
  size = 56,
  className = '',
}) => {
  const bgMap: Record<MoodId, string> = {
    'luar-biasa': '#FFF4D4',
    senang: '#E4F6EC',
    biasa: '#EAF2FF',
    kurang: '#FFEDE4',
    sedih: '#FCE8EF',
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
      aria-label={`Ekspresi Mochi ${mood}`}
    >
      <circle cx="40" cy="40" r="37" fill={bgMap[mood]} stroke="#4A352F" strokeWidth="3" />
      {/* Ears */}
      <path d="M20 32L17 15L32 23Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3" strokeLinejoin="round" />
      <path d="M22 27L20 19L29 24Z" fill="#FFB8C6" />
      <path d="M60 32L63 15L48 23Z" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3" strokeLinejoin="round" />
      <path d="M58 27L60 19L51 24Z" fill="#FFB8C6" />

      {/* Face */}
      <ellipse cx="40" cy="44" rx="24" ry="20" fill="#FFFDF9" stroke="#4A352F" strokeWidth="3" />
      <path d="M36 25V30M40 24V31M44 25V30" stroke="#F0A875" strokeWidth="2.8" strokeLinecap="round" />

      {/* Cheeks */}
      <ellipse cx="24" cy="48" rx="4.2" ry="2.5" fill="#FFB8C6" opacity="0.85" />
      <ellipse cx="56" cy="48" rx="4.2" ry="2.5" fill="#FFB8C6" opacity="0.85" />

      {/* Eyes + Mouth by Mood */}
      {mood === 'luar-biasa' && (
        <>
          <path d="M29 38L31 42L35 44L31 46L29 50L27 46L23 44L27 42Z" fill="#E9AE42" />
          <path d="M51 38L53 42L57 44L53 46L51 50L49 46L45 44L49 42Z" fill="#E9AE42" />
          <path d="M34 51C36 56 44 56 46 51Z" fill="#C84B6B" stroke="#4A352F" strokeWidth="2.2" strokeLinejoin="round" />
        </>
      )}

      {mood === 'senang' && (
        <>
          <path d="M26 44C28 39 33 39 35 44" stroke="#4A352F" strokeWidth="3" strokeLinecap="round" />
          <path d="M45 44C47 39 52 39 54 44" stroke="#4A352F" strokeWidth="3" strokeLinecap="round" />
          <path d="M35 50C37 53 40 52 40 49C40 52 43 53 45 50" stroke="#4A352F" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}

      {mood === 'biasa' && (
        <>
          <circle cx="30" cy="43" r="3.2" fill="#4A352F" />
          <circle cx="50" cy="43" r="3.2" fill="#4A352F" />
          <line x1="36" y1="51" x2="44" y2="51" stroke="#4A352F" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}

      {mood === 'kurang' && (
        <>
          <line x1="26" y1="43" x2="34" y2="43" stroke="#4A352F" strokeWidth="3" strokeLinecap="round" />
          <line x1="46" y1="43" x2="54" y2="43" stroke="#4A352F" strokeWidth="3" strokeLinecap="round" />
          <path d="M35 53C38 50 42 50 45 53" stroke="#4A352F" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}

      {mood === 'sedih' && (
        <>
          <path d="M26 45C28 41 32 41 34 45" stroke="#4A352F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M46 45C48 41 52 41 54 45" stroke="#4A352F" strokeWidth="2.8" strokeLinecap="round" />
          {/* Little tears */}
          <path d="M27 49C25.5 52 28.5 53 27 49Z" fill="#5E84C2" stroke="#5E84C2" strokeWidth="1.5" />
          <path d="M53 49C51.5 52 54.5 53 53 49Z" fill="#5E84C2" stroke="#5E84C2" strokeWidth="1.5" />
          <path d="M35 54C38 50 42 50 45 54" stroke="#4A352F" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};
