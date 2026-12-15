// 示意性的绕流线稿，曲线仅作装饰，不表示数值模拟结果。
const streamlines = Array.from({ length: 16 }, (_, i) => {
  const y = 3 + i * 5.8
  const peak = Math.hypot(y, 53)
  return 'M0 ' + y + ' C145 ' + y + ' 154 ' + peak + ' 237 ' + peak +
    ' S350 ' + (y - 15) + ' 470 ' + (y - 15)
})

export function Flow() {
  return (
    <svg className="flow" viewBox="0 0 470 228" fill="none" aria-hidden="true" data-glass-skip="">
      <defs>
        <linearGradient id="stream">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".48" stopColor="currentColor" stopOpacity=".88" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sphere" cx=".35" cy=".26" r=".75">
          <stop stopColor="currentColor" stopOpacity=".03" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".32" />
        </radialGradient>
      </defs>
      <g transform="translate(0 118) rotate(-6 237 0)" strokeWidth=".9">
        {[1, -1].map(side => (
          <g key={side} transform={'scale(1 ' + side + ')'} stroke="url(#stream)">
            {streamlines.map(d => <path key={d} d={d} />)}
          </g>
        ))}
        <g stroke="currentColor" transform="translate(237 0)">
          <circle r="46" fill="url(#sphere)" />
          <g transform="rotate(29)" opacity=".7">
            {[12, 23, 33, 40, 44].map(r => <ellipse key={r} rx={r} ry="46" />)}
            {[-36, -24, -12, 0, 12, 24, 36].map(y => (
              <ellipse key={y} cy={y} rx={Math.sqrt(46 ** 2 - y ** 2)} ry="5" />
            ))}
          </g>
          <path strokeDasharray="3 5" d="M-175 0H175M0 -111V111" />
          <circle r="3" fill="currentColor" />
          <path d="M-140 -70h10m-5 -5v10M138 58h10m-5 -5v10" />
        </g>
      </g>
    </svg>
  )
}
