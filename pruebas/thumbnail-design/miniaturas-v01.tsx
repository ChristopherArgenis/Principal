import React from "react";
import { registerRoot, Still } from "remotion";
import { MiniV01 } from "./miniaturas/Miniaturas";
import { CONTORNO_VZ, FondoLienzo, LogoPy, VZ } from "./kit/miniViz";
import { FONT } from "./kit/theme";
import d from "./pinguinos.json";

// Datos reales (Palmer Penguins, 342): aleta contra peso, en el orden de la tabla.
const pts = (w: number, h: number) => (d as number[][]).map(([x, y]) => [((x - 170) / 63) * w, h - ((y - 2600) / 3800) * h]);
const Datos: React.FC<{ modo: "plot" | "scatter"; w: number; h: number; color: string; g: number; clip?: string; id?: string }> = ({ modo, w, h, color, g, clip }) => {
  const p = pts(w, h);
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible", clipPath: clip }}>
      {modo === "plot" ? <polyline points={p.map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={g} strokeLinejoin="round" />
        : p.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={g} fill={color} stroke={VZ.fondo} strokeWidth={2} />)}
    </svg>
  );
};
const Caja: React.FC<{ x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ x, y, w, h, children }) => <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>{children}</div>;
const Txt: React.FC<{ x: number; y: number; s: number; c: string; children: React.ReactNode }> = ({ x, y, s, c, children }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: FONT, fontWeight: 900, fontSize: s, lineHeight: 1, color: c, whiteSpace: "nowrap", ...CONTORNO_VZ }}>{children}</div>
);
const Tarjeta: React.FC<{ x: number; y: number; w: number; h: number; c: string; children: React.ReactNode }> = ({ x, y, w, h, c, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#0a0f1a", border: `10px solid ${c}`, borderRadius: 26, boxSizing: "border-box", boxShadow: "0 20px 50px #000a" }}>{children}</div>
);

// A · curiosidad: solo el problema
const A: React.FC = () => (
  <FondoLienzo foco={[880, 330]}>
    <Caja x={610} y={80} w={590} h={500}>
      <div style={{ position: "absolute", left: -30, top: -20, bottom: -20, width: 9, background: VZ.tinta }} />
      <div style={{ position: "absolute", left: -30, right: -10, bottom: -20, height: 9, background: VZ.tinta }} />
      <Datos modo="plot" w={590} h={490} color={VZ.rojo} g={4.5} />
    </Caja>
    <Txt x={100} y={62} s={136} c={VZ.tinta}>¿QUÉ</Txt>
    <Txt x={100} y={212} s={136} c={VZ.tinta}>SALIÓ</Txt>
    <Txt x={100} y={352} s={136} c={VZ.amarillo}>MAL?</Txt>
    <div style={{ position: "absolute", left: 108, top: 506 }}><LogoPy alto={125} /></div>
  </FondoLienzo>
);
// B · solución: antes y después
const B: React.FC = () => (
  <FondoLienzo foco={[640, 380]}>
    <div style={{ position: "absolute", left: 95, width: 1120, top: 36, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 140, lineHeight: 1, color: VZ.amarillo, ...CONTORNO_VZ }}>1 PALABRA</div>
    <Tarjeta x={95} y={205} w={510} h={390} c={VZ.rojo}><Caja x={45} y={35} w={400} h={300}><Datos modo="plot" w={400} h={300} color={VZ.rojo} g={3} /></Caja></Tarjeta>
    <Tarjeta x={705} y={205} w={510} h={390} c={VZ.verde}><Caja x={45} y={35} w={400} h={300}><Datos modo="scatter" w={400} h={300} color={VZ.verde} g={8} /></Caja></Tarjeta>
    <div style={{ position: "absolute", left: 565, top: 325, width: 180, height: 150, background: VZ.tinta, clipPath: "polygon(0 22%, 55% 22%, 55% 0, 100% 50%, 55% 100%, 55% 78%, 0 78%)" }} />
    <div style={{ position: "absolute", left: 585, top: 364 }}><LogoPy alto={72} /></div>
  </FondoLienzo>
);
// C · sorpresa visual: una sola gráfica, sin texto
const Cc: React.FC = () => (
  <FondoLienzo foco={[700, 340]}>
    <Caja x={130} y={60} w={1040} h={520}>
      <Datos modo="plot" w={1040} h={520} color={VZ.rojo} g={4.5} clip="polygon(-20% -20%, 52% -20%, 40% 120%, -20% 120%)" />
      <Datos modo="scatter" w={1040} h={520} color={VZ.amarillo} g={13} clip="polygon(53% -20%, 120% -20%, 120% 120%, 41% 120%)" />
    </Caja>
    <div style={{ position: "absolute", left: 608, top: -20, width: 12, height: 640, background: VZ.tinta, transform: "rotate(9.6deg)", borderRadius: 6 }} />
    <div style={{ position: "absolute", left: 110, top: 70 }}><LogoPy alto={170} /></div>
  </FondoLienzo>
);
const R: React.FC = () => (<>
  <Still id="Actual" component={MiniV01} width={1280} height={720} />
  <Still id="A" component={A} width={1280} height={720} /><Still id="B" component={B} width={1280} height={720} /><Still id="C" component={Cc} width={1280} height={720} />
</>);
registerRoot(R);
