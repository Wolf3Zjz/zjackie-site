// 封面左右边缘平均色：首页/详情页渐变填充预置色，首帧即渲染不依赖 onLoad
export const COVER_EDGES: Record<string, [string, string]> = {
  'images/ios273/cover.svg': ['rgb(28 30 67)', 'rgb(44 52 101)'],
  'images/hoonify/hoonify-balance.png': ['rgb(22 34 37)', 'rgb(19 30 33)'],
  'images/personalagent-manual/cover.webp': ['rgb(14 45 82)', 'rgb(210 231 245)'],
  'images/muse-windows/cover.webp': ['rgb(27 56 98)', 'rgb(90 109 130)'],
  'images/apple-id-region/cover.svg': ['rgb(4 40 72)', 'rgb(210 230 242)'],
  'images/muse-realtime-voice/card1.svg': ['rgb(1 39 75)', 'rgb(208 233 247)'],
  'images/chatgpt-dotmail/card1.svg': ['rgb(228 229 225)', 'rgb(228 229 225)'],
  'images/mistral5/card1.svg': ['rgb(228 229 225)', 'rgb(228 229 225)'],
  'images/gemini-live-duplex/card1.svg': ['rgb(1 21 60)', 'rgb(120 182 234)'],
}
