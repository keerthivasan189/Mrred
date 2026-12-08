import React, { useEffect, useRef, useState } from "react";

type DiagramKind = "bike" | "car" | "ev";

const DIAGRAM_SVGS: Record<DiagramKind, string> = {
  bike: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><radialGradient id="mxg1" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#151515"/></radialGradient></defs>
<ellipse cx="325" cy="318" rx="260" ry="10" fill="#000" opacity=".45"/>
<g class="base" fill="none" stroke="#4b4b4b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<path d="M165 240 L290 212"/>
<path d="M290 212 L355 120 L432 106"/>
<path d="M290 212 L300 160 L355 120"/>
<path d="M432 100 L478 240 M442 100 L488 240"/>
<path d="M300 222 Q250 232 205 214 L160 206" stroke="#5b5b5b" stroke-width="7"/>
</g>
<path d="M330 118 Q350 92 404 92 Q432 94 438 116 L420 132 Q370 140 338 136 Z" fill="url(#mxg1)" stroke="#555" stroke-width="2.5"/>
<path d="M205 122 L330 126 Q334 138 318 142 L214 140 Q196 136 205 122 Z" fill="#202020" stroke="#555" stroke-width="2.5"/>
<path d="M150 120 L210 124 L206 140 L160 146 Z" fill="#1c1c1c" stroke="#555" stroke-width="2.5"/>
<path d="M426 86 L462 80 M462 80 L470 74" stroke="#5f5f5f" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M452 118 l22 -6 l4 18 l-22 6 z" fill="#2b2b2b" stroke="#5f5f5f" stroke-width="2"/>
<g class="z" data-z="tyres">
<circle class="p nf" cx="165" cy="240" r="70" stroke-width="15"/>
<circle class="p nf" cx="483" cy="240" r="70" stroke-width="15"/>
<g stroke="#3d3d3d" stroke-width="2"><circle cx="165" cy="240" r="50" fill="none"/><circle cx="483" cy="240" r="50" fill="none"/><path d="M165 190v100M115 240h100M130 205l70 70M200 205l-70 70M483 190v100M433 240h100M448 205l70 70M518 205l-70 70"/></g>
<text class="lbl" x="165" y="335" text-anchor="middle">Tyres &amp; Recovery</text>
</g>
<g class="z" data-z="brakes">
<circle class="p" cx="165" cy="240" r="27" stroke-width="4"/>
<circle class="p" cx="483" cy="240" r="30" stroke-width="4"/>
<path class="p" d="M188 222 l14 -8 l8 14 l-14 8 z M505 218 l15 -8 l9 15 l-15 8 z" stroke-width="2.5"/>
<path class="p nf" d="M458 82 l18 10" stroke-width="5" stroke-linecap="round"/>
<circle cx="165" cy="240" r="8" fill="#555"/><circle cx="483" cy="240" r="8" fill="#555"/>
<text class="lbl" x="560" y="170" text-anchor="middle">Brakes &amp; Clutch</text>
<path class="lead" d="M560 178 L520 214" fill="none" stroke-width="1.5"/>
</g>
<g class="z" data-z="engine">
<path class="p" d="M300 168 L380 160 L392 214 L310 226 Z" stroke-width="3"/>
<path class="p" d="M332 164 L340 142 L374 140 L380 162" stroke-width="3"/>
<g class="fins" stroke-width="2.5"><path d="M338 150h38M336 157h42"/></g>
<circle class="p" cx="350" cy="198" r="13" stroke-width="3"/>
<text class="lbl" x="345" y="262" text-anchor="middle">Engine Bay</text>
<path class="lead" d="M345 250 L346 228" fill="none" stroke-width="1.5"/>
</g>
<g class="z" data-z="battery">
<rect class="p" x="238" y="146" width="44" height="30" rx="4" stroke-width="3"/>
<path class="p nf" d="M248 146v-6M272 146v-6" stroke-width="4" stroke-linecap="round"/>
<path class="wire" d="M282 160 Q380 150 456 124" fill="none" stroke-width="2" stroke-dasharray="5 5"/>
<text class="lbl" x="230" y="88" text-anchor="middle">Battery &amp; Electrical</text>
<path class="lead" d="M240 96 L254 140" fill="none" stroke-width="1.5"/>
</g>
</svg>`,
  car: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><linearGradient id="mxg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2c2c"/><stop offset="1" stop-color="#171717"/></linearGradient></defs>
<ellipse cx="320" cy="312" rx="270" ry="10" fill="#000" opacity=".45"/>
<path d="M70 236 Q66 196 96 186 L196 172 Q238 120 300 112 L398 112 Q446 116 486 166 L560 178 Q588 184 590 214 L592 236 L530 236 Q524 192 474 192 Q424 192 418 236 L222 236 Q216 192 166 192 Q116 192 110 236 Z" fill="url(#mxg3)" stroke="#555" stroke-width="2.5"/>
<path d="M214 172 Q246 130 300 126 L336 126 L336 172 Z M350 126 L396 126 Q434 130 462 168 L350 172 Z" fill="#1a2330" stroke="#4a4a4a" stroke-width="2"/>
<path d="M96 200 L120 198 M560 192 L584 196" stroke="#6a6a6a" stroke-width="5" stroke-linecap="round"/>
<g class="z" data-z="tyres">
<circle class="p nf" cx="166" cy="240" r="46" stroke-width="15"/>
<circle class="p nf" cx="474" cy="240" r="46" stroke-width="15"/>
<g stroke="#3d3d3d" stroke-width="2" fill="none"><circle cx="166" cy="240" r="30"/><circle cx="474" cy="240" r="30"/></g>
<text class="lbl" x="166" y="320" text-anchor="middle">Tyres &amp; Recovery</text>
</g>
<g class="z" data-z="brakes">
<circle class="p" cx="166" cy="240" r="22" stroke-width="4"/>
<circle class="p" cx="474" cy="240" r="22" stroke-width="4"/>
<path class="p" d="M182 222 l12 -6 l7 12 l-12 6 z M490 222 l12 -6 l7 12 l-12 6 z" stroke-width="2.5"/>
<circle cx="166" cy="240" r="7" fill="#555"/><circle cx="474" cy="240" r="7" fill="#555"/>
<text class="lbl" x="320" y="320" text-anchor="middle">Brakes &amp; Suspension</text>
<path class="lead" d="M352 308 L456 252" fill="none" stroke-width="1.5"/>
</g>
<g class="z" data-z="engine">
<rect class="p" x="494" y="184" width="70" height="34" rx="6" stroke-width="3"/>
<path class="fins" d="M504 192h50M504 200h50M504 208h50" fill="none" stroke-width="2"/>
<text class="lbl" x="560" y="146" text-anchor="middle">Engine &amp; OBD-II</text>
<path class="lead" d="M548 154 L530 182" fill="none" stroke-width="1.5"/>
</g>
<g class="z" data-z="battery">
<rect class="p" x="440" y="178" width="38" height="26" rx="4" stroke-width="3"/>
<path class="p nf" d="M449 178v-6M469 178v-6" stroke-width="4" stroke-linecap="round"/>
<path class="wire" d="M440 196 Q300 210 112 198" fill="none" stroke-width="2" stroke-dasharray="5 5"/>
<text class="lbl" x="400" y="94" text-anchor="middle">Battery &amp; Alternator</text>
<path class="lead" d="M410 102 L452 172" fill="none" stroke-width="1.5"/>
</g>
</svg>`,
  ev: `<svg viewBox="0 0 640 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><linearGradient id="mxg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2b2b"/><stop offset="1" stop-color="#181818"/></linearGradient></defs>
<ellipse cx="330" cy="318" rx="250" ry="10" fill="#000" opacity=".45"/>
<path d="M120 236 Q118 176 170 160 L340 160 Q352 160 352 172 L352 210 L410 210 L428 118 Q432 100 450 98 L462 98 L474 150 Q520 170 528 236 L492 236 Q480 196 440 200 L414 236 Z" fill="url(#mxg2)" stroke="#555" stroke-width="2.5"/>
<path d="M150 158 Q160 136 200 134 L320 134 Q336 136 336 150 L336 160 L150 160 Z" fill="#202020" stroke="#555" stroke-width="2.5"/>
<path d="M450 98 L438 64 M426 60 L470 56" stroke="#5f5f5f" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M462 112 l26 -4 l2 16 l-24 6 z" fill="#2b2b2b" stroke="#5f5f5f" stroke-width="2"/>
<g stroke="#3d3d3d" stroke-width="12" fill="none"><circle cx="185" cy="256" r="52"/><circle cx="488" cy="256" r="52"/></g>
<g class="z" data-z="bldc-motor">
<circle class="p" cx="185" cy="256" r="30" stroke-width="4"/>
<g class="coil" fill="none" stroke-width="2"><circle cx="185" cy="256" r="19"/><path d="M185 237v38M166 256h38M172 243l26 26M198 243l-26 26"/></g>
<text class="lbl" x="185" y="334" text-anchor="middle">BLDC Hub Motor</text>
</g>
<g class="z" data-z="controller">
<rect class="p" x="214" y="176" width="52" height="34" rx="5" stroke-width="3"/>
<path class="p nf" d="M222 186h36M222 194h36M222 202h24" stroke-width="2"/>
<path class="p nf" d="M462 56 L474 55" stroke-width="9" stroke-linecap="round"/>
<path class="wire" d="M266 192 Q380 150 466 60" fill="none" stroke-width="2" stroke-dasharray="5 5"/>
<text class="lbl" x="250" y="110" text-anchor="middle">Controller &amp; Throttle</text>
<path class="lead" d="M244 118 L240 172" fill="none" stroke-width="1.5"/>
</g>
<g class="z" data-z="battery-pack">
<rect class="p" x="290" y="212" width="112" height="22" rx="5" stroke-width="3"/>
<path class="p nf" d="M306 212v22M324 212v22M342 212v22M360 212v22M378 212v22" stroke-width="1.5"/>
<text class="lbl" x="346" y="272" text-anchor="middle">Battery &amp; BMS</text>
<path class="lead" d="M346 260 L346 238" fill="none" stroke-width="1.5"/>
</g>
<g class="z" data-z="charger-port">
<circle class="p" cx="150" cy="196" r="11" stroke-width="3"/>
<circle class="p" cx="150" cy="196" r="3.5" stroke-width="2"/>
<path class="wire" d="M139 200 Q100 230 92 290" fill="none" stroke-width="3"/>
<rect class="p" x="80" y="288" width="24" height="16" rx="3" stroke-width="2.5"/>
<text class="lbl" x="92" y="150" text-anchor="middle">Charging Port</text>
<path class="lead" d="M100 158 L140 188" fill="none" stroke-width="1.5"/>
</g>
</svg>`,
};

interface VehicleDiagramProps<T extends string> {
  kind: DiagramKind;
  active: T;
  onSelect: (zoneId: T) => void;
}

export function VehicleDiagram<T extends string>({ kind, active, onSelect }: VehicleDiagramProps<T>) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [viewKind, setViewKind] = useState<DiagramKind>(kind);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    el.querySelectorAll("[data-z]").forEach((node) => {
      node.classList.toggle("on", node.getAttribute("data-z") === active);
    });
  }, [active, viewKind]);

  const handlePick = (ev: React.MouseEvent<HTMLDivElement>) => {
    const target = ev.target as Element | null;
    const zone = target?.closest?.("[data-z]");
    const id = zone?.getAttribute("data-z") as T | null;
    if (id && id !== active) {
      onSelect(id);
    }
  };

  const labelPrefix = viewKind === "car" ? "Car" : viewKind === "ev" ? "Electric scooter" : "Motorcycle";

  const diagramNode = (
    <div
      key={viewKind}
      ref={hostRef}
      className="mrx-dia"
      role="img"
      aria-label={`${labelPrefix} diagram, selected part: ${active}`}
      onClick={handlePick}
      onMouseOver={handlePick}
      dangerouslySetInnerHTML={{ __html: DIAGRAM_SVGS[viewKind] }}
    />
  );

  if (kind === "ev") return diagramNode;

  return (
    <div className="mrx-dia-wrap">
      <div className="mrx-dia-switch" role="group" aria-label="Vehicle type">
        {([
          ["bike", "Bike"],
          ["car", "Car"],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={viewKind === key}
            className={viewKind === key ? "on" : ""}
            onClick={() => setViewKind(key)}
          >
            {label}
          </button>
        ))}
      </div>
      {diagramNode}
    </div>
  );
}
