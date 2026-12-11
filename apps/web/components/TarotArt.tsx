import type { ReactNode } from "react";
import type { TarotCard } from "@/lib/tarot";

const ink = "#e9cda1";
const muted = "#b79b89";
const rose = "#c17e83";
const teal = "#80aaa4";
const dark = "#30243b";

function Star({ x, y, size = 5 }: { x: number; y: number; size?: number }) {
  return <path d={`M${x} ${y - size} Q${x + 1} ${y - 1} ${x + size} ${y} Q${x + 1} ${y + 1} ${x} ${y + size} Q${x - 1} ${y + 1} ${x - size} ${y} Q${x - 1} ${y - 1} ${x} ${y - size}Z`} fill={ink} stroke="none" />;
}

function Sun({ x = 100, y = 55, r = 22 }: { x?: number; y?: number; r?: number }) {
  return <g><circle cx={x} cy={y} r={r} fill={rose} stroke={ink} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${x} ${y - r - 5}v-8`} transform={`rotate(${i * 30} ${x} ${y})`} />)}</g>;
}

function Moon({ x = 100, y = 53 }: { x?: number; y?: number }) {
  return <path d={`M${x + 7} ${y - 24}a25 25 0 1 0 0 48a19 19 0 1 1 0 -48Z`} fill={ink} stroke={ink} />;
}

function Person({ x = 100, y = 132, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><circle cy="-27" r="9" fill={muted} /><path d="M-9-15 Q0-21 9-15 L20 28 Q0 37-20 28Z" fill={rose} /><path d="M-9-13l-15 24 M9-13l15 24 M-8 30l-5 18 M8 30l5 18" /></g>;
}

function Mountain() {
  return <path d="M8 218 51 164 72 185 108 143 149 190 169 169 192 208V244H8Z" fill="#514054" stroke={muted} />;
}

function Plant({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><path d="M0 0v-42 M0-18q-18 0-19-14q15-1 19 14 M0-27q16 0 17-14q-14 0-17 14" fill={teal} /></g>;
}

function MajorScene({ index }: { index: number }) {
  switch (index) {
    case 0: // A traveller at the edge of a new path.
      return <><Sun x={151} y={45} r={16} /><path d="M8 220 65 190 94 204 117 174 192 205V246H8Z" fill="#554157" /><path d="M13 203 68 174 99 180 89 194 112 205" /><Person x={76} y={134} scale={0.85} /><path d="M57 116 38 94l-12 8 15 13 M57 116l8-5" /><Star x={32} y={57} /></>;
    case 1:
      return <><Star x={100} y={42} size={12} /><path d="M48 193h104v14H48z M57 207v28 M143 207v28" fill={dark} /><Person x={100} y={135} /><path d="M76 146 55 113 M124 146l24-58 M147 88l4-21 M64 185l8-16 M90 184l6-14h12l-3 14 M121 169v16 M116 175h10" /><circle cx="135" cy="177" r="7" /></>;
    case 2:
      return <><Moon /><path d="M24 226V67h30v159 M146 226V67h30v159 M54 76q46-31 92 0" fill="#514054" /><path d="M69 92q31 19 62 0v105H69Z" fill={teal} opacity=".35" /><Person x={100} y={157} /><path d="M75 199h50 M88 195v-16h24v16 M97 183h6" /></>;
    case 3:
      return <><Sun x={100} y={48} r={20} /><path d="M39 219q61-35 122 0v19H39Z" fill="#514054" /><Person x={100} y={142} /><path d="m88 104 5-9 7 8 7-8 5 9Z" fill={ink} /><Plant x={36} y={232} scale={1.3} /><Plant x={164} y={232} scale={1.3} /><path d="M64 215q36-21 72 0" /></>;
    case 4:
      return <><path d="M50 222V100l20-20h60l20 20v122Z" fill="#514054" /><path d="M60 106 75 91h50l15 15 M50 212h100 M43 222h114" /><Person x={100} y={151} /><path d="m88 111 4-10 8 7 8-7 4 10Z" fill={ink} /><path d="M66 144v51 M61 144h10 M134 144v51 M129 144h10" /><circle cx="100" cy="55" r="18" /><path d="M100 37v36 M82 55h36" /></>;
    case 5:
      return <><path d="M30 225V88l70-46 70 46v137 M42 225V94l58-37 58 37v131" fill="#514054" /><circle cx="100" cy="91" r="14" /><path d="M100 79v24 M88 91h24" /><Person x={100} y={159} scale={0.85} /><path d="M70 216q-8-20-20-12 M130 216q8-20 20-12 M85 225l30-18 M115 225l-30-18" /></>;
    case 6:
      return <><Sun x={100} y={49} r={17} /><path d="M100 211q-25-27-48-15-19 10-19 30 M100 211q25-27 48-15 19 10 19 30" /><Person x={64} y={142} scale={0.8} /><Person x={136} y={142} scale={0.8} /><path d="M82 150q18 17 36 0 M100 124c-16-16-30 4 0 20 30-16 16-36 0-20Z" fill={rose} /><Plant x={24} y={228} /><Plant x={176} y={228} /></>;
    case 7:
      return <><Star x={100} y={40} size={10} /><path d="M55 158h90l-12 54H67Z" fill="#514054" /><circle cx="67" cy="213" r="14" /><circle cx="133" cy="213" r="14" /><Person x={100} y={122} scale={0.75} /><path d="M57 168 30 151l-13 22 21 9 19-14 M143 168l27-17 13 22-21 9-19-14 M79 157 38 177 M121 157l41 20 M100 185l-8 10h16Z" /></>;
    case 8:
      return <><path d="M25 218q75-32 150 0" /><Person x={77} y={143} scale={0.9} /><path d="M92 150q18-20 31-13 M119 146q-3-24 18-28 25-2 29 24l-8 21h-37l-7-15Z" fill={muted} /><path d="M127 139l5 2 M151 139l5-2 M133 151q8 6 16 0 M120 124q21-24 42 0" /><path d="M77 81c-15-18-29 12-14 12 9 0 18-22 28-22 16 0 8 30-7 12Z" /></>;
    case 9:
      return <><Moon x={145} y={52} /><Mountain /><Person x={91} y={159} scale={0.8} /><path d="M72 145 50 125 M50 125v-23 M40 103h20l-3 25H43Z" fill={dark} /><Star x={50} y={115} size={6} /><path d="M119 153v74 M113 227h12" /></>;
    case 10:
      return <><circle cx="100" cy="132" r="66" fill="#514054" /><circle cx="100" cy="132" r="49" /><circle cx="100" cy="132" r="15" fill={rose} /><path d="M100 66v51 M100 147v51 M34 132h51 M115 132h51 M53 85l36 36 M111 143l36 36 M147 85l-36 36 M89 143l-36 36" /><Star x={30} y={55} /><Star x={170} y={55} /><Star x={30} y={211} /><Star x={170} y={211} /></>;
    case 11:
      return <><path d="M100 62v139 M56 106h88 M100 62l-8 11h16Z M77 201h46 M62 211h76" /><path d="M56 106 38 155h36ZM144 106l-18 49h36Z" fill={teal} /><path d="M38 155q18 18 36 0 M126 155q18 18 36 0" /><circle cx="100" cy="53" r="12" fill={rose} /><Star x={33} y={61} /><Star x={167} y={61} /></>;
    case 12:
      return <><path d="M42 67h116 M58 67v148 M142 67v148 M100 67v32" /><g transform="rotate(180 100 149)"><Person x={100} y={149} scale={0.9} /></g><circle cx="100" cy="176" r="22" opacity=".3" /><path d="M48 78q10 8 19 0 M133 78q10 8 19 0" /><Plant x={44} y={224} /><Plant x={156} y={224} /></>;
    case 13:
      return <><Moon x={145} y={48} /><path d="M17 221q50-22 84 0t82 0 M24 232q49-18 78 0t75 0" /><path d="M43 213q36-24 47-91 M72 131q25 12 38-5 M90 122q-8-30 11-55 M101 67q39-8 51 30-24-20-51-20" /><Plant x={142} y={223} scale={1.3} /><circle cx="142" cy="167" r="9" fill={rose} /><Star x={38} y={59} /></>;
    case 14:
      return <><Sun x={100} y={45} r={15} /><Person x={100} y={142} /><path d="M77 151 52 137l-6 15h20l4-7 M123 151l25 16 6-15h-20l-4 7" fill={dark} /><path d="M58 153q14 29 38 20t43-6" stroke={teal} strokeWidth="3" /><path d="M25 220q35-16 75 0t75 0 M31 229q35-16 69 0t69 0" /></>;
    case 15:
      return <><path d="M58 82 43 50q29 1 38 24 M142 82l15-32q-29 1-38 24" fill={rose} /><path d="M62 93q38-43 76 0v48q-38 28-76 0Z" fill="#514054" /><path d="m76 105 13 5 M124 105l-13 5 M88 128q12 8 24 0 M100 145v28 M79 196q21-18 42 0" /><circle cx="67" cy="197" r="13" /><circle cx="133" cy="197" r="13" /><path d="M80 197q20 16 40 0 M54 197H32 M146 197h22" /><Star x={100} y={51} /></>;
    case 16:
      return <><path d="M66 222V97l34-22 34 22v125Z" fill="#514054" /><path d="M59 97h82 M78 222v-47h44v47 M87 121h26v23H87Z" /><path d="M143 26 99 73h22L92 116l54-55h-23Z" fill={ink} /><path d="m51 98-18 20 M148 122l16 16 M47 161l-9 8 M153 172l10 8" /><Star x={39} y={55} /></>;
    case 17:
      return <><Star x={100} y={54} size={19} /><Star x={44} y={76} /><Star x={156} y={81} /><Star x={65} y={43} /><Star x={145} y={38} /><Person x={100} y={145} scale={0.8} /><path d="M80 151 52 165l-4 13h20 M120 151l28 14 4 13h-20 M48 178q-10 17-3 27 M152 178q10 17 3 27" /><path d="M17 214q42-18 83 0t83 0 M28 227q35-14 72 0t72 0" stroke={teal} /></>;
    case 18:
      return <><Moon /><Star x={48} y={48} /><Star x={157} y={65} /><path d="M17 193V113h34v80 M149 193v-80h34v80 M12 113h44 M144 113h44" fill="#514054" /><path d="M58 234q13-40 42-61 29 21 42 61Z" fill={teal} opacity=".45" /><path d="M28 202q17-28 33 0 M139 202q17-28 33 0 M76 219q24-9 48 0" /><circle cx="70" cy="145" r="3" fill={ink} /><circle cx="130" cy="145" r="3" fill={ink} /></>;
    case 19:
      return <><Sun x={100} y={67} r={31} /><path d="M19 219q41-20 81 0t81 0" /><Person x={100} y={164} scale={0.75} /><path d="M82 155 56 135 M118 155l26-20" /><Plant x={36} y={222} scale={1.2} /><Plant x={164} y={222} scale={1.2} /><circle cx="36" cy="172" r="8" fill={rose} /><circle cx="164" cy="172" r="8" fill={rose} /></>;
    case 20:
      return <><path d="M55 72 116 93 55 114Z" fill={ink} /><path d="M55 82 32 82v20h23 M116 93h30 M128 79l15-9 M128 107l15 9" /><Star x={157} y={62} /><path d="M27 218h42v-38H27z M79 226h42v-46H79z M131 218h42v-38h-42z" fill="#514054" /><circle cx="48" cy="155" r="8" fill={muted} /><circle cx="100" cy="148" r="8" fill={muted} /><circle cx="152" cy="155" r="8" fill={muted} /><path d="M48 164v17 M100 157v23 M152 164v17 M48 172l-17-15 M48 172l17-15 M100 168l-17-15 M100 168l17-15 M152 172l-17-15 M152 172l17-15" /></>;
    case 21:
      return <><ellipse cx="100" cy="132" rx="60" ry="96" stroke={teal} strokeWidth="4" /><ellipse cx="100" cy="132" rx="50" ry="85" stroke={teal} /><Person x={100} y={135} /><path d="M76 144 54 122 M124 144l22-22 M87 170l-15 22 M113 170l15 22" /><Star x={25} y={44} size={8} /><Star x={175} y={44} size={8} /><Star x={25} y={220} size={8} /><Star x={175} y={220} size={8} /><circle cx="100" cy="42" r="6" fill={rose} /><circle cx="100" cy="222" r="6" fill={rose} /></>;
    default:
      return null;
  }
}

type Suit = "staebe" | "kelche" | "schwerter" | "muenzen";

function SuitEmblem({ suit, x, y, scale = 1 }: { suit: Suit; x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} strokeWidth="1.8">
    {suit === "staebe" && <><path d="M-7 17 7-17 M3-8q-8 0-8-8 8 0 8 8 M-2 4q8 0 9-8-8 0-9 8" fill={teal} /><path d="M-7 17 7-17" /></>}
    {suit === "kelche" && <><path d="M-11-12h22q-1 15-11 16-10-1-11-16Z" fill={teal} /><path d="M0 4v11 M-7 16H7 M-9-7H9" /></>}
    {suit === "schwerter" && <><path d="M0-19 5-7 0 12-5-7Z" fill="#b5c5c4" /><path d="M0-14v29 M-8 10H8 M-3 17h6" /></>}
    {suit === "muenzen" && <><circle r="13" fill={rose} /><circle r="10" /><path d="m0-8 2.4 5.5 6 .5-4.5 4 1.3 6L0 5-5.2 8l1.3-6-4.5-4 6-.5Z" /></>}
  </g>;
}

function MinorLandscape({ rank }: { rank: number }) {
  switch (rank) {
    case 1: return <><path d="M26 228q74-35 148 0 M67 225q3-43 33-60 30 17 33 60" /><Plant x={100} y={217} scale={0.85} /></>;
    case 2: return <><path d="M20 229q49-10 80-51 31 41 80 51 M100 178v-24 M100 190q-15 22-20 39 M100 190q15 22 20 39" /><circle cx="100" cy="166" r="9" fill={rose} /></>;
    case 3: return <><path d="M18 224q40-36 82 0 42-36 82 0 M36 225q64-66 128 0 M46 224h108 M62 206v18 M138 206v18" /><Plant x={100} y={214} scale={0.55} /></>;
    case 4: return <><path d="M42 228v-45l58-30 58 30v45 M33 185l67-36 67 36 M85 228v-27h30v27" fill="#514054" /><circle cx="100" cy="183" r="7" /></>;
    case 5: return <><path d="M34 224 166 161 M34 161l132 63 M37 228h126" /><path d="m88 191 12-13 12 13-12 13Z" fill={rose} /><Star x={100} y={191} size={5} /></>;
    case 6: return <><path d="M24 215q38 17 76 0t76 0 M25 228q38 17 75 0t75 0" stroke={teal} /><path d="M59 201h82l-15 18H74Z M100 201v-42 M100 160l26 30h-26" fill="#514054" /></>;
    case 7: return <><path d="M18 229 66 192l25 13 25-44 66 68Z" fill="#514054" /><path d="M116 161v-25 M116 137l23 8-23 8" fill={rose} /><path d="M47 229q32-28 56-23" /></>;
    case 8: return <><path d="M20 185q38-25 76-5t84-8 M15 204q43-25 87-5t83-9 M29 221q39-18 72-3t67-5" stroke={teal} /><path d="m151 165 12 7-12 7 M155 183l12 7-12 7 M139 206l12 7-12 7" /></>;
    case 9: return <><path d="M35 228v-43 M55 228v-52 M145 228v-52 M165 228v-43 M32 199h136" /><path d="M86 218v-42h28v42Z" fill="#514054" /><path d="M91 176v-9h18v9 M95 218v7h10v-7" /><Star x={100} y={196} size={8} /></>;
    case 10: return <><path d="M23 227h154 M40 227v-23q60-64 120 0v23 M55 227v-19q45-47 90 0v19" /><Plant x={70} y={229} scale={0.65} /><Plant x={130} y={229} scale={0.65} /><circle cx="100" cy="195" r="9" fill={rose} /></>;
    default: return null;
  }
}

function Court({ suit, rank }: { suit: Suit; rank: number }) {
  return <>
    {rank === 11 && <><path d="M29 225q71-30 142 0" /><Plant x={35} y={224} /><Person x={91} y={152} /><path d="M99 118l-8-13-10 13 M110 145l30-20" /><SuitEmblem suit={suit} x={149} y={119} scale={1.2} /><Star x={149} y={74} size={8} /></>}
    {rank === 12 && <><path d="M21 221q79-20 158 0 M37 189l-20 8 M29 204l-17 7" /><path d="M49 198q13-34 46-32l27 10 19-24 18 8-11 23-26 8-9 23 M67 188l-11 29 M99 193l8 24 M137 168l8 7" fill="#514054" /><Person x={91} y={137} scale={0.7} /><path d="M102 129l30-30" /><SuitEmblem suit={suit} x={140} y={89} scale={0.9} /></>}
    {rank === 13 && <><path d="M48 225V127q52-29 104 0v98 M48 215h104" fill="#514054" /><Person x={100} y={151} /><path d="m87 112 4-12 9 8 9-8 4 12Z" fill={ink} /><path d="M76 153 53 168 M124 153l23 15" /><SuitEmblem suit={suit} x={100} y={196} scale={1.15} /><Plant x={30} y={223} /><Plant x={170} y={223} /></>}
    {rank === 14 && <><path d="M43 225V109l18-14h78l18 14v116 M36 225h128 M56 119h88" fill="#514054" /><Person x={100} y={151} /><path d="m86 111 4-15 10 9 10-9 4 15Z" fill={ink} /><path d="M76 150 50 170 M124 150l26 20 M63 115v89 M137 115v89" /><SuitEmblem suit={suit} x={100} y={198} scale={1.15} /><Star x={100} y={50} size={10} /></>}
  </>;
}

const positions: Record<number, [number, number][]> = {
  1: [[100, 92]],
  2: [[69, 92], [131, 92]],
  3: [[100, 62], [65, 111], [135, 111]],
  4: [[65, 60], [135, 60], [65, 116], [135, 116]],
  5: [[61, 58], [139, 58], [100, 88], [61, 119], [139, 119]],
  6: [[62, 51], [138, 51], [62, 88], [138, 88], [62, 125], [138, 125]],
  7: [[62, 48], [138, 48], [62, 85], [100, 85], [138, 85], [62, 122], [138, 122]],
  8: [[62, 43], [138, 43], [62, 77], [138, 77], [62, 111], [138, 111], [62, 145], [138, 145]],
  9: [[55, 45], [100, 45], [145, 45], [55, 80], [100, 80], [145, 80], [55, 115], [100, 115], [145, 115]],
  10: [[55, 42], [100, 42], [145, 42], [55, 75], [100, 75], [145, 75], [55, 108], [100, 108], [145, 108], [100, 141]],
};

function SuitSetting({ suit }: { suit: Suit }) {
  const decorations: Record<Suit, ReactNode> = {
    staebe: <><path d="M15 240q13-35 5-65 M185 240q-13-35-5-65" /><path d="M19 211q-13-5-12-15 12 1 12 15 M181 211q13-5 12-15-12 1-12 15" fill={teal} /></>,
    kelche: <><path d="M8 239q12-8 24 0 M168 239q12-8 24 0 M9 229q12-8 24 0 M167 229q12-8 24 0" stroke={teal} /><path d="M19 173q-7 10 0 12 7-2 0-12 M181 173q-7 10 0 12 7-2 0-12" fill={teal} /></>,
    schwerter: <><path d="M8 173q14-12 25-2 M167 171q11-10 25 2 M8 184q12-8 19-3 M173 181q7-5 19 3" /><Star x={20} y={225} /><Star x={180} y={225} /></>,
    muenzen: <><Plant x={17} y={239} scale={0.8} /><Plant x={183} y={239} scale={0.8} /><circle cx="17" cy="198" r="5" fill={rose} /><circle cx="183" cy="198" r="5" fill={rose} /></>,
  };
  return <>{decorations[suit]}</>;
}

function MinorScene({ suit, rank }: { suit: Suit; rank: number }) {
  return <><SuitSetting suit={suit} />{rank <= 10
    ? <><MinorLandscape rank={rank} />{positions[rank]?.map(([x, y], i) => <SuitEmblem key={i} suit={suit} x={x} y={y} scale={rank === 1 ? 2 : rank <= 4 ? 1.25 : 0.9} />)}</>
    : <Court suit={suit} rank={rank} />}</>;
}

export function TarotArt({ card }: { card: TarotCard }) {
  const [family, value] = card.id.split("-");
  const index = Number(value);
  const isSuit = family === "staebe" || family === "kelche" || family === "schwerter" || family === "muenzen";

  return <svg viewBox="0 0 200 260" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" style={{ display: "block", maxWidth: "100%", maxHeight: "100%" }}>
    <rect width="200" height="260" fill="#30263c" />
    <path d="M8 8h184v244H8Z M13 13h174v234H13Z" fill="none" stroke="#a98870" strokeWidth=".7" />
    <g fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <Star x={25} y={25} size={3} /><Star x={175} y={25} size={3} />
      {family === "major" ? <MajorScene index={index} /> : isSuit ? <MinorScene suit={family} rank={index} /> : null}
    </g>
  </svg>;
}
