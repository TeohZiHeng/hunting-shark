/* The shark: shared mascot drawing for every Hunting Shark page.
   Any element with a data-shark attribute gets the SVG. */

function sharkSVG() {
  const ink = "#0e2340", body = "#3d93db", deep = "#1f6fb8", belly = "#fff3dc", gold = "#ffb238";
  const st = `stroke="${ink}" stroke-width="3" stroke-linejoin="round"`;
  return `<svg class="shark-svg" viewBox="0 0 200 124" role="img" aria-label="Hunting Shark mascot">
    <g class="tail"><path d="M42 64 L8 32 Q16 64 8 98 Z" fill="${deep}" ${st}/></g>
    <path d="M88 36 L106 6 Q118 22 126 34 Z" fill="${body}" ${st}/>
    <circle cx="106" cy="11" r="2.6" fill="${gold}"/><circle cx="101" cy="19" r="2.2" fill="${gold}"/><circle cx="112" cy="17" r="2.2" fill="${gold}"/>
    <path d="M36 64 C50 26 132 20 174 56 C182 64 180 74 172 80 C132 108 58 104 36 64 Z" fill="${body}" ${st}/>
    <path d="M70 76 C100 92 148 88 172 74 C176 78 174 81 168 83 C132 104 86 100 70 76 Z" fill="${belly}"/>
    <path d="M36 64 C50 26 132 20 174 56 C182 64 180 74 172 80 C132 108 58 104 36 64 Z" fill="none" ${st}/>
    <path d="M112 84 Q104 106 88 110 Q100 94 98 82 Z" fill="${deep}" ${st}/>
    <path d="M126 56 q-3 7 0 14 M133 55 q-3 7 0 14 M140 55 q-3 6 0 12" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" opacity=".45"/>
    <circle class="eye" cx="152" cy="55" r="6.2" fill="${ink}"/><circle cx="154.2" cy="52.8" r="2" fill="#fff"/>
    <ellipse cx="150" cy="69" rx="6.5" ry="3.6" fill="#ff8fab" opacity=".55"/>
    <path d="M157 75 Q165 80 172 73" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M161 77.2 l2 3.2 l2.2 -3 Z" fill="#fff" stroke="${ink}" stroke-width="1"/>
  </svg>`;
}
document.querySelectorAll("[data-shark]").forEach(el => { el.innerHTML = sharkSVG(); });

