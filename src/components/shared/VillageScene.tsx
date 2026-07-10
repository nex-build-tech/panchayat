import React from 'react';
import Svg, {
  Rect, Path, Circle, Polygon, Ellipse, G,
  Defs, LinearGradient as SvgGradient, Stop,
} from 'react-native-svg';

interface Props {
  width: number;
  height: number;
  isDark?: boolean;
  village?: string; // English village name for scene selection
}

export function VillageScene({ width: W, height: H, isDark = false, village }: Props) {
  if (village === 'Nerle')       return <NerleScene W={W} H={H} isDark={isDark} />;
  if (village === 'Kole')        return <KoleScene W={W} H={H} isDark={isDark} />;
  if (village === 'Yewalewadi')  return <YewalewadiBlueTealScene W={W} H={H} isDark={isDark} />;
  return <DefaultScene W={W} H={H} isDark={isDark} />;
}

// ─────────────────────────────────────────────────────────────────────────────
// Default scene — paddy fields, terracotta houses, bullock cart
// ─────────────────────────────────────────────────────────────────────────────
function DefaultScene({ W, H, isDark }: { W: number; H: number; isDark: boolean }) {
  const VW = 400; const VH = 220;

  if (isDark) {
    return (
      <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
        <Defs>
          <SvgGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#0a0e1a" />
            <Stop offset="1" stopColor="#1a2040" />
          </SvgGradient>
        </Defs>
        <Rect x="0" y="0" width={VW} height={VH} fill="url(#nightSky)" />
        <Circle cx="330" cy="38" r="18" fill="#FFF9C4" opacity="0.9" />
        <Circle cx="342" cy="34" r="16" fill="#1a2040" />
        {[[50,25],[90,15],[150,30],[200,12],[260,28],[310,18],[370,35],[40,55],[120,48],[175,60],[240,45],[280,55],[350,50]].map(([x,y],i) => (
          <Circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.5 : 1} fill="#fff" opacity={i % 2 === 0 ? 0.9 : 0.6} />
        ))}
        <Path d={`M0,140 Q60,100 120,125 Q180,100 240,120 Q300,95 360,115 Q380,110 400,118 L400,${VH} L0,${VH} Z`} fill="#0d1520" />
        <Path d={`M0,160 Q80,135 160,150 Q220,140 280,155 Q340,142 400,150 L400,${VH} L0,${VH} Z`} fill="#111a28" />
        <Rect x="0" y="175" width={VW} height={VH - 175} fill="#0a1218" />
        <Rect x="55" y="148" width="6" height="28" fill="#0a0e1a" />
        <Ellipse cx="58" cy="142" rx="16" ry="14" fill="#0a0e1a" />
        <Rect x="170" y="143" width="5" height="22" fill="#0a0e1a" />
        <Ellipse cx="172" cy="136" rx="14" ry="13" fill="#0a0e1a" />
        <Rect x="280" y="152" width="38" height="28" fill="#0d1520" />
        <Polygon points="276,152 299,136 322,152" fill="#0a0e1a" />
        <Rect x="286" y="160" width="9" height="8" fill="#FFD54F" opacity="0.7" />
        <Rect x="305" y="160" width="9" height="8" fill="#FFB300" opacity="0.5" />
        <Circle cx="340" cy="162" r="8" fill="#FFD54F" opacity="0.25" />
        <Circle cx="340" cy="162" r="3" fill="#FFD54F" opacity="0.8" />
        <Rect x="339" y="162" width="2" height="18" fill="#546E7A" opacity="0.7" />
      </Svg>
    );
  }

  return (
    <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
      <Defs>
        <SvgGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#B3E5FC" />
          <Stop offset="0.5" stopColor="#FFF9C4" />
          <Stop offset="1" stopColor="#FFE0B2" />
        </SvgGradient>
      </Defs>
      <Rect x="0" y="0" width={VW} height={VH} fill="url(#sky)" />
      <Circle cx="340" cy="88" r="42" fill="#FFD54F" opacity="0.2" />
      <Circle cx="340" cy="88" r="26" fill="#FFCA28" opacity="0.35" />
      <Circle cx="340" cy="88" r="16" fill="#FFB300" opacity="0.9" />
      <Circle cx="340" cy="88" r="10" fill="#FFF9C4" opacity="1" />
      <G opacity="0.85">
        <Ellipse cx="80" cy="52" rx="38" ry="16" fill="#fff" />
        <Ellipse cx="60" cy="58" rx="24" ry="13" fill="#fff" />
        <Ellipse cx="108" cy="57" rx="22" ry="12" fill="#fff" />
      </G>
      <G opacity="0.7">
        <Ellipse cx="230" cy="40" rx="30" ry="12" fill="#fff" />
        <Ellipse cx="214" cy="45" rx="18" ry="10" fill="#fff" />
        <Ellipse cx="252" cy="44" rx="17" ry="10" fill="#fff" />
      </G>
      <Path d="M0,140 Q40,110 90,125 Q140,100 200,118 Q255,98 310,116 Q355,105 400,118 L400,220 L0,220 Z" fill="#A5D6A7" opacity="0.8" />
      <Path d="M0,158 Q50,138 110,148 Q170,136 230,150 Q285,138 340,150 Q370,145 400,150 L400,220 L0,220 Z" fill="#66BB6A" />
      <Rect x="0" y="172" width={VW} height={VH - 172} fill="#4CAF50" />
      <Rect x="10" y="178" width="130" height="9"  rx="2" fill="#388E3C" opacity="0.55" />
      <Rect x="10" y="190" width="130" height="9"  rx="2" fill="#2E7D32" opacity="0.45" />
      <Rect x="10" y="202" width="130" height="9"  rx="2" fill="#388E3C" opacity="0.55" />
      <Rect x="155" y="180" width="100" height="8" rx="2" fill="#2E7D32" opacity="0.4" />
      <Rect x="155" y="192" width="100" height="8" rx="2" fill="#388E3C" opacity="0.5" />
      <Rect x="270" y="182" width="120" height="8" rx="2" fill="#388E3C" opacity="0.45" />
      <Rect x="270" y="194" width="120" height="8" rx="2" fill="#2E7D32" opacity="0.4" />
      <Path d="M185,220 Q188,205 183,190 Q180,178 182,170" stroke="#D7CCC8" strokeWidth="14" fill="none" opacity="0.65" />
      <Rect x="52" y="152" width="46" height="32" rx="2" fill="#FFF8E1" />
      <Polygon points="46,152 75,134 104,152" fill="#BF360C" />
      <Rect x="70" y="167" width="12" height="17" rx="2" fill="#6D4C41" />
      <Rect x="55" y="158" width="12" height="10" rx="1" fill="#B3E5FC" opacity="0.9" />
      <Rect x="87" y="158" width="12" height="10" rx="1" fill="#B3E5FC" opacity="0.9" />
      <Rect x="86" y="127" width="8" height="16" fill="#8D6E63" />
      <Rect x="136" y="155" width="40" height="28" rx="2" fill="#FAFAFA" />
      <Polygon points="130,155 156,139 182,155" fill="#D84315" />
      <Rect x="148" y="168" width="11" height="15" rx="2" fill="#5D4037" />
      <Rect x="138" y="160" width="10" height="9"  rx="1" fill="#B3E5FC" opacity="0.85" />
      <Rect x="170" y="160" width="10" height="9"  rx="1" fill="#B3E5FC" opacity="0.85" />
      <Rect x="285" y="150" width="48" height="32" rx="2" fill="#FFF3E0" />
      <Polygon points="279,150 309,132 339,150" fill="#E64A19" />
      <Rect x="303" y="164" width="12" height="18" rx="2" fill="#4E342E" />
      <Rect x="288" y="156" width="11" height="10" rx="1" fill="#B3E5FC" opacity="0.85" />
      <Rect x="320" y="156" width="11" height="10" rx="1" fill="#B3E5FC" opacity="0.85" />
      <Rect x="316" y="138" width="7" height="14" fill="#795548" />
      <Rect x="27" y="150" width="7" height="32" fill="#6D4C41" />
      <Ellipse cx="30" cy="142" rx="18" ry="15" fill="#1B5E20" />
      <Ellipse cx="22" cy="148" rx="10" ry="9"  fill="#2E7D32" />
      <Ellipse cx="40" cy="147" rx="10" ry="9"  fill="#2E7D32" />
      <Path d="M218,182 Q222,160 220,140 Q219,125 222,110" stroke="#8D6E63" strokeWidth="5" fill="none" strokeLinecap="round" />
      <Path d="M222,110 Q200,96 188,100" stroke="#2E7D32" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Path d="M222,110 Q244,96 256,101" stroke="#388E3C" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Path d="M222,110 Q218,92 220,80"  stroke="#1B5E20" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Rect x="257" y="150" width="6" height="32" fill="#795548" />
      <Ellipse cx="260" cy="141" rx="16" ry="14" fill="#33691E" />
      <Ellipse cx="252" cy="147" rx="9"  ry="8"  fill="#558B2F" />
      <Ellipse cx="270" cy="146" rx="9"  ry="8"  fill="#558B2F" />
      <Rect x="368" y="148" width="6" height="28" fill="#6D4C41" />
      <Ellipse cx="371" cy="140" rx="15" ry="13" fill="#2E7D32" />
      <G opacity="0.9">
        <Rect x="108" y="175" width="32" height="15" rx="2" fill="#A1887F" />
        <Circle cx="114" cy="191" r="7" fill="none" stroke="#6D4C41" strokeWidth="3" />
        <Circle cx="134" cy="191" r="7" fill="none" stroke="#6D4C41" strokeWidth="3" />
        <Circle cx="114" cy="191" r="2" fill="#6D4C41" />
        <Circle cx="134" cy="191" r="2" fill="#6D4C41" />
        <Rect x="88" y="179" width="22" height="3" rx="1" fill="#8D6E63" />
        <Ellipse cx="80" cy="180" rx="14" ry="8" fill="#8D6E63" />
        <Ellipse cx="92" cy="178" rx="6"  ry="5" fill="#795548" />
      </G>
      <Path d="M145,68 Q148,63 151,68" stroke="#546E7A" strokeWidth="1.8" fill="none" />
      <Path d="M155,60 Q158,55 161,60" stroke="#546E7A" strokeWidth="1.8" fill="none" />
      <Path d="M165,72 Q168,67 171,72" stroke="#546E7A" strokeWidth="1.5" fill="none" />
      <Rect x="372" y="170" width="22" height="16" rx="2" fill="#BCAAA4" />
      <Ellipse cx="383" cy="170" rx="12" ry="5" fill="#90A4AE" />
      <Rect x="380" y="158" width="3" height="15" fill="#78909C" />
      <Rect x="375" y="157" width="16" height="3" rx="1" fill="#78909C" />
      <Rect x="339" y="120" width="2" height="18" fill="#78909C" />
      <Polygon points="341,120 352,124 341,128" fill="#FF9800" opacity="0.9" />
    </Svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Nerle scene — sugarcane fields, flat river plains, Valva taluka
// ─────────────────────────────────────────────────────────────────────────────
function NerleScene({ W, H, isDark }: { W: number; H: number; isDark: boolean }) {
  const VW = 400; const VH = 220;

  if (isDark) {
    return (
      <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
        <Defs>
          <SvgGradient id="nNightSky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#071008" />
            <Stop offset="1" stopColor="#0c2100" />
          </SvgGradient>
        </Defs>
        <Rect x="0" y="0" width={VW} height={VH} fill="url(#nNightSky)" />
        <Circle cx="310" cy="35" r="17" fill="#FFF9C4" opacity="0.85" />
        <Circle cx="322" cy="31" r="15" fill="#0c2100" />
        {[[40,20],[80,12],[130,25],[190,10],[250,22],[300,15],[360,30],[50,48],[115,42],[180,55],[240,40],[290,52],[355,45]].map(([x,y],i) => (
          <Circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.5 : 1} fill="#e8ffe8" opacity={i % 2 === 0 ? 0.8 : 0.5} />
        ))}
        {/* Flat horizon — Valva plains */}
        <Path d="M0,152 Q100,148 200,152 Q300,148 400,152 L400,220 L0,220 Z" fill="#081505" />
        <Rect x="0" y="168" width={VW} height={VH - 168} fill="#050e03" />
        {/* Sugarcane silhouettes */}
        {[18,30,44,58,72,86,102,118,134,150,166,182,198,214,232,248,266,282,300,318,336,354,372,390].map((x,i) => (
          <G key={i}>
            <Rect x={x} y={152 - 36 - (i % 3) * 6} width="3" height={38 + (i % 3) * 6} fill="#0d2206" />
            <Ellipse cx={x + 1.5} cy={152 - 38 - (i % 3) * 6} rx="3.5" ry="5" fill="#0a1c04" />
          </G>
        ))}
        {/* House */}
        <Rect x="270" y="148" width="44" height="24" fill="#0a1a07" />
        <Polygon points="264,148 292,133 320,148" fill="#071005" />
        <Rect x="278" y="155" width="8" height="7" fill="#FFD54F" opacity="0.6" />
        <Rect x="300" y="155" width="8" height="7" fill="#FFB300" opacity="0.4" />
        {/* Water channel glow */}
        <Path d="M0,185 Q100,182 200,186 Q300,182 400,185" stroke="#1a3a1a" strokeWidth="5" fill="none" opacity="0.8" />
      </Svg>
    );
  }

  return (
    <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
      <Defs>
        <SvgGradient id="nSky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#81D4FA" />
          <Stop offset="0.6" stopColor="#C8E6C9" />
          <Stop offset="1" stopColor="#F9FBE7" />
        </SvgGradient>
        <SvgGradient id="nGround" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#558B2F" />
          <Stop offset="1" stopColor="#33691E" />
        </SvgGradient>
      </Defs>

      {/* Sky */}
      <Rect x="0" y="0" width={VW} height={VH} fill="url(#nSky)" />

      {/* Sun */}
      <Circle cx="360" cy="55" r="36" fill="#FFF59D" opacity="0.25" />
      <Circle cx="360" cy="55" r="22" fill="#FFEE58" opacity="0.4" />
      <Circle cx="360" cy="55" r="14" fill="#FFD600" opacity="0.95" />

      {/* Clouds */}
      <G opacity="0.8">
        <Ellipse cx="100" cy="48" rx="42" ry="16" fill="#fff" />
        <Ellipse cx="76"  cy="54" rx="26" ry="14" fill="#fff" />
        <Ellipse cx="130" cy="53" rx="24" ry="13" fill="#fff" />
      </G>
      <G opacity="0.65">
        <Ellipse cx="255" cy="36" rx="32" ry="12" fill="#fff" />
        <Ellipse cx="237" cy="41" rx="20" ry="10" fill="#fff" />
        <Ellipse cx="278" cy="40" rx="18" ry="10" fill="#fff" />
      </G>

      {/* Flat horizon — Deccan plains */}
      <Path d="M0,148 Q100,144 200,148 Q300,144 400,148 L400,220 L0,220 Z" fill="#81C784" opacity="0.7" />

      {/* Sugarcane field — ground */}
      <Rect x="0" y="162" width={VW} height={VH - 162} fill="url(#nGround)" />

      {/* Sugarcane rows — tall vertical stalks in rows */}
      {[0, 1, 2].map(row => (
        <G key={row} opacity={1 - row * 0.18}>
          {Array.from({ length: 26 }).map((_, i) => {
            const x = 4 + i * 16;
            const baseY = 162 - row * 14;
            const h = 42 + (i % 4) * 5 + row * 12;
            const sw = 4 - row * 0.8;
            const green = row === 0 ? '#33691e' : row === 1 ? '#558b2f' : '#7cb342';
            return (
              <G key={i}>
                {/* Stalk */}
                <Rect x={x} y={baseY - h} width={sw} height={h} rx="1" fill={green} />
                {/* Node bands */}
                <Rect x={x} y={baseY - h * 0.35} width={sw} height="2" rx="1" fill="#1b5e20" opacity="0.5" />
                <Rect x={x} y={baseY - h * 0.65} width={sw} height="2" rx="1" fill="#1b5e20" opacity="0.5" />
                {/* Leaf tip */}
                <Path
                  d={`M${x + sw / 2},${baseY - h} Q${x + sw / 2 + 6},${baseY - h - 8} ${x + sw / 2 + 2},${baseY - h - 18}`}
                  stroke={green}
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </G>
            );
          })}
        </G>
      ))}

      {/* Water channel / canal */}
      <Path d="M0,192 Q100,188 200,192 Q300,188 400,192 L400,200 Q300,196 200,200 Q100,196 0,200 Z" fill="#29B6F6" opacity="0.55" />
      <Path d="M20,195 Q60,192 100,195" stroke="#81D4FA" strokeWidth="1.2" fill="none" opacity="0.6" />
      <Path d="M160,194 Q210,191 260,194" stroke="#81D4FA" strokeWidth="1.2" fill="none" opacity="0.6" />
      <Path d="M310,195 Q350,192 390,195" stroke="#81D4FA" strokeWidth="1.2" fill="none" opacity="0.6" />

      {/* Farmhouse */}
      <Rect x="44" y="148" width="48" height="30" rx="2" fill="#FFF9C4" />
      <Polygon points="38,148 68,130 98,148" fill="#BF360C" />
      <Rect x="62" y="162" width="12" height="16" rx="2" fill="#6D4C41" />
      <Rect x="47" y="154" width="12" height="10" rx="1" fill="#B3E5FC" opacity="0.9" />
      <Rect x="79" y="154" width="12" height="10" rx="1" fill="#B3E5FC" opacity="0.9" />
      <Rect x="82" y="126" width="7" height="12" fill="#8D6E63" />

      {/* Water pump / motor */}
      <Rect x="340" y="160" width="18" height="12" rx="3" fill="#607D8B" />
      <Rect x="345" y="156" width="8" height="6"  rx="1" fill="#455A64" />
      <Path d="M349,172 Q349,178 340,180" stroke="#78909C" strokeWidth="2" fill="none" />
      <Path d="M349,172 Q349,178 358,180" stroke="#78909C" strokeWidth="2" fill="none" />

      {/* Bullock cart in cane field */}
      <G opacity="0.85">
        <Rect x="200" y="170" width="30" height="14" rx="2" fill="#A1887F" />
        <Circle cx="206" cy="184" r="6" fill="none" stroke="#6D4C41" strokeWidth="3" />
        <Circle cx="224" cy="184" r="6" fill="none" stroke="#6D4C41" strokeWidth="3" />
        <Rect x="182" y="174" width="20" height="3" rx="1" fill="#8D6E63" />
        <Ellipse cx="175" cy="175" rx="12" ry="7" fill="#8D6E63" />
        <Ellipse cx="185" cy="173" rx="5" ry="4" fill="#795548" />
      </G>

      {/* Birds */}
      <Path d="M158,62 Q161,57 164,62" stroke="#546E7A" strokeWidth="1.8" fill="none" />
      <Path d="M170,54 Q173,49 176,54" stroke="#546E7A" strokeWidth="1.8" fill="none" />
      <Path d="M183,66 Q186,61 189,66" stroke="#607D8B" strokeWidth="1.5" fill="none" />

      {/* Flag */}
      <Rect x="378" y="128" width="2" height="18" fill="#78909C" />
      <Polygon points="380,128 391,132 380,136" fill="#FF9800" opacity="0.9" />
    </Svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Kole scene — grape vineyard, turmeric fields, Deccan plateau
// ─────────────────────────────────────────────────────────────────────────────
function KoleScene({ W, H, isDark }: { W: number; H: number; isDark: boolean }) {
  const VW = 400; const VH = 220;

  if (isDark) {
    return (
      <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
        <Defs>
          <SvgGradient id="kNightSky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#120008" />
            <Stop offset="1" stopColor="#1a0015" />
          </SvgGradient>
        </Defs>
        <Rect x="0" y="0" width={VW} height={VH} fill="url(#kNightSky)" />
        {/* Moon */}
        <Circle cx="340" cy="36" r="17" fill="#FFF9C4" opacity="0.9" />
        <Circle cx="352" cy="32" r="15" fill="#1a0015" />
        {/* Stars with warm tones */}
        {[[45,18],[88,12],[140,28],[198,8],[252,24],[308,14],[368,32],[38,52],[118,44],[172,58],[238,42],[285,54],[352,48]].map(([x,y],i) => (
          <Circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.5 : 1} fill="#ffe8f0" opacity={i % 2 === 0 ? 0.8 : 0.5} />
        ))}
        {/* Hills */}
        <Path d="M0,145 Q80,128 160,142 Q240,128 320,140 Q360,134 400,138 L400,220 L0,220 Z" fill="#180010" />
        <Rect x="0" y="165" width={VW} height={VH - 165} fill="#100008" />
        {/* Vineyard trellis silhouettes */}
        {[20,55,90,125,160,195,230,265,300,335,370].map((x, i) => (
          <G key={i}>
            <Rect x={x} y="148" width="2" height="22" fill="#260018" />
            <Rect x={x - 10} y="154" width="24" height="1.5" fill="#260018" />
            <Rect x={x - 10} y="160" width="24" height="1.5" fill="#1a0010" />
            {/* grape clusters */}
            {[0,1,2].map(j => (
              <Circle key={j} cx={x + (j-1) * 4} cy={157 + j * 3} r="2.5" fill="#4a0040" opacity="0.7" />
            ))}
          </G>
        ))}
        {/* House */}
        <Rect x="280" y="142" width="44" height="24" fill="#160010" />
        <Polygon points="274,142 302,126 330,142" fill="#0e0008" />
        <Rect x="288" y="150" width="8" height="7" fill="#FFD54F" opacity="0.5" />
        <Rect x="308" y="150" width="8" height="7" fill="#FFC107" opacity="0.4" />
      </Svg>
    );
  }

  return (
    <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
      <Defs>
        <SvgGradient id="kSky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#90CAF9" />
          <Stop offset="0.5" stopColor="#FFE0B2" />
          <Stop offset="1" stopColor="#FFF9C4" />
        </SvgGradient>
      </Defs>

      {/* Sky */}
      <Rect x="0" y="0" width={VW} height={VH} fill="url(#kSky)" />

      {/* Sun — warm Deccan afternoon */}
      <Circle cx="350" cy="60" r="38" fill="#FFEB3B" opacity="0.22" />
      <Circle cx="350" cy="60" r="24" fill="#FFC107" opacity="0.38" />
      <Circle cx="350" cy="60" r="15" fill="#FF8F00" opacity="0.9" />
      <Circle cx="350" cy="60" r="9"  fill="#FFF8E1" />

      {/* Clouds */}
      <G opacity="0.75">
        <Ellipse cx="90"  cy="46" rx="40" ry="15" fill="#fff" />
        <Ellipse cx="68"  cy="52" rx="25" ry="13" fill="#fff" />
        <Ellipse cx="118" cy="51" rx="22" ry="12" fill="#fff" />
      </G>

      {/* Flat Deccan plateau hills — very gentle */}
      <Path d="M0,145 Q100,138 200,144 Q300,138 400,144 L400,220 L0,220 Z" fill="#BCAAA4" opacity="0.55" />
      <Path d="M0,158 Q100,152 200,158 Q300,152 400,158 L400,220 L0,220 Z" fill="#D7CCC8" opacity="0.5" />

      {/* Turmeric field — ground (golden-yellow) */}
      <Rect x="0" y="168" width={VW} height={VH - 168} fill="#F57F17" opacity="0.35" />
      <Rect x="0" y="172" width={VW} height={VH - 172} fill="#8D6E63" opacity="0.3" />
      <Rect x="0" y="178" width={VW} height={VH - 178} fill="#6D4C41" opacity="0.4" />

      {/* Vineyard rows — horizontal trellis lines */}
      {[0, 1, 2, 3].map(row => (
        <G key={row}>
          {/* Trellis posts */}
          {[12, 52, 92, 132, 172, 212, 252, 292, 332, 372].map((x, i) => (
            <G key={i}>
              <Rect x={x} y={148 + row * 7} width="3" height={24 - row * 3} rx="1" fill="#4E342E" />
            </G>
          ))}
          {/* Horizontal wire */}
          <Rect x="12" y={152 + row * 7} width="376" height="1.5" rx="0.5" fill="#795548" opacity="0.7" />
          <Rect x="12" y={158 + row * 7} width="376" height="1.5" rx="0.5" fill="#6D4C41" opacity="0.5" />
          {/* Vine leaves */}
          {Array.from({ length: 20 }).map((_, i) => (
            <Ellipse key={i}
              cx={22 + i * 19}
              cy={150 + row * 7 + (i % 2) * 5}
              rx="7" ry="5"
              fill={i % 3 === 0 ? '#33691e' : '#558b2f'}
              opacity="0.75"
            />
          ))}
          {/* Grape clusters (purple) */}
          {Array.from({ length: 8 }).map((_, i) => (
            <G key={i}>
              <Circle cx={35 + i * 46} cy={155 + row * 7} r="4" fill="#7B1FA2" opacity="0.7" />
              <Circle cx={38 + i * 46} cy={159 + row * 7} r="3.5" fill="#880E4F" opacity="0.65" />
              <Circle cx={32 + i * 46} cy={159 + row * 7} r="3"   fill="#6A1B9A" opacity="0.6" />
            </G>
          ))}
        </G>
      ))}

      {/* Farmhouse */}
      <Rect x="50" y="148" width="50" height="30" rx="2" fill="#FFF3E0" />
      <Polygon points="44,148 75,130 106,148" fill="#E65100" />
      <Rect x="69" y="162" width="12" height="16" rx="2" fill="#4E342E" />
      <Rect x="53" y="154" width="13" height="10" rx="1" fill="#B3E5FC" opacity="0.85" />
      <Rect x="83" y="154" width="13" height="10" rx="1" fill="#B3E5FC" opacity="0.85" />
      <Rect x="90" y="126" width="7" height="14" fill="#8D6E63" />

      {/* Mango tree beside house */}
      <Rect x="23" y="148" width="7" height="32" fill="#6D4C41" />
      <Ellipse cx="26" cy="140" rx="19" ry="16" fill="#1B5E20" />
      <Ellipse cx="18" cy="146" rx="10" ry="9"  fill="#2E7D32" />
      <Ellipse cx="36" cy="145" rx="10" ry="9"  fill="#2E7D32" />
      {/* Mangoes */}
      <Circle cx="20" cy="138" r="4" fill="#FF8F00" opacity="0.85" />
      <Circle cx="30" cy="134" r="3.5" fill="#F57F17" opacity="0.8" />
      <Circle cx="38" cy="140" r="3" fill="#FF8F00" opacity="0.7" />

      {/* Bullock cart with turmeric load */}
      <G opacity="0.9">
        <Rect x="240" y="174" width="35" height="16" rx="2" fill="#FFCC02" opacity="0.8" />
        <Rect x="240" y="174" width="35" height="6"  rx="2" fill="#FFD600" />
        <Circle cx="246" cy="190" r="7" fill="none" stroke="#6D4C41" strokeWidth="3" />
        <Circle cx="268" cy="190" r="7" fill="none" stroke="#6D4C41" strokeWidth="3" />
        <Rect x="218" y="178" width="24" height="3" rx="1" fill="#8D6E63" />
        <Ellipse cx="210" cy="179" rx="13" ry="7" fill="#8D6E63" />
        <Ellipse cx="221" cy="177" rx="5"  ry="4" fill="#795548" />
      </G>

      {/* Neem tree */}
      <Rect x="370" y="148" width="6" height="32" fill="#795548" />
      <Ellipse cx="373" cy="139" rx="17" ry="15" fill="#33691E" />
      <Ellipse cx="363" cy="145" rx="10" ry="9"  fill="#558B2F" />
      <Ellipse cx="384" cy="144" rx="10" ry="9"  fill="#558B2F" />

      {/* Birds */}
      <Path d="M148,56 Q151,51 154,56" stroke="#5D4037" strokeWidth="1.8" fill="none" />
      <Path d="M161,47 Q164,42 167,47" stroke="#5D4037" strokeWidth="1.8" fill="none" />
      <Path d="M176,60 Q179,55 182,60" stroke="#6D4C41" strokeWidth="1.5" fill="none" />

      {/* Flag */}
      <Rect x="380" y="125" width="2" height="18" fill="#78909C" />
      <Polygon points="382,125 393,129 382,133" fill="#880E4F" opacity="0.9" />
    </Svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Yewalewadi scene — Krishna river bank, lush riverbank trees
// ─────────────────────────────────────────────────────────────────────────────
function YewalewadiBlueTealScene({ W, H, isDark }: { W: number; H: number; isDark: boolean }) {
  const VW = 400; const VH = 220;

  if (isDark) {
    return (
      <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
        <Defs>
          <SvgGradient id="yNightSky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#000d1a" />
            <Stop offset="1" stopColor="#001929" />
          </SvgGradient>
          <SvgGradient id="yRiverNight" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#003344" />
            <Stop offset="1" stopColor="#001929" />
          </SvgGradient>
        </Defs>
        <Rect x="0" y="0" width={VW} height={VH} fill="url(#yNightSky)" />
        {/* Crescent moon reflected in river */}
        <Circle cx="320" cy="34" r="18" fill="#E8F5E9" opacity="0.88" />
        <Circle cx="332" cy="30" r="16" fill="#001929" />
        {/* Stars — cooler blue-white tones for river scene */}
        {[[38,18],[82,10],[135,26],[192,8],[248,22],[305,14],[362,30],[42,50],[112,44],[168,56],[235,42],[282,52],[350,46]].map(([x,y],i) => (
          <Circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.5 : 1} fill="#e3f2fd" opacity={i % 2 === 0 ? 0.85 : 0.5} />
        ))}
        {/* Moon reflection in river */}
        <Ellipse cx="320" cy="195" rx="14" ry="5" fill="#003344" opacity="0.6" />
        {/* Hills */}
        <Path d="M0,138 Q60,118 130,132 Q200,115 270,130 Q330,118 400,128 L400,220 L0,220 Z" fill="#001220" />
        <Path d="M0,155 Q70,142 150,152 Q230,142 300,150 Q355,142 400,148 L400,220 L0,220 Z" fill="#00101a" />
        {/* River */}
        <Rect x="0" y="178" width={VW} height="28" fill="url(#yRiverNight)" />
        <Rect x="0" y="206" width={VW} height="14" fill="#000e14" />
        {/* Ripples */}
        <Path d="M30,185 Q60,182 90,185" stroke="#004d66" strokeWidth="1.2" fill="none" opacity="0.6" />
        <Path d="M180,186 Q220,183 260,186" stroke="#004d66" strokeWidth="1.2" fill="none" opacity="0.6" />
        <Path d="M310,184 Q350,181 380,184" stroke="#004d66" strokeWidth="1.2" fill="none" opacity="0.5" />
        {/* Silhouette trees */}
        <Rect x="45" y="140" width="7" height="40" fill="#001020" />
        <Ellipse cx="48" cy="132" rx="20" ry="16" fill="#001020" />
        <Rect x="170" y="138" width="6" height="38" fill="#001020" />
        <Ellipse cx="173" cy="130" rx="18" ry="14" fill="#001020" />
        {/* House */}
        <Rect x="280" y="144" width="42" height="24" fill="#001828" />
        <Polygon points="274,144 301,128 328,144" fill="#000e18" />
        <Rect x="287" y="151" width="8" height="7" fill="#FFD54F" opacity="0.5" />
        <Rect x="306" y="151" width="8" height="7" fill="#4FC3F7" opacity="0.3" />
        {/* Lamp post riverside */}
        <Circle cx="360" cy="168" r="9" fill="#4FC3F7" opacity="0.2" />
        <Circle cx="360" cy="168" r="3.5" fill="#B3E5FC" opacity="0.7" />
        <Rect x="359" y="168" width="2" height="16" fill="#455A64" opacity="0.7" />
      </Svg>
    );
  }

  return (
    <Svg width={W} height={H} viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice">
      <Defs>
        <SvgGradient id="ySky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#4FC3F7" />
          <Stop offset="0.55" stopColor="#B3E5FC" />
          <Stop offset="1" stopColor="#E3F2FD" />
        </SvgGradient>
        <SvgGradient id="yRiver" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#29B6F6" />
          <Stop offset="1" stopColor="#0277BD" />
        </SvgGradient>
        <SvgGradient id="yBank" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#5D4037" />
          <Stop offset="1" stopColor="#4E342E" />
        </SvgGradient>
      </Defs>

      {/* Sky */}
      <Rect x="0" y="0" width={VW} height={VH} fill="url(#ySky)" />

      {/* Sun — mid-morning by river */}
      <Circle cx="58" cy="58" r="38" fill="#FFF9C4" opacity="0.28" />
      <Circle cx="58" cy="58" r="23" fill="#FFEE58" opacity="0.4" />
      <Circle cx="58" cy="58" r="14" fill="#FFD600" opacity="0.9" />
      <Circle cx="58" cy="58" r="8"  fill="#FFFDE7" />

      {/* Clouds */}
      <G opacity="0.8">
        <Ellipse cx="200" cy="44" rx="42" ry="16" fill="#fff" />
        <Ellipse cx="178" cy="50" rx="26" ry="14" fill="#fff" />
        <Ellipse cx="228" cy="49" rx="24" ry="13" fill="#fff" />
      </G>
      <G opacity="0.65">
        <Ellipse cx="320" cy="34" rx="32" ry="12" fill="#fff" />
        <Ellipse cx="302" cy="39" rx="20" ry="10" fill="#fff" />
        <Ellipse cx="344" cy="38" rx="18" ry="10" fill="#fff" />
      </G>

      {/* River valley hills — lush green */}
      <Path d="M0,130 Q50,108 110,122 Q170,106 240,120 Q300,106 360,118 Q382,112 400,116 L400,220 L0,220 Z" fill="#66BB6A" opacity="0.6" />
      <Path d="M0,148 Q60,134 130,144 Q200,133 270,142 Q330,133 400,140 L400,220 L0,220 Z" fill="#4CAF50" opacity="0.75" />

      {/* Riverbank (upper) */}
      <Path d="M0,162 Q100,158 200,162 Q300,158 400,162 L400,185 L0,185 Z" fill="url(#yBank)" />

      {/* River — flowing */}
      <Rect x="0" y="185" width={VW} height="28" fill="url(#yRiver)" />

      {/* River ripples / flow lines */}
      <Path d="M10,190 Q40,187 70,190 Q100,187 130,190" stroke="#4FC3F7" strokeWidth="1.5" fill="none" opacity="0.5" />
      <Path d="M160,192 Q200,189 240,192" stroke="#81D4FA" strokeWidth="1.5" fill="none" opacity="0.5" />
      <Path d="M270,190 Q310,187 350,190 Q380,187 400,190" stroke="#4FC3F7" strokeWidth="1.5" fill="none" opacity="0.5" />
      <Path d="M50,197 Q100,194 150,197" stroke="#29B6F6" strokeWidth="1.2" fill="none" opacity="0.4" />
      <Path d="M200,198 Q250,195 300,198" stroke="#29B6F6" strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* Foreground — near bank / sandy shore */}
      <Rect x="0" y="213" width={VW} height="7" fill="#D7CCC8" opacity="0.6" />

      {/* Banyan tree — signature riverside tree */}
      <Rect x="50" y="138" width="10" height="44" fill="#5D4037" />
      {/* Aerial roots */}
      <Path d="M58,155 Q64,162 62,175" stroke="#6D4C41" strokeWidth="2" fill="none" />
      <Path d="M56,160 Q50,168 52,178" stroke="#6D4C41" strokeWidth="2" fill="none" />
      <Ellipse cx="55" cy="128" rx="28" ry="18" fill="#1B5E20" />
      <Ellipse cx="40" cy="134" rx="18" ry="14" fill="#2E7D32" />
      <Ellipse cx="72" cy="133" rx="16" ry="13" fill="#2E7D32" />
      <Ellipse cx="55" cy="116" rx="20" ry="14" fill="#388E3C" />

      {/* Coconut palm */}
      <Path d="M185,185 Q190,162 188,142 Q186,126 190,108" stroke="#8D6E63" strokeWidth="5" fill="none" strokeLinecap="round" />
      <Path d="M190,108 Q168,94 155,98"  stroke="#388E3C" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Path d="M190,108 Q212,94 225,99"  stroke="#2E7D32" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Path d="M190,108 Q186,90 188,78"  stroke="#1B5E20" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Path d="M190,108 Q203,102 214,105" stroke="#2E7D32" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Circle cx="186" cy="114" r="4" fill="#FF8F00" opacity="0.9" />
      <Circle cx="193" cy="112" r="3.5" fill="#F57F17" opacity="0.8" />

      {/* Neem / mahua trees on bank */}
      <Rect x="298" y="148" width="7" height="34" fill="#6D4C41" />
      <Ellipse cx="301" cy="138" rx="20" ry="16" fill="#33691E" />
      <Ellipse cx="288" cy="144" rx="12" ry="10" fill="#558B2F" />
      <Ellipse cx="314" cy="143" rx="12" ry="10" fill="#558B2F" />

      <Rect x="352" y="150" width="6" height="30" fill="#795548" />
      <Ellipse cx="355" cy="142" rx="16" ry="14" fill="#2E7D32" />

      {/* Farmhouse near river */}
      <Rect x="110" y="148" width="50" height="30" rx="2" fill="#E3F2FD" />
      <Polygon points="104,148 135,130 166,148" fill="#01579B" />
      <Rect x="129" y="162" width="12" height="16" rx="2" fill="#4E342E" />
      <Rect x="113" y="154" width="13" height="10" rx="1" fill="#B3E5FC" opacity="0.9" />
      <Rect x="143" y="154" width="13" height="10" rx="1" fill="#B3E5FC" opacity="0.9" />
      <Rect x="150" y="127" width="7" height="14" fill="#546E7A" />

      {/* Stone bridge across river */}
      <Rect x="310" y="181" width="80" height="6"  rx="2" fill="#90A4AE" />
      <Rect x="316" y="176" width="8"  height="12" rx="1" fill="#78909C" />
      <Rect x="336" y="176" width="8"  height="12" rx="1" fill="#78909C" />
      <Rect x="356" y="176" width="8"  height="12" rx="1" fill="#78909C" />
      <Rect x="376" y="176" width="8"  height="12" rx="1" fill="#78909C" />
      {/* Bridge arch */}
      <Path d="M310,182 Q330,174 350,182" stroke="#90A4AE" strokeWidth="3" fill="none" />
      <Path d="M350,182 Q370,174 390,182" stroke="#90A4AE" strokeWidth="3" fill="none" />

      {/* Fisherman silhouette */}
      <Circle cx="262" cy="174" r="5" fill="#5D4037" />
      <Rect x="260" y="179" width="4" height="10" rx="1" fill="#5D4037" />
      {/* Fishing rod */}
      <Path d="M262,179 Q272,172 280,180" stroke="#4E342E" strokeWidth="1.5" fill="none" />
      {/* Fishing line */}
      <Path d="M280,180 Q282,188 281,193" stroke="#78909C" strokeWidth="1" fill="none" opacity="0.7" />

      {/* Birds */}
      <Path d="M145,68 Q148,63 151,68" stroke="#546E7A" strokeWidth="1.8" fill="none" />
      <Path d="M155,58 Q158,53 161,58" stroke="#546E7A" strokeWidth="1.8" fill="none" />
      <Path d="M168,72 Q171,67 174,72" stroke="#607D8B" strokeWidth="1.5" fill="none" />
      <Path d="M182,56 Q185,52 188,56" stroke="#78909C" strokeWidth="1.4" fill="none" />

      {/* Flag with river blue */}
      <Rect x="382" y="126" width="2" height="20" fill="#78909C" />
      <Polygon points="384,126 395,130 384,134" fill="#01579B" opacity="0.9" />
    </Svg>
  );
}
