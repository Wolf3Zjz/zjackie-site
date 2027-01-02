import { sections, type Section } from './sections'
import { skillEntries } from './skills'
import { miniToolEntries } from './miniTools'

export type Block =
  | { type: 'h2' | 'h3' | 'p' | 'quote', text: string }
  | { type: 'callout', text: string, title?: string }
  | { type: 'code', language: string, text: string }
  | { type: 'table', caption: string, headers: string[], rows: string[][] }
  | { type: 'list', items: string[] }
  | { type: 'image', src: string, alt: string, caption?: string }
  | { type: 'video', src: string, poster?: string, caption?: string }
  | { type: 'divider' | 'signature', src: string, alt: string }

export type Entry = {
  slug: string
  section: Section['id']
  date: string
  title: string
  summary: string
  tags: string[]
  minutes: number
  detail?: string
  // 条目形态：缺省跟随板块（观察=快讯三图）；长文单封面标 'article'，走文章样式
  kind?: 'article' | 'brief' | 'skill' | 'tool'
  // Skill 专页：页面顶端 GitHub 卡片数据（一 Skill 一页面，工具箱板块）
  skill?: { repo: string, url: string, version?: string, license: string, source: string, install: string }
  // 自研小工具专页：页面顶端直达卡片（工具箱板块）
  tool?: { url: string, label: string, note: string }
  cover?: string
  sample?: boolean
  blocks: Block[]
}

// 站点真实文章列表（按日期倒序展示）。
const entries: Entry[] = [
  ...miniToolEntries,
  ...skillEntries,
{
 "slug": "grok5-expand-10k-20270102",
 "section": "notes",
 "date": "2027-01-02",
 "title": "Grok 5 内测扩到 1 万人",
 "summary": "Grok 5 Beta 内测一天扩容 10 倍，从 1000 人扩大到 10000 人；Three.js Eval 盲测 2347 分、FrontierRSI 83.44 分登顶，仍是内测非全量开放。",
 "tags": [
  "AI 快讯",
  "Grok 5",
  "xAI",
  "大模型",
  "内测"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/grok5-expand-10k/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "Grok 5 Beta 内测一天扩容 10 倍：马斯克北京时间今早宣布，测试规模从 1000 人扩大到 10000 人，团队每天多次修 Bug，本周晚些时候游戏画面和音效还会再升级。"
  },
  {
   "type": "p",
   "text": "首批成绩也出来了：Three.js Eval 3D 编程盲测 Grok 5 Max 以 2347 分登顶，超过 Opus 5.6 High 的 2274 和 Astra High 的 2251；FrontierRSI 研究工程榜 83.44 分第一。Epic CEO 称它智能与 Opus 5.6、Astra 6.3 相当，速度约为对手 3 倍。"
  },
  {
   "type": "p",
   "text": "注意：扩容不等于全量开放，仍是 Beta 内测。申请入口不变：spacexsi.com/news/grok-5，已申请的等邀请批次。你申请了吗，还是等正式版？"
  },
  {
   "type": "image",
   "src": "images/grok5-expand-10k/card1.svg",
   "alt": "Grok 5 内测扩到 1 万人快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/grok5-expand-10k/card2.svg",
   "alt": "Grok 5 内测扩到 1 万人快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/grok5-expand-10k/card3.svg",
   "alt": "Grok 5 内测扩到 1 万人快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "antigravity-reset-20270102",
 "section": "notes",
 "date": "2027-01-02",
 "title": "Antigravity 额度新年重置了！",
 "summary": "Antigravity 全部 Gemini 额度新年第三轮重置，负责人 Varun Mohan 北京时间 06:48 发帖确认；周刷新时间与套餐上限不变，打开额度页确认回满即可开跑。",
 "tags": [
  "AI 快讯",
  "Antigravity",
  "Gemini",
  "Google",
  "额度重置"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/antigravity-reset/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "新年开局先重置。Antigravity 负责人 Varun Mohan 北京时间今早 06:48 发帖，以一次 Antigravity 上全部 Gemini 额度的重置开启新年，这是继 12 月 24 日、28 日后的第三轮。周刷新时间不变、套餐上限不变，覆盖计划与实际到账官方没细说，打开额度页确认回满就能直接开跑。你这轮额度打算先跑什么？"
  },
  {
   "type": "image",
   "src": "images/antigravity-reset/card1.svg",
   "alt": "Antigravity 额度新年重置了快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/antigravity-reset/card2.svg",
   "alt": "Antigravity 额度新年重置了快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/antigravity-reset/card3.svg",
   "alt": "Antigravity 额度新年重置了快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "codex-reset-landed-20270101",
 "section": "notes",
 "date": "2027-01-01",
 "title": "Codex 新年额度重置已到账！",
 "summary": "OpenAI Codex 全量用量重置元旦 09:00 落地，负责人 Tibo 发帖确认；打开用量页确认额度回满即可开跑，实际到账以用量页为准。",
 "tags": [
  "AI 快讯",
  "Codex",
  "OpenAI",
  "额度重置"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/codex-reset-landed/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "说好的最后一次不算数。OpenAI Codex 负责人 Tibo 今早 09:10 发帖确认全量重置已落地，北京时间元旦 09:00 生效，原话是「用全量重置开启新的一年」。不用再等、不用猜时间，打开 Codex 用量页确认额度回满就能直接开跑；账户实际到账以用量页为准。你新年第一轮额度打算先跑什么？"
  },
  {
   "type": "image",
   "src": "images/codex-reset-landed/card1.svg",
   "alt": "Codex 新年额度重置已到账快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/codex-reset-landed/card2.svg",
   "alt": "Codex 新年额度重置已到账快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/codex-reset-landed/card3.svg",
   "alt": "Codex 新年额度重置已到账快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "xiaoyuan-tietu-20270101",
 "section": "notes",
 "date": "2027-01-01",
 "title": "腾讯小元实测：通话共享屏幕最创新",
 "summary": "拿到邀请码体验腾讯小元：连接器还不多、云电脑非 24 小时、能装 Skill，通话共享屏幕读屏执行最创新，生态接入范围才是制胜点。",
 "tags": [
  "AI 快讯",
  "腾讯小元",
  "PersonalAgent",
  "腾讯"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/xiaoyuan-tietu-20270101/cover.svg",
 "blocks": [
  {
   "type": "p",
   "text": "拿到邀请码体验了一波腾讯小元。连接器还不多，默认连小程序是微信生态优势，连抖音靠云电脑登录；云电脑只能按需唤醒、非 24 小时；能搜索安装 Skill。最创新的是通话共享屏幕，实时看屏听语音指令干活。但读屏没严格壁垒，生态接入范围才是制胜点。你会试吗？"
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20270101/cover.svg",
   "alt": "腾讯小元实测贴图 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20270101/01.svg",
   "alt": "腾讯小元实测贴图 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20270101/02.svg",
   "alt": "腾讯小元实测贴图 3",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20270101/03.svg",
   "alt": "腾讯小元实测贴图 4",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20270101/04.svg",
   "alt": "腾讯小元实测贴图 5",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20270101/05.svg",
   "alt": "腾讯小元实测贴图 6",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20270101/06.svg",
   "alt": "腾讯小元实测贴图 7",
   "caption": ""
  }
 ]
},
{
 "slug": "xiaoyuan-tietu-20261231",
 "section": "notes",
 "date": "2026-12-31",
 "title": "腾讯小元实测贴图",
 "summary": "拿到邀请码实测腾讯小元：连接器、云电脑、Skill 与通话共享屏幕读屏执行，生态接入范围才是制胜点。",
 "tags": [
  "AI 快讯",
  "腾讯小元",
  "PersonalAgent",
  "腾讯"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/xiaoyuan-tietu-20261231/cover.svg",
 "blocks": [
  {
   "type": "p",
   "text": "机缘巧合之下拿到了腾讯小元的邀请码，顺手体验了一波。完整实测见本站《腾讯小元实测》。"
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/cover.svg",
   "alt": "腾讯小元实测贴图快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/01.svg",
   "alt": "腾讯小元实测贴图快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/02.svg",
   "alt": "腾讯小元实测贴图快讯卡 3",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/03.svg",
   "alt": "腾讯小元实测贴图快讯卡 4",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/04.svg",
   "alt": "腾讯小元实测贴图快讯卡 5",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/05.svg",
   "alt": "腾讯小元实测贴图快讯卡 6",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/06.svg",
   "alt": "腾讯小元实测贴图快讯卡 7",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/07.svg",
   "alt": "腾讯小元实测贴图快讯卡 8",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/08.svg",
   "alt": "腾讯小元实测贴图快讯卡 9",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/09.svg",
   "alt": "腾讯小元实测贴图快讯卡 10",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/10.svg",
   "alt": "腾讯小元实测贴图快讯卡 11",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/11.svg",
   "alt": "腾讯小元实测贴图快讯卡 12",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/12.svg",
   "alt": "腾讯小元实测贴图快讯卡 13",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/13.svg",
   "alt": "腾讯小元实测贴图快讯卡 14",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/14.svg",
   "alt": "腾讯小元实测贴图快讯卡 15",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/15.svg",
   "alt": "腾讯小元实测贴图快讯卡 16",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/16.svg",
   "alt": "腾讯小元实测贴图快讯卡 17",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/17.svg",
   "alt": "腾讯小元实测贴图快讯卡 18",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/18.svg",
   "alt": "腾讯小元实测贴图快讯卡 19",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/19.svg",
   "alt": "腾讯小元实测贴图快讯卡 20",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-tietu-20261231/20.svg",
   "alt": "腾讯小元实测贴图快讯卡 21",
   "caption": ""
  }
 ]
},
{
 "slug": "xiaoyuan-shice",
 "section": "notes",
 "date": "2026-12-31",
 "title": "腾讯小元实测",
 "summary": "拿到邀请码实测腾讯小元：连接器尚少、云电脑非 24 小时运转、能装 Skill，通话共享屏幕读屏执行最创新，生态接入范围才是制胜点。",
 "tags": [
  "腾讯小元",
  "PersonalAgent",
  "腾讯",
  "AI 助手",
  "实测"
 ],
 "minutes": 5,
 "detail": "实测",
 "kind": "article",
 "cover": "images/xiaoyuan-shice/cover.svg",
 "blocks": [
  {
   "type": "image",
   "src": "images/xiaoyuan-shice/cover.svg",
   "alt": "腾讯小元实测封面",
   "caption": ""
  },
  {
   "type": "p",
   "text": "机缘巧合之下拿到了腾讯小元的邀请码，顺手体验了一波。"
  },
  {
   "type": "p",
   "text": "在整体 UI 风格上小元与目前国内外主流的 PersonalAgent 并没有什么不同，虚拟形象在屏幕上方正中央，有着自己的动效。"
  },
  {
   "type": "p",
   "text": "小编问了一下小元背后用的是什么模型，和众多 PersonalAgent 一样，依旧神秘感拉满，我猜测可能用的是 Hy4.1 Flash？"
  },
  {
   "type": "p",
   "text": "打开侧边栏可以看到灵感、我的计划、资料库、应用连接等板块，其中值得关注的是我的订单板块，估计小元可以记录并追踪通过他所进行的支付，只不过小编并没有体验这一功能，大家可以等后续放开体验以及扩大使用范围之后进行尝试。"
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-shice/body5.svg",
   "alt": "腾讯小元实测配图",
   "caption": ""
  },
  {
   "type": "p",
   "text": "首先，打开应用连接，可以看到小元还是支持连接不少软件或平台的，与小豆、Today 等并没有什么太大的不同，唯一显眼的可能就是腾讯系的平台，小元默认连接小程序，这一点小元就体现了微信庞大生态的优势，与之作对比的就是小豆能够连接抖音这一功能，二者都是基于自家生态来打通个人 Agent 到主流平台的最后一公里。"
  },
  {
   "type": "p",
   "text": "令人意外的是，小元竟然也能支持连接抖音，小编在看到这个连接器的时候是跟震惊的，但是经过实操下来发现，小元连接抖音是通过云电脑登录抖音来进行操作的，也可以理解，毕竟小元的出身就决定了他不可能像小豆那样丝滑读取你的抖音账号信息，反之亦然。"
  },
  {
   "type": "p",
   "text": "有意思的是，小元会主动问你要不要导入其他 AI 的记忆，在得到你的肯定之后会发给你一串提示词，你只需要把提示词发给其他你常用的 AI 即可，这点还是比较方便的，将平时普通 Agent 设置里的功能主动搬到了台前，省去了用户重新培养记忆的过程。"
  },
  {
   "type": "p",
   "text": "接下来就是最常规的检查云电脑配置，小元的云电脑配置如下图，不过要注意一点，小元的这个云电脑并不像 Muse 的那样能够 24 小时始终在线运行，只能按需唤醒，这一点和小豆以及 GrokBot 等个人 Agent 一样，小编个人感觉，拥有 24 小时全天候在线的云电脑才是 PersonalAgent 的版本答案，这一特点也决定了 Muse 在短期内无可替代的位置。不过鉴于网络环境的问题，这一优势目前无法形成有效的对比，因为国内的这些个人 Agent 云电脑都是按需唤醒的。"
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-shice/body10.svg",
   "alt": "腾讯小元实测配图",
   "caption": ""
  },
  {
   "type": "p",
   "text": "在实测之前，小编得到了不少关于小元无法安装 Skill 的反馈，当时还颇为震惊，不过实测之后小编发现，小元是可以搜索并安装 Skill 的，甚至执行的速度也比较快，这个功能可能是刚刚更新的？"
  },
  {
   "type": "p",
   "text": "接下来要讲的是我觉得小元目前最有创新也最有竞争力的地方：在给小元打电话时会出现一个共享屏幕的弹窗，是不是似曾相识？没错，小元将 Skydive 搬到了手机上，他可以实时共享你的屏幕根据你的语音指令来完成工作，由于时间原因，小编并没有来得及测试小元的执行能力，有读者好奇的话小编可以在下一期详细测试一下这个功能。"
  },
  {
   "type": "p",
   "text": "在值得肯定的同时，大家也要意识到一个问题，读取屏幕并语音实时操作并没有很严格的技术壁垒，其他个人 Agent 也会迅速跟进这一功能。所以小编认为，真正决定了国产 PersonalAgent 天花板的，还是聚合国内各大生态各大平台的能力，这一点在短期内显然很难实现。Muse 为什么这么火？就因为他能够连接很多平台很多生态，在这一方面 Muse 并没有遇到特别明显的壁垒（网上购物平台除外）。"
  },
  {
   "type": "image",
   "src": "images/xiaoyuan-shice/body15.svg",
   "alt": "腾讯小元实测配图",
   "caption": ""
  },
  {
   "type": "p",
   "text": "所以，模型和架构只能决定个人 Agent 的操作能力，接入用户日常生活的范围才是个人 Agent 这个赛道真正的制胜点。"
  },
  {
   "type": "p",
   "text": "最后，对于咱们用户而言，在 PersonalAgent 赛道竞争如此火热的情况下，多多体验，多多白嫖，个人 Agent 的用法还有很多很多，可以用多个个人 Agent 搭配轮询脚本组建自己的工作流，获得近乎于无限 Token 的体验，具体教程可以去看一下我前几天发的 搭建 PersonalAgent 工作流那一篇文章。"
  },
  {
   "type": "p",
   "text": "祝大家新年快乐！"
  }
 ]
},
{
 "slug": "baidu-wenxin-shutdown",
 "section": "notes",
 "date": "2026-12-31",
 "title": "百度文心智能体平台12月31日零点已停运",
 "summary": "百度文心智能体平台已于 2026 年 12 月 31 日 0 点停止运营，用户创建的智能体、插件、工作流、知识库等服务无法使用。",
 "tags": [
  "AI 快讯",
  "百度",
  "文心",
  "智能体"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/baidu-wenxin-shutdown/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "百度文心智能体平台已于2026年12月31日0点停止运营。公告写明，届时用户创建的智能体、插件、工作流、知识库及其他相关服务都无法使用。其实早在8月31日，平台就已关闭智能体创建、做同款与工作流创建入口。"
  },
  {
   "type": "p",
   "text": "在上面搭过东西的人先救资产：盘点自己建过的智能体、知识库与工作流，能导出的设定与资料尽快备份迁移；平台上有收益的，去百度交易平台提现。"
  },
  {
   "type": "p",
   "text": "这是百度智能体生态的一次收缩，新项目别再往里搭了。你在上面搭过智能体吗？"
  },
  {
   "type": "image",
   "src": "images/baidu-wenxin-shutdown/card1.svg",
   "alt": "百度文心智能体平台12月31日零点已停运快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/baidu-wenxin-shutdown/card2.svg",
   "alt": "百度文心智能体平台12月31日零点已停运快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/baidu-wenxin-shutdown/card3.svg",
   "alt": "百度文心智能体平台12月31日零点已停运快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "antigravity-update-20261231",
 "section": "notes",
 "date": "2026-12-31",
 "title": "Antigravity 四项更新：远程智能体扩到免费档",
 "summary": "Google Antigravity 更新会话分叉、交互式 MCP Apps、插件双向同步，远程智能体扩到全部个人计划包括免费档。",
 "tags": [
  "AI 快讯",
  "Antigravity",
  "Google",
  "智能体"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/antigravity-update-20261231/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "Google Antigravity 本轮更新四项：会话分叉、交互式 MCP Apps、插件在桌面端与远程智能体之间双向同步，远程智能体扩到全部个人计划，包括免费档。"
  },
  {
   "type": "p",
   "text": "对普通用户最实在的是最后一条：以前远程智能体是付费档的事，现在免费账号也能用；插件装一次，桌面和远程自动同步，不用两边各装一遍。"
  },
  {
   "type": "p",
   "text": "用法：更新 Antigravity 到最新版（新版逐步推送，可能要等几天），免费档登录个人账号即可开远程智能体。你会用它跑长任务吗？"
  },
  {
   "type": "image",
   "src": "images/antigravity-update-20261231/card1.svg",
   "alt": "Antigravity 四项更新：远程智能体扩到免费档快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/antigravity-update-20261231/card2.svg",
   "alt": "Antigravity 四项更新：远程智能体扩到免费档快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/antigravity-update-20261231/card3.svg",
   "alt": "Antigravity 四项更新：远程智能体扩到免费档快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "cong-ling-ai-01-video",
 "section": "notes",
 "date": "2026-12-31",
 "title": "从零走近 AI 第一期：AI 是怎么训练的？（视频号）",
 "summary": "《从零走近 AI》第一期配套视频已在视频号发布：监督学习靠海量刷题、特征打分认照片。",
 "tags": [
  "从零走近AI",
  "AI科普",
  "视频号"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/cong-ling-ai-01/cover.svg",
 "blocks": [
  {
   "type": "p",
   "text": "《从零走近 AI》第一期配套视频已在视频号发布。完整长文见本站《从零走近 AI 第一期：AI 是怎么训练的？》。"
  },
  {
   "type": "image",
   "src": "images/cong-ling-ai-01/cover.svg",
   "alt": "从零走近 AI 第一期：AI 是怎么训练的？（视频号）快讯卡 1",
   "caption": ""
  }
 ]
},
{
 "slug": "xing41-flash",
 "section": "notes",
 "date": "2026-12-31",
 "title": "8192张昇腾练出285B：中国电信开源 Xing4.1-Flash，智能指数超 DeepSeek-V4.1-Flash-1017",
 "summary": "中国电信开源 Xing4.1-Flash：285B 总参数、17B 激活、原生 100 万 Token 上下文，8192 张昇腾 910C 训练，权重上架 Hugging Face。",
 "tags": [
  "AI 快讯",
  "中国电信",
  "Xing4.1",
  "开源大模型",
  "昇腾"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/xing41-flash/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "中国电信星辰 AGI 实验室昨日开源星辰语义大模型 Xing4.1-Flash：总参数 285B、单次激活 17B，原生 100 万 Token 上下文，主打智能体与编程场景。"
  },
  {
   "type": "p",
   "text": "它用 8192 张昇腾 910C 加国产 MindSpore 框架训练，结构从一开始就围着昇腾的特点设计。官方评测里 AA 智能指数 33 分，超过 DeepSeek-V4.1-Flash-1017 的 31 分。权重已上架 Hugging Face，Apache-2.0 许可，不过 285B 本地跑需要多卡集群，普通用户先看 TeleAI 开放平台。"
  },
  {
   "type": "p",
   "text": "国产算力训国产大模型，这次把权重也放出来了。你更看重开源，还是能直接用的 API？"
  },
  {
   "type": "image",
   "src": "images/xing41-flash/card1.svg",
   "alt": "8192张昇腾练出285B：中国电信开源 Xing4.1-Flash，智能指数超 DeepSeek-V4.1-Flash-1017快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xing41-flash/card2.svg",
   "alt": "8192张昇腾练出285B：中国电信开源 Xing4.1-Flash，智能指数超 DeepSeek-V4.1-Flash-1017快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/xing41-flash/card3.svg",
   "alt": "8192张昇腾练出285B：中国电信开源 Xing4.1-Flash，智能指数超 DeepSeek-V4.1-Flash-1017快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "workbuddy-limitfree",
 "section": "notes",
 "date": "2026-12-31",
 "title": "腾讯 WorkBuddy 两款大模型限免：DeepSeek 与 GLM 同步免费到 1 月 14 日",
 "summary": "腾讯 WorkBuddy 的 DeepSeek-V4.1-Flash 与 GLM-5.3-Flash 同步限时免费到 2027 年 1 月 14 日，每日赠送免费额度。",
 "tags": [
  "AI 快讯",
  "腾讯",
  "WorkBuddy",
  "DeepSeek",
  "GLM"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/workbuddy-limitfree/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "腾讯 WorkBuddy 今天宣布，DeepSeek-V4.1-Flash 和 GLM-5.3-Flash 同步开启两周限时免费，到 2027 年 1 月 14 日，每日赠送免费额度，订阅用户配额更高；Hy4.1 flash 的限免则到 1 月 31 日。"
  },
  {
   "type": "p",
   "text": "个人版和企业旗舰版已全量开放，在客户端模型列表里认准「限时免费」标注切换就能用。两周窗口够把两款都试一遍，你会先切 DeepSeek 还是 GLM？"
  },
  {
   "type": "image",
   "src": "images/workbuddy-limitfree/card1.svg",
   "alt": "腾讯 WorkBuddy 两款大模型限免：DeepSeek 与 GLM 同步免费到 1 月 14 日快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/workbuddy-limitfree/card2.svg",
   "alt": "腾讯 WorkBuddy 两款大模型限免：DeepSeek 与 GLM 同步免费到 1 月 14 日快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/workbuddy-limitfree/card3.svg",
   "alt": "腾讯 WorkBuddy 两款大模型限免：DeepSeek 与 GLM 同步免费到 1 月 14 日快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "grok5-beta",
 "section": "notes",
 "date": "2026-12-31",
 "title": "马斯克官宣 Grok 5 测试版开放",
 "summary": "xAI 新一代模型定名 Grok 5，测试版已向部分特定用户开放收集反馈；基准分数与普通用户入口当时未公布。",
 "tags": [
  "AI 快讯",
  "Grok5",
  "马斯克",
  "xAI"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/grok5-beta/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "马斯克今早确认，xAI 新一代模型定名 Grok 5，测试版已向部分特定用户开放收集反馈。他称该模型在特斯拉与 SpaceX 的部分真实工程基准测试中，已超越所有公开发布的前沿模型。"
  },
  {
   "type": "p",
   "text": "边界先说清：基准名称、分数和对比对象都没公布，「超越」目前只是马斯克本人说法，未经独立验证。入选方式、公开发布日期、价格和 API 也未公布，普通用户暂无入口、无公开报名链接。"
  },
  {
   "type": "p",
   "text": "先别急着信「最强」，等分数和入口都公开。你会等 Grok 5 吗？"
  },
  {
   "type": "image",
   "src": "images/grok5-beta/card1.svg",
   "alt": "马斯克官宣 Grok 5 测试版开放快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/grok5-beta/card2.svg",
   "alt": "马斯克官宣 Grok 5 测试版开放快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/grok5-beta/card3.svg",
   "alt": "马斯克官宣 Grok 5 测试版开放快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "grok-claude-distill",
 "section": "notes",
 "date": "2026-12-31",
 "title": "曝 Grok 偷学 Claude，马斯克回怼：量级微不足道",
 "summary": "纽约时报报道 SpaceX 用 Claude 回答训练 Grok，马斯克回怼称样本量级微不足道；一方爆料一方否认，真相未定。",
 "tags": [
  "AI 快讯",
  "Grok",
  "Claude",
  "马斯克"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/grok-claude-distill/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "《纽约时报》援引现任与前任员工报道称，SpaceX 工程师一年多来用 Claude 的回答训练 Grok，也就是各家明令禁止的「蒸馏」；原计划收集 100 万条编程样本，实际约 10 万条，账号被封后还改用个人账号和第三方服务绕行。"
  },
  {
   "type": "p",
   "text": "马斯克在 X 上回怼：Grok 训练量约 130 万亿 token，这点样本微不足道；并称是他先因「数据污染」短暂切断 Anthropic 访问，特斯拉上周已与 Anthropic 签长期使用协议。Anthropic 与 SpaceX 尚未正式回应。"
  },
  {
   "type": "p",
   "text": "一方爆料、一方否认量级，真相未定。你信哪边？"
  },
  {
   "type": "image",
   "src": "images/grok-claude-distill/card1.svg",
   "alt": "曝 Grok 偷学 Claude，马斯克回怼：量级微不足道快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/grok-claude-distill/card2.svg",
   "alt": "曝 Grok 偷学 Claude，马斯克回怼：量级微不足道快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/grok-claude-distill/card3.svg",
   "alt": "曝 Grok 偷学 Claude，马斯克回怼：量级微不足道快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "qwen-audio-4",
 "section": "notes",
 "date": "2026-12-30",
 "title": "阿里 Qwen-Audio-4 三连发，语音合成登顶全球第一",
 "summary": "阿里 12 月 30 日发布 Qwen-Audio-4 系列三款：实时交互 Live 原生全双工边听边说边聊边办，TTS 在 Artificial Analysis 语音合成与声音复刻登顶全球第一，ASR 识别 153 种语言并实时分离多说话人；三款已通过千问 AI 平台提供 API，Live 每分钟低至 0.18 元。",
 "tags": [
  "AI 快讯",
  "Qwen",
  "阿里",
  "语音模型",
  "千问",
  "AI"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/qwen-audio-4/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "阿里 12 月 30 日发布新一代语音模型 Qwen-Audio-4 系列，一口气三款：实时交互 Live、语音合成 TTS、语音识别 ASR。"
  },
  {
   "type": "p",
   "text": "Live 是原生全双工，能边听边说、边聊边办，在连续对话里执行复杂任务，语音编程可以边说边改、随时取消；TTS 在 Artificial Analysis 语音模型榜拿下语音合成、声音复刻全球第一；ASR 可识别 153 种语言，能实时分离多说话人角色。"
  },
  {
   "type": "p",
   "text": "三款都已通过千问 AI 平台提供 API，Live 每分钟低至 0.18 元；想先体验合成效果，也可以通过 CosyVoice 直接试。"
  },
  {
   "type": "p",
   "text": "来源：阿里官方发布（人民财讯、凤凰网科技、IT之家报道）"
  },
  {
   "type": "image",
   "src": "images/qwen-audio-4/card1.svg",
   "alt": "阿里 Qwen-Audio-4 三连发，语音合成登顶全球第一快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/qwen-audio-4/card2.svg",
   "alt": "阿里 Qwen-Audio-4 三连发，语音合成登顶全球第一快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/qwen-audio-4/card3.svg",
   "alt": "阿里 Qwen-Audio-4 三连发，语音合成登顶全球第一快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "kimi-life-science",
 "section": "notes",
 "date": "2026-12-30",
 "title": "Kimi 生命科学套件上线，20 个科研技能打包",
 "summary": "月之暗面 12 月 30 日推出「Kimi 生命科学」套件，在 Kimi Work 与 Kimi.com 同步上线：20 个专业科研 Skills、连接 10 余个生物医学数据库，支持药物靶点评估、组学分析、蛋白质设计、科研绘图和论文撰写，不用自己训练模型。",
 "tags": [
  "AI 快讯",
  "Kimi",
  "月之暗面",
  "生命科学",
  "科研工具",
  "AI"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/kimi-life-science/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "月之暗面 12 月 30 日推出「Kimi 生命科学」套件，在 Kimi Work 与 Kimi.com 同步上线。安装后可启用 20 个专业科研 Skills，连接 10 余个生物医学数据库，支持药物靶点评估、组学分析、蛋白质设计、科研绘图和论文撰写，不用自己训练模型。"
  },
  {
   "type": "p",
   "text": "这不是又发一个模型，是把技能、数据库和科研流程打包。做生命科学的可以直接试。"
  },
  {
   "type": "p",
   "text": "来源：月之暗面官方宣布（第一财经、新浪财经报道）"
  },
  {
   "type": "image",
   "src": "images/kimi-life-science/card1.svg",
   "alt": "Kimi 生命科学套件上线，20 个科研技能打包快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/kimi-life-science/card2.svg",
   "alt": "Kimi 生命科学套件上线，20 个科研技能打包快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/kimi-life-science/card3.svg",
   "alt": "Kimi 生命科学套件上线，20 个科研技能打包快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "magi-25",
 "section": "notes",
 "date": "2026-12-30",
 "title": "MAGI-2.5 发布，京东云灵境同步首发",
 "summary": "Sand.ai 新一代视频生成模型 MAGI-2.5 于 12 月 30 日凌晨发布，京东云灵境 AIGC 同步首发、API Day0 接入，海外在 Higgsfield 独家上线；官方称动作更稳、皮肤更自然、音频更丰富沉浸、人物表演更细腻。",
 "tags": [
  "AI 快讯",
  "MAGI",
  "AI视频",
  "视频生成",
  "京东云",
  "AI"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/magi-25/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "Sand.ai 新一代视频生成模型 MAGI-2.5 于 12 月 30 日凌晨发布，京东云灵境 AIGC 同步首发上线，京东云提供国产算力推理并完成 API Day0 接入。官方称新版动作更稳、皮肤更自然，音频更丰富沉浸，人物表演更细腻；海外在 Higgsfield 独家上线。"
  },
  {
   "type": "p",
   "text": "昨天刚开源 MAGI-2 基座，今天 2.5 就上线。有入口、有 API，不是期货，效果实测说话。"
  },
  {
   "type": "p",
   "text": "来源：Sand.ai 官方原帖、京东云消息（界面新闻报道）"
  },
  {
   "type": "image",
   "src": "images/magi-25/card1.svg",
   "alt": "MAGI-2.5 发布，京东云灵境同步首发快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/magi-25/card2.svg",
   "alt": "MAGI-2.5 发布，京东云灵境同步首发快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/magi-25/card3.svg",
   "alt": "MAGI-2.5 发布，京东云灵境同步首发快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "codex-reset-final",
 "section": "notes",
 "date": "2026-12-30",
 "title": "Codex 额度连重置五天，今天收官！",
 "summary": "OpenAI 12 月 30 日触发 Codex 第五轮额度重置，北京时间 10 点前推送完，官方明说这是近期最后一次——连送五天到此收官；不同账号生效有先后，到账以用量页为准。",
 "tags": [
  "AI 快讯",
  "Codex",
  "OpenAI",
  "AI编程",
  "额度重置",
  "AI工具"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/codex-reset-final/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "OpenAI 12 月 30 日触发 Codex 第五轮额度重置，北京时间 10 点前推送完。官方明说这是近期最后一次——连送五天到此收官，这一轮额度用好它。不同账号生效有先后，到账以用量页为准。"
  },
  {
   "type": "p",
   "text": "来源：OpenAI Codex 负责人 Tibo 官方 X 帖（北京时间 12 月 30 日 09:37），Gate/BlockBeats 转述互证 https://gate.com/en-us/news/detail/openai-resets-codex-quota-for-5th-straight-day-says-this-is-last-reset-this-17971660"
  },
  {
   "type": "image",
   "src": "images/codex-reset-final/card1.svg",
   "alt": "Codex 额度连重置五天，今天收官！快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/codex-reset-final/card2.svg",
   "alt": "Codex 额度连重置五天，今天收官！快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/codex-reset-final/card3.svg",
   "alt": "Codex 额度连重置五天，今天收官！快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "gemini4-code-stolen",
 "section": "notes",
 "date": "2026-12-30",
 "title": "官方确认：谷歌Gemini4代码被盗！",
 "summary": "圣诞夜攻击者利用员工凭据漏洞闯入谷歌独立云端测试环境，复制 Gemini 4 Hydrogen 与 Carbon 两版已发布模型代码；谷歌官方披露未发现用户数据被访问，未发布模型未被碰，是否含权重官方没说。",
 "tags": [
  "AI 快讯",
  "Gemini",
  "谷歌",
  "AI",
  "网络安全",
  "大模型"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/gemini4-code-stolen/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "圣诞夜，攻击者利用员工凭据漏洞闯入谷歌独立云端测试环境，复制了 Gemini 4 Hydrogen 与 Carbon 两版已发布模型代码。谷歌 12 月 29 日官方披露：已封堵访问、配合执法调查，产品正常运行，未发现客户、用户或训练数据被访问，未发布模型未被碰。是否含权重，官方没说。"
  },
  {
   "type": "p",
   "text": "主打网络安全的谷歌，这次栽在员工凭据上。丢的是已发布版代码，不是你的数据。真正要盯的，是权重到底丢没丢。"
  },
  {
   "type": "p",
   "text": "来源：Google 官方博客 https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/ ；原文首发于公众号 ZJackie：https://mp.weixin.qq.com/s/zj1y_9O3zMf1iZfD0B_9oA"
  },
  {
   "type": "image",
   "src": "images/gemini4-code-stolen/card1.svg",
   "alt": "Gemini 4 代码被盗快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/gemini4-code-stolen/card2.svg",
   "alt": "Gemini 4 代码被盗快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/gemini4-code-stolen/card3.svg",
   "alt": "Gemini 4 代码被盗快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "ai-how-trained-20261229",
 "section": "notes",
 "date": "2026-12-29",
 "title": "AI是怎么训练的？",
 "summary": "手机相册没写文件名，搜一个“猫”字怎么就翻出来了？以监督学习为例，讲清 AI 靠海量刷题、特征打分认照片。",
 "cover": "images/cong-ling-ai-01/cover.svg",
 "tags": [
  "AI 快讯"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "blocks": [
  {
   "type": "p",
   "text": "下面以最常见的监督学习为例：先给它看很多很多标好答案的猫照片，再靠刷题打分一点点变准。完整长文见本站《从零走近 AI 第一期：AI 是怎么训练的？》。"
  },
  {"type":"image","src":"images/cong-ling-ai-01/cover.svg","alt":"AI是怎么训练的封面","caption":""}
 ]
},
{
 "slug": "cong-ling-ai-01",
 "section": "notes",
 "date": "2026-12-29",
 "title": "从零走近 AI 第一期：AI 是怎么训练的？",
 "summary": "手机相册没写文件名，搜一个“猫”字怎么就翻出来了？以监督学习为例，讲清 AI 靠海量刷题、特征打分认照片，和老程序写死规矩的区别，顺带看一眼隐私开关。",
 "tags": [
  "从零走近AI",
  "AI科普",
  "监督学习",
  "机器学习",
  "人工智能"
 ],
 "minutes": 6,
 "detail": "AI 科普 · 系列 01",
 "kind": "article",
 "cover": "images/cong-ling-ai-01/cover.svg",
 "blocks": [
  {
   "type": "p",
   "text": "下面以最常见的监督学习为例，先看它怎么用标好答案的数据刷题——训练不止这一种，但这是最容易看懂的一条路。"
  },
  {
   "type": "p",
   "text": "你现在就可以拿起手机，打开相册，往顶部的搜索框里敲一个“猫”字，或者敲“海”“花”“发票”。"
  },
  {
   "type": "p",
   "text": "几秒钟后，屏幕里多半会跳出几张甚至几十张你前两年随手拍的照片。"
  },
  {
   "type": "p",
   "text": "稍微停下来想一秒，这件事其实挺反常的。你拍完照片，手机默认存下来的文件名通常是一串冰冷的编号，比如 IMG_20230812_1842.jpg。你从来没手动把这张图改名叫“小区门口橘猫”，也没专门建过一个叫“猫”的文件夹。"
  },
  {
   "type": "p",
   "text": "文件名里根本没有“猫”字，手机是怎么知道画面里蹲着一只猫的？"
  },
  {
   "type": "image",
   "src": "images/cong-ling-ai-01/body01-filename.svg",
   "alt": "从零走近AI第一期配图1",
   "caption": ""
  },
  {
   "type": "p",
   "text": "你每天都在无意间用这个功能，而它背后站着的，就是大家最近天天挂在嘴边的人工智能。"
  },
  {
   "type": "h2",
   "text": "01 先看差别，以前的电脑程序为什么干不了这活"
  },
  {
   "type": "p",
   "text": "想弄懂人工智能到底是什么，最省事的办法就是把它和以前那种老式电脑程序放在一起比。"
  },
  {
   "type": "p",
   "text": "老式电脑程序非常听话，也极其死板。程序员得提前把每一条规矩写得清清楚楚，电脑只管照章办事。"
  },
  {
   "type": "p",
   "text": "打个比方，你在电脑文件夹里搜“猫”，传统搜索只会老老实实翻看每一个文件的名字。文件名里带着“猫”，它就拎出来。文件名叫 IMG_20230812.jpg，就算画面里那只猫把整个屏幕都占满了，传统搜索也会两手一摊，告诉你找不到。"
  },
  {
   "type": "p",
   "text": "有人可能会想，那程序员直接写几条规矩教电脑认猫行不行？"
  },
  {
   "type": "p",
   "text": "真动起手来你就会发现，这活根本写不完。你可以写“有两个尖耳朵、长胡须、四条腿的就是猫”。可下一秒照片里的猫侧着身子睡觉，耳朵压平了，胡须拍糊了，腿全缩在身子底下。你再补规矩，猫又钻进了纸箱里只露半张脸。"
  },
  {
   "type": "p",
   "text": "更麻烦的是，尖耳朵加四条腿，搞不好把邻居家的狐狸犬或者沙发上的毛绒玩偶也一起算进去了（手机相册偶尔真会把萨摩耶或者玩偶认成猫，谁用谁知道）。"
  },
  {
   "type": "image",
   "src": "images/cong-ling-ai-01/body02-rules.svg",
   "alt": "从零走近AI第一期配图2",
   "caption": ""
  },
  {
   "type": "p",
   "text": "现实世界里的一只猫，角度、光线、花色和姿势有无数种变化，靠人一条条写死规则，写到天荒地老也穷举不完。"
  },
  {
   "type": "table",
   "caption": "",
   "headers": [
    "对比维度",
    "传统电脑程序",
    "人工智能（以相册识图为例）"
   ],
   "rows": [
    [
     "怎么干活",
     "照着人提前写死的规则一条条执行",
     "看过海量带答案的例子，自己总结规律"
    ],
    [
     "遇到没见过的情况",
     "规则没写到就直接卡住或报错",
     "照着学过的特征去比对，给出匹配分数"
    ],
    [
     "结果长什么样",
     "要么完全符合，要么完全不符合",
     "按分数高低排序，分数够高就归进搜索结果"
    ]
   ]
  },
  {
   "type": "p",
   "text": "说到这里，人工智能最核心的那层窗户纸其实就捅破了。"
  },
  {
   "type": "callout",
   "title": "注释｜人工智能（AI）",
   "text": "泛指让机器去完成原本通常要靠人动脑才能干的活，比如认照片里的东西、听懂语音或者写一段通顺的话。它后面包含很多种具体技术，今天咱们在手机和聊天软件里最常碰到的，大多靠大量数据训练出来。"
  },
  {
   "type": "h2",
   "text": "02 它到底怎么认出猫，靠的是海量刷题和打分"
  },
  {
   "type": "p",
   "text": "既然写死规则行不通，工程师换了个彻底不一样的思路。"
  },
  {
   "type": "p",
   "text": "你小时候认猫，大人也不会拿尺子量完耳朵角度再给你背定义。大人就是牵着你走在路上，指着这只说这是猫，指着那只也说这是猫，再指着旁边的狗说这叫狗。见过几十回以后，就算碰到一只品种全新的无毛猫，你一眼还是能认出来。"
  },
  {
   "type": "p",
   "text": "现代人工智能认照片，走的就是这条路，技术上把这套让机器自己看例子学规律的办法叫做机器学习。"
  },
  {
   "type": "callout",
   "title": "注释｜机器学习",
   "text": "人工智能里最核心的一类方法。工程师不再替程序写死每一条判断条件，而是准备几十万甚至上千万张标好答案的照片，让算法反复看，自己摸索出不同事物在画面里的常见特征。"
  },
  {
   "type": "p",
   "text": "具体到你手机里的相册搜图，整个过程大概分成两步。"
  },
  {
   "type": "p",
   "text": "第一步发生在软件出厂或升级之前，叫做训练。工程师把海量提前标好标签的照片喂给模型，告诉它这批图里都有猫，那批图里都没有。"
  },
  {
   "type": "p",
   "text": "模型一开始完全是瞎猜，猜错了系统就给它纠偏，调整内部一大堆数字参数。猜错几百万次、调了几百万轮之后，模型慢慢摸出了一套人眼说不清、但算起来很准的规律。比如什么样的轮廓组合、毛发纹理和五官排布，凑在一起大概率是一只猫。"
  },
  {
   "type": "image",
   "src": "images/cong-ling-ai-01/body03-training.svg",
   "alt": "从零走近AI第一期配图3",
   "caption": ""
  },
  {
   "type": "p",
   "text": "第二步就发生在你平时拍完照以后。模型扫过你相册里的新照片，它眼里没有“可爱”或者“毛茸茸”这种感受，它只负责把画面拆成数字特征，和自己学过的规律逐一比对，最后算出一个分数。"
  },
  {
   "type": "p",
   "text": "注意这里用的是分数。打个比方，模型扫完你拍的橘猫，可能给“猫”这一栏打出 92 分，给“狗”打 15 分，给“沙发”打 60 分（这里只是举个例子方便理解，实际软件内部算的是概率数值）。"
  },
  {
   "type": "p",
   "text": "分数超过了手机设定的门槛，系统就在后台悄悄给这张照片挂上一个看不见的标记。等你哪天在搜索框里敲下“猫”字，手机就把所有“猫”这一栏分数够高的照片瞬间拎出来排成一排。"
  },
  {
   "type": "p",
   "text": "这也顺手解释了一个特别有意思的现象。为什么相册偶尔会把一只毛茸茸的白狗、或者沙发上印着猫脸的抱枕也混进搜索结果里？"
  },
  {
   "type": "p",
   "text": "手机没坏。抱枕上那张猫脸刚好触发了不少“像猫”的特征，模型算完觉得它得了七八十分，勉强过了线，就顺手一起塞给你看了。它并不真的知道抱枕是布做的、不会吃猫粮，它只认自己算出来的分数。"
  },
  {
   "type": "h2",
   "text": "03 趁现在随手试一试，顺便盯一眼隐私开关"
  },
  {
   "type": "p",
   "text": "光听我说没意思，你可以现在就拿手里的手机做个一分钟小实验。"
  },
  {
   "type": "p",
   "text": "不管你用的是 iPhone 自带的“照片”，还是华为图库、小米相册、OPPO 或 vivo 的系统相册，现在大多自带搜索功能。打开相册点放大镜，先后搜两个词。"
  },
  {
   "type": "image",
   "src": "images/cong-ling-ai-01/body04-scoring.svg",
   "alt": "从零走近AI第一期配图4",
   "caption": ""
  },
  {
   "type": "p",
   "text": "第一个词搜具体的东西，比如“猫”“花”或者“发票”。看看它翻出来的照片准不准，有没有把几年前你自己都忘了的一张图挖出来。"
  },
  {
   "type": "p",
   "text": "第二个词换个稍微抽象点的场景，比如“下雨”“海边”或者“聚餐”。仔细翻翻排在最后的那几张，十有八九能抓到一两张它认错的“漏网之鱼”。"
  },
  {
   "type": "p",
   "text": "抓到那张认错的图时，你可以笑着看一眼，它大概长了哪一点和你要找的东西特别像。那一刻你看到的，就是 AI 打分机制最真实的样子。"
  },
  {
   "type": "p",
   "text": "顺带提一句和隐私相关的实在话。很多人搜完“身份证”或者“银行卡”，看到照片瞬间全冒出来，心里会咯噔一下，担心手机是不是把隐私照片全传到外面服务器让人看了。"
  },
  {
   "type": "p",
   "text": "不同品牌手机的处理方式不完全一样。目前不少主流手机的基础相册识图和分类，默认会在手机本地芯片上直接算完，照片本身不用传走。不过一旦你开着手机云相册同步，或者装了第三方网盘自动备份，原图就会按设置传去云端。"
  },
  {
   "type": "image",
   "src": "images/cong-ling-ai-01/body05-pillow.svg",
   "alt": "从零走近AI第一期配图5",
   "caption": ""
  },
  {
   "type": "p",
   "text": "平时如果你习惯拍身份证、户口本或者病历单留底，最好抽空进手机相册设置里看一眼，弄清楚云同步开没开、有没有把私密照片放进相册自带的隐私加密相簿。弄明白边界，用着才踏实。"
  },
  {
   "type": "p",
   "text": "讲到这里，你大概已经能用自己的话跟朋友解释人工智能是什么了。老程序照着死规矩办事，今天主流的 AI 则靠刷海量例题、算特征分数来做判断。"
  },
  {
   "type": "p",
   "text": "不过聊完相册搜图，一个新的疑问很快就会冒出来。认出一张照片里有没有猫，充其量算帮东西贴个标签。可现在大家天天用的豆包、DeepSeek、Kimi 这些聊天软件，你发一句话过去，它三秒就能回你一整段条理清楚的中文，还能陪你聊天、改周报、出菜谱。"
  },
  {
   "type": "p",
   "text": "它既不是在给照片贴标签，背后又没有真人躲在机房里敲键盘，聊天 AI 到底是怎么把字一句句说出来的？下一期，咱们就从一个简单的填空游戏开始聊。"
  },
  {
   "type": "h2",
   "text": "评论区聊聊"
  },
  {
   "type": "p",
   "text": "你刚才在手机相册里搜了哪个词？它翻出来最准的一张，或者认得最离谱的一张是什么？来评论区晒晒你抓到的“翻车现场”。"
  },
  {
   "type": "image",
   "src": "images/cong-ling-ai-01/body06-privacy-switch.svg",
   "alt": "从零走近AI第一期配图6",
   "caption": ""
  },
  {"type": "image", "src": "images/cong-ling-ai-01/body07-privacy2.svg", "alt": "从零走近AI第一期配图7", "caption": ""},
{"type": "image", "src": "images/cong-ling-ai-01/body08-next.svg", "alt": "从零走近AI第一期配图8", "caption": ""},
{
   "type": "p",
   "text": "原文首发于公众号 ZJackie：https://mp.weixin.qq.com/s/bdZmuI78WB_ixMh9O6bghA"
  }
 ]
},
{
 "slug": "tencent-xiaoyuan",
 "section": "notes",
 "date": "2026-12-29",
 "title": "腾讯小元上架App Store：下载免费，体验要邀请码",
 "summary": "腾讯元宝团队的个人 AI 助手「小元」12月29日上架苹果中国区 App Store，免费下载、邀请制体验：云电脑代操作替你办事，账号与元宝互通继承记忆，与小豆、小美、Today 同台打擂台。",
 "tags": [
  "AI 快讯",
  "腾讯小元",
  "腾讯元宝",
  "AI 助手",
  "个人智能体",
  "科技资讯"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/tencent-xiaoyuan/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "腾讯元宝团队的个人AI助手「小元」12月29日上架苹果中国区App Store，免费下载，但目前邀请制体验：有邀请码直接输入开始，没码在App内申请排队等候，公开码多已失效，别买码。"
  },
  {
   "type": "p",
   "text": "它和元宝问答不同，主打替你办事：云电脑代操作开网页填表下单，账号与元宝互通、继承记忆。这下个人AI同台打擂台了：字节小豆靠豆包生态、能授权代打电话，美团小美守本地生活外卖订餐，Today走主动简报路线——拼的不是会聊天，是谁真能替你把事办完。安卓版上线时间未公布，涉及支付务必二次确认。"
  },
  {
   "type": "p",
   "text": "来源：App Store 中国区 https://apps.apple.com/cn/app/id6826061699"
  },
  {
   "type": "image",
   "src": "images/tencent-xiaoyuan/card1.svg",
   "alt": "腾讯小元快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/tencent-xiaoyuan/card2.svg",
   "alt": "腾讯小元快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/tencent-xiaoyuan/card3.svg",
   "alt": "腾讯小元快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "moore-threads-mdc2026",
 "section": "notes",
 "date": "2026-12-29",
 "title": "摩尔线程 十余款新品：国产 GPU 集群升级，全冲 AI 算力",
 "summary": "摩尔线程在北京 MDC 2026 发布十余款新品：训练旗舰 MTT S6000、256 颗全互联液冷超节点 C256、夸娥十万卡集群、推理 T1000 与个人 AI 显卡 S180 96GB，整套冲 AI 算力。",
 "tags": [
  "AI 快讯",
  "摩尔线程",
  "国产 GPU",
  "AI 算力",
  "大模型训练",
  "科技资讯"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/moore-threads-mdc2026/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "12 月 29 日，摩尔线程在北京 MDC 2026 发布十余款新品，这波主线就一条：AI 算力。"
  },
  {
   "type": "p",
   "text": "AI 训练：旗舰 MTT S6000，144GB 显存，AI 算力是上一代 S5000 的 3 倍，FP4–FP64 全精度。256 颗 S6000 全互联的液冷 AI 超节点 C256，算力 610 PFLOPS、37TB 统一显存；基于它的夸娥十万卡级集群，总算力 240 EFLOPS，面向十万亿参数大模型训练。"
  },
  {
   "type": "p",
   "text": "AI 推理：192GB 显存的 MTT T1000 和 32 卡超节点 C32，跑大模型推理与生成。具身智能有全栈平台 MT LambdaX，个人 AI 有 96GB 显存的 MTT S180。"
  },
  {
   "type": "p",
   "text": "国产化一侧，「庐山」工程公开首片国产晶圆，设计、制造、封测到集群全链条本土化；MUSA 开发者超 100 万，MUSA 6 支持 Windows / WSL。"
  },
  {
   "type": "p",
   "text": "边界说清：C256 训练吞吐达国际旗舰 106% 等性能数字为厂商口径，未独立验证；S180 等价格与上市时间现场未公布。"
  },
  {
   "type": "p",
   "text": "我的看法：这不是发一张显卡，是把 AI 训练、推理、超节点、十万卡集群整套端上桌。能不能打，等实测和交付说话。"
  },
  {
   "type": "p",
   "text": "来源：澎湃新闻 https://thepaper.cn/newsDetail_forward_34806615 ；IT之家现场 https://ithome.com/1/048/933.htm"
  },
  {
   "type": "image",
   "src": "images/moore-threads-mdc2026/card1.svg",
   "alt": "摩尔线程快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/moore-threads-mdc2026/card2.svg",
   "alt": "摩尔线程快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/moore-threads-mdc2026/card3.svg",
   "alt": "摩尔线程快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "codex-ios-preview",
 "section": "notes",
 "date": "2026-12-29",
 "title": "Codex 手机上能做 iOS App 了：不用 Mac 先实时预览试玩，真装机仍需 Mac",
 "summary": "OpenAI 给 Codex Cloud 加了 iPhone / iPad App 实时预览：在 ChatGPT 手机版描述 App，预览出现在对话旁可点按试玩边改边看；预览跑 SwiftUI 子集，真机安装仍需 Mac + Xcode。",
 "tags": [
  "AI 快讯",
  "Codex",
  "OpenAI",
  "iOS App",
  "ChatGPT",
  "科技资讯"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/codex-ios-preview/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "OpenAI 给 Codex Cloud 加了 iPhone / iPad App 实时预览，12 月 28 日上线。"
  },
  {
   "type": "p",
   "text": "在 ChatGPT 手机版里描述你想要的 App，预览直接出现在对话旁边，能点、能试。按钮位置不顺手，说一声让它改，改完立刻再试一遍，全程不用碰 Mac。"
  },
  {
   "type": "p",
   "text": "入口：ChatGPT 手机版 → Codex → 选云端环境 → 描述 App 并让它给出预览。可以从 GitHub 仓库开始，也可以从零开始。Plus / Pro / Business 档、已有 Codex Cloud 权限的用户可用。"
  },
  {
   "type": "p",
   "text": "边界也说清：预览是在浏览器里跑 SwiftUI 子集，链接不会把 App 装进手机。构建、签名、真机安装，仍然需要 Mac 上的 Xcode。"
  },
  {
   "type": "p",
   "text": "我的看法：原型验证这一步不用 Mac 了，先在手机上把想法跑通，上架前的最后一公里再找 Mac。对没有 Mac 的人，这是实打实的门槛下降。"
  },
  {
   "type": "p",
   "text": "来源：OpenAI 官方 @OpenAIDevs https://x.com/OpenAIDevs/status/2137619269257191865"
  },
  {
   "type": "image",
   "src": "images/codex-ios-preview/card1.svg",
   "alt": "Codex iOS 预览快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/codex-ios-preview/card2.svg",
   "alt": "Codex iOS 预览快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/codex-ios-preview/card3.svg",
   "alt": "Codex iOS 预览快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "antigravity-reset-20261229",
 "section": "notes",
 "date": "2026-12-29",
 "title": "Antigravity又重置了！全体Gemini配额回血",
 "summary": "官方负责人 Varun Mohan 12月29日早上05:11发帖：全体 Antigravity 用户的 Gemini 配额再次重置，每周刷新时间不变，年底用 Neon 和 Helium 最后冲刺。",
 "tags": ["AI 快讯","Antigravity","Gemini","Google AI","免费额度","科技资讯"],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/antigravity-reset-20261229/card1.svg",
 "blocks": [
  {"type":"p","text":"Antigravity 又重置了。"},
  {"type":"p","text":"官方负责人 Varun Mohan 今早 05:11 发帖宣布：全体 Antigravity 用户的 Gemini 配额再次重置，每周刷新时间不变。"},
  {"type":"p","text":"原话的意思很直白：年底最后几天，给所有人一次用 Neon 和 Helium 冲刺的机会。"},
  {"type":"p","text":"先说清口径：这是额外重置，不等于每周刷新时间改了，原帖也没公布具体配额数字。打开 Antigravity 选 Neon 或 Helium 直接用，无需手动领取。"},
  {"type":"p","text":"我的判断：额度刚回血，年底有活的现在开跑最划算，别等下个周期才想起来用。"},
  {"type":"p","text":"来源：https://x.com/_mohansolo/status/2137657618319728735"},
  {"type":"image","src":"images/antigravity-reset-20261229/card1.svg","alt":"Antigravity重置快讯卡 1","caption":""},
  {"type":"image","src":"images/antigravity-reset-20261229/card2.svg","alt":"Antigravity重置快讯卡 2","caption":""},
  {"type":"image","src":"images/antigravity-reset-20261229/card3.svg","alt":"Antigravity重置快讯卡 3","caption":""}
 ]
},
{
 "slug": "qianwen-invite-1b-token",
 "section": "notes",
 "date": "2026-12-29",
 "title": "千问邀好友最高送10亿Token！",
 "summary": "千问邀好友最高送10亿Token：每邀1位新用户双方各得1亿，是App积分不是API额度，有效期到2027年1月18日。",
 "cover": "images/qianwen-invite-1b-token/card1.svg",
 "tags": [
  "AI 快讯",
  "千问"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "blocks": [
  {
   "type": "p",
   "text": "千问搞了个「千问Go！年终加油季」，每成功邀请1位新用户，你和好友各得1亿Token加量卡，最多邀10人、最高10亿。这是千问App内的积分额度，不是现金，也不是API额度，有效期到2027年1月18日。平时就用千问的顺手邀很划算，不用的别硬装。"
  },
  {"type":"image","src":"images/qianwen-invite-1b-token/card1.svg","alt":"千问邀好友快讯卡 1","caption":""},
  {"type":"image","src":"images/qianwen-invite-1b-token/card2.svg","alt":"千问邀好友快讯卡 2","caption":""},
  {"type":"image","src":"images/qianwen-invite-1b-token/card3.svg","alt":"千问邀好友快讯卡 3","caption":""}
 ]
},
{
  "slug": "2009-dont-reject",
  "section": "essays",
  "date": "2026-12-28",
  "title": "2009年深夜，千万别点那个“拒收”",
  "summary": "竖屏悬疑短片：2009 年深夜，一封本该拒收的东西摆在面前，点下去之后，事情开始不对劲。",
  "tags": ["随笔", "悬疑短剧", "穿越", "AI", "视频"],
  "minutes": 3,
  "detail": "悬疑短片",
  "kind": "article",
  "cover": "images/2009-dont-reject/cover.svg",
  "blocks": [
    { "type": "p", "text": "2009 年深夜，千万别点那个“拒收”。" },
    { "type": "video", "src": "https://media.zjackie.com/2009-dont-reject-web.mp4", "poster": "images/2009-dont-reject/cover.svg", "caption": "竖屏悬疑短片 · 约 2 分 36 秒" },
    { "type": "p", "text": "已在视频号发布，网站同步收录。" }
  ]
},
{
 "slug": "kimi-k32flash-api",
 "section": "notes",
 "date": "2026-12-28",
 "title": "Kimi K3.2 Flash 的 API 上线了：输入 2 元，缓存只要 0.04 元",
 "summary": "Kimi K3.2 Flash 模型 12 月 22 日已发布，今天新的是 API 正式上线 Kimi 开放平台：每百万 token 输入 2 元、输出 8 元、缓存命中 0.04 元，1M 上下文，权重还没开放。",
 "tags": [
  "AI 快讯",
  "Kimi",
  "月之暗面",
  "API",
  "大模型",
  "科技资讯"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/kimi-k32flash-api/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "先分清时间：Kimi K3.2 Flash 模型是 12 月 22 日发布的，今天 12 月 28 日新的是 API 正式上线 Kimi 开放平台。"
  },
  {
   "type": "p",
   "text": "价格按每百万 token 算：输入 2 元，输出 8 元，命中缓存的输入只要 0.04 元，只有输入价的 2%。1M 上下文，图片和视频都能吃，推理强度有 low、medium、high、xhigh、max 五档。"
  },
  {
   "type": "p",
   "text": "官方提醒也实在：max 档容易过度思考，日常建议 medium 或 high，最难的任务再开 xhigh 或 max，不然便宜牌价会被冗长思考吃掉。"
  },
  {
   "type": "p",
   "text": "入口是 platform.kimi.com，模型 ID 是 kimi-k3.2-flash，按量计费、和会员分开。权重还没开放，别当成已开源。"
  },
  {
   "type": "p",
   "text": "我的判断：这价适合高频跑量、批量处理和当子 Agent 干活；复杂规划和审查还是交给 Pro 搭档，别指望一个 Flash 全包。"
  },
  {
   "type": "image",
   "src": "images/kimi-k32flash-api/card1.svg",
   "alt": "Kimi K3.2 Flash API上线快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/kimi-k32flash-api/card2.svg",
   "alt": "Kimi K3.2 Flash API上线快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/kimi-k32flash-api/card3.svg",
   "alt": "Kimi K3.2 Flash API上线快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "grok48-aa568",
 "section": "notes",
 "date": "2026-12-28",
 "title": "马斯克提前透露：Grok 4.8 56.8分",
 "summary": "Grok 4.8 还没发布，马斯克 12 月 27 日在 X 提前贴图表：1.8T 循环候选在 Artificial Analysis 智能指数 56.8 分排第 6，现役 4.7 只有 34.4，涨约 65.1%。内部图表、AA 未独立公布条目、尚未独立验证，Beta 未发布普通用户还用不上。",
 "tags": ["AI 快讯", "Grok", "马斯克", "xAI", "大模型", "科技资讯"],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/grok48-aa568/card1.svg",
 "blocks": [
  {"type": "p", "text": "先说清：Grok 4.8 还没发布。马斯克 12 月 27 日在 X 上提前贴了图表，透露 Grok 4.8 的 1.8T 循环候选在 Artificial Analysis 智能指数拿到 56.8 分，图表里排第 6。现役 Grok 4.7 只有 34.4，一代涨 22.4 分，约 +65.1%。"},
  {"type": "p", "text": "但这是马斯克贴的内部图表，AA 还没独立公布 Grok 4.8 条目，尚未独立验证。他原话是“这是上次 AA 测试，之后又改进了很多”。"},
  {"type": "p", "text": "普通用户现在还用不上，Beta 未发布，入口和价格都没公布。"},
  {"type": "p", "text": "我的判断：56.8 是真原帖、真图表，值得记下；但别当成已发布、已验证的实力。等 Beta 能上手、第三方复跑，再看是不是真追上来了。"},
  {"type": "image", "src": "images/grok48-aa568/card1.svg", "alt": "Grok 4.8 56.8分快讯卡 1", "caption": ""},
  {"type": "image", "src": "images/grok48-aa568/card2.svg", "alt": "Grok 4.8 56.8分快讯卡 2", "caption": ""},
  {"type": "image", "src": "images/grok48-aa568/card3.svg", "alt": "Grok 4.8 56.8分快讯卡 3", "caption": ""}
 ]
},
{
 "slug": "antdigital-1000-credit",
 "section": "notes",
 "date": "2026-12-28",
 "title": "蚂蚁数科白送1000分，约2000次对话，20+模型随便切",
 "summary": "蚂蚁数科大模型服务平台新客免费版 ¥0、限领 1 次，给 1000 Credit，官方估算约 2000 次对话；Ling、Qwen、DeepSeek、Kimi、GLM、MiniMax 等 20+ 模型统一结算，1 个 Key 兼容 OpenAI 接口，点数到期清零。",
 "tags": [
  "AI 快讯",
  "蚂蚁数科",
  "免费额度",
  "国产模型",
  "API"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/antdigital-1000-credit/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "蚂蚁数科大模型服务平台新客免费版 ¥0，限领 1 次，给 1000 Credit。"
  },
  {
   "type": "p",
   "text": "官方估算约 2000 次对话，或约 48 张高清图、约 10 秒视频。一份额度统一结算，Ling、Qwen、DeepSeek、Kimi、GLM、MiniMax 等 20+ 主流模型随便切，1 个 Key 兼容 OpenAI 接口接 Agent 和编程工具。"
  },
  {
   "type": "p",
   "text": "我的判断：价值不在 1000 分本身，在于不用逐家注册充值就能横向比国产模型。注意点数到期清零，领了就用，别囤。"
  },
  {
   "type": "p",
   "text": "入口：maas.antdigital.com 注册登录选免费版，订阅后立即可用。"
  },
  {
   "type": "image",
   "src": "images/antdigital-1000-credit/card1.svg",
   "alt": "蚂蚁数科 1000 Credit 快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/antdigital-1000-credit/card2.svg",
   "alt": "蚂蚁数科 1000 Credit 快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/antdigital-1000-credit/card3.svg",
   "alt": "蚂蚁数科 1000 Credit 快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "anthropic-device-detection",
 "section": "notes",
 "date": "2026-12-28",
 "title": "Claude 藏了设备检测？官方证实：反滥用测试已关闭",
 "summary": "Claude Desktop 被拆出隐藏模块 Umber Finch，Anthropic 工程师 Addy Osmani 证实是针对部分账号的反滥用测试、未读聊天、已关闭；153 次查询为离线拆解，真实服务端只请求 26 项，未告知、无开关的争议仍在。",
 "tags": [
  "AI 快讯",
  "Claude",
  "Anthropic",
  "隐私",
  "大模型"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/anthropic-device-detection/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "Claude Desktop 被拆出一个隐藏模块 Umber Finch，Anthropic 工程师 Addy Osmani 证实了：这是针对部分账号的反滥用测试，打击账号农场和违规转售，没读聊天记录，测试已经关闭。"
  },
  {
   "type": "p",
   "text": "离线拆解跑出 153 次查询、136 个字段，查硬件标识、TPM、代理、hosts、监听端口和调试工具，还统计 5 秒内按键鼠标次数（不记内容和坐标）。但口径要说清：153 次是离线测试，真实交互中服务端只请求 26 项，也没发现它读聊天或本地文件。"
  },
  {
   "type": "p",
   "text": "争议不在反滥用本身，在没提前告知、没手动开关。上报什么、留多久、是否触发过封号，官方还没公开；macOS 版模块文件仍在客户端里。官方说若正式上线会公布原理，那就等它把话说全。"
  },
  {
   "type": "image",
   "src": "images/anthropic-device-detection/card1.svg",
   "alt": "Claude 设备检测快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/anthropic-device-detection/card2.svg",
   "alt": "Claude 设备检测快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/anthropic-device-detection/card3.svg",
   "alt": "Claude 设备检测快讯卡 3",
   "caption": ""
  }
 ]
},
{
 "slug": "perplexity-free-orchestrator",
 "section": "notes",
 "date": "2026-12-28",
 "title": "Perplexity两模型免费到1月底",
 "summary": "Perplexity 付费用户在 Mac/Windows 应用或 CLI 选 DeepSeek V4.1 Flash 或亚马逊 Ergo 1.0 作编排器，Token 不收费至 2027 年 1 月 31 日；仅限 Pro/Max/Enterprise，网页版和免费账号不在内。",
 "tags": [
  "AI 快讯",
  "Perplexity",
  "DeepSeek",
  "AI 编程",
  "免费额度"
 ],
 "minutes": 1,
 "detail": "AI 快讯",
 "cover": "images/perplexity-free-orchestrator/card1.svg",
 "blocks": [
  {
   "type": "p",
   "text": "Perplexity 这次直接免了两个模型的 Token 费。"
  },
  {
   "type": "p",
   "text": "DeepSeek V4.1 Flash 和亚马逊 Ergo 1.0，只要在 Mac / Windows 应用或 CLI 里选作编排器（总指挥模型），消耗的 Token 就不收费，一直免到 2027 年 1 月 31 日。原价一个是 $0.30 / $1.20、一个是 $1.00 / $3.00（每百万 Token 输入/输出），长时间跑编程智能体，这部分恰恰最烧钱。"
  },
  {
   "type": "p",
   "text": "注意范围：只限 Pro / Max / Enterprise 付费订阅，网页版和免费账号不在活动内；派给其他模型的活仍正常计费。还能叠加此前的 10 万点节日额度，不过那笔 1 月 2 日就先到期。"
  },
  {
   "type": "p",
   "text": "已经在付 Perplexity 的，1 月把重活切过去跑，等于白嫖五周。来源：Perplexity 官方 X 帖。"
  },
  {
   "type": "image",
   "src": "images/perplexity-free-orchestrator/card1.svg",
   "alt": "Perplexity 快讯卡 1",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/perplexity-free-orchestrator/card2.svg",
   "alt": "Perplexity 快讯卡 2",
   "caption": ""
  },
  {
   "type": "image",
   "src": "images/perplexity-free-orchestrator/card3.svg",
   "alt": "Perplexity 快讯卡 3",
   "caption": ""
  }
 ]
},
{
  "slug": "unmanned-mining-truck",
  "section": "notes",
  "date": "2026-12-28",
  "title": "没驾驶室！300辆矿卡零下30多度自己跑",
  "summary": "内蒙古呼伦贝尔零下30多度，300辆“华能睿驰”无人矿卡在露天矿穿梭：华能、徐工、国家电网、华为联合打造，全国首型取消驾驶室纯电无人矿卡，90吨级、-40℃作业、6分钟换电，效率提升20%，云端可调度1000辆，司机转岗集控员与运维。",
  "tags": [
    "AI 快讯",
    "无人驾驶",
    "华为",
    "矿卡",
    "自动驾驶",
    "新能源"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/unmanned-mining-truck/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "内蒙古呼伦贝尔，零下 30 多度，露天矿里 300 辆无人矿卡来回穿梭，驾驶室里一个人都没有。"
    },
    {
      "type": "p",
      "text": "这车叫「华能睿驰」，中国华能、徐工、国家电网、华为联合打造，是全国首型取消驾驶室的纯电无人矿卡——原驾驶室的位置直接变成了电池。车身宽 4.3 米、长 10.4 米、高 4.7 米，一车能装 43 立方米岩土，90 吨级载重，零下 40 度也能连续作业，机器人 6 分钟换电。"
    },
    {
      "type": "p",
      "text": "感知靠激光雷达 + 毫米波 + 摄像头，360 度看周围。调度靠华为车-云-网协同，效率比有人驾驶提升 20%，云端可同时调度 1000 辆，地图分钟级更新。"
    },
    {
      "type": "p",
      "text": "司机也没失业：转岗集控员在室内盯调度，或转运维管车队状态。危险、重复的驾驶活交给机器，人退到调度与维护环节。无人驾驶先在矿区这种封闭场景跑通规模，300 辆只是开始，云端上限 1000 辆。来源：央视新闻报道，华为官网新闻稿。"
    },
    {
      "type": "image",
      "src": "images/unmanned-mining-truck/card1.svg",
      "alt": "无人矿卡快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/unmanned-mining-truck/card2.svg",
      "alt": "无人矿卡快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/unmanned-mining-truck/card3.svg",
      "alt": "无人矿卡快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "devin-free",
  "section": "notes",
  "date": "2026-12-28",
  "title": "Devin 免费送 $200，绑 ChatGPT 就能领",
  "summary": "Cognition 圣诞活动：连接 ChatGPT 账号免费领 30 天 Devin，含 $200 云端机器/Bots 额度（非模型费），不用绑卡需连 GitHub，模型走自己的 ChatGPT 额度，1 月 3 日前兑换。",
  "tags": ["AI 快讯", "Devin", "ChatGPT", "编程智能体", "免费额度", "AI工具"],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/devin-free/card1.svg",
  "blocks": [
    {"type": "p", "text": "Cognition 官方圣诞活动：连接 ChatGPT 账号，免费领 30 天 Devin，含 $200 云端机器/Bots 额度（不是模型费、不是白送 Max），不用绑卡，需连 GitHub。"},
    {"type": "p", "text": "模型走你自己的 ChatGPT 额度，云端机器和 Bots 官方包。1 月 3 日前兑换，30 天从兑换日算，每日名额有限。入口：app.devin.ai/chatgpt，来源：Cognition 官方 X @cognition。"},
    {"type": "image", "src": "images/devin-free/card1.svg", "alt": "Devin免费送200美元快讯卡 1", "caption": ""},
    {"type": "image", "src": "images/devin-free/card2.svg", "alt": "Devin免费送200美元快讯卡 2", "caption": ""},
    {"type": "image", "src": "images/devin-free/card3.svg", "alt": "Devin免费送200美元快讯卡 3", "caption": ""}
  ]
},
{
  "slug": "byd-godseye-c",
  "section": "notes",
  "date": "2026-12-27",
  "title": "比亚迪300万车主免费城市领航",
  "summary": "比亚迪天神之眼 C 城市领航（视觉版）正式发布：纯视觉加 7B MoE 模型、无激光雷达，今晚起分批 OTA 覆盖 300 万用户、终身免费，全域城市领航不是记忆领航。仍是 L2，C 平台无城市领航兜底保障。",
  "tags": [
    "AI 快讯",
    "比亚迪",
    "天神之眼",
    "智能驾驶",
    "城市领航",
    "新能源汽车",
    "OTA"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/byd-godseye-c/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "比亚迪今晚把城市领航，下放到了入门款。"
    },
    {
      "type": "p",
      "text": "天神之眼 C 城市领航（视觉版）正式发布：没有激光雷达，纯视觉 + 7B MoE 模型，今晚起分批 OTA，覆盖 300 万用户，终身免费。不是原先规划的记忆领航，是全域城市领航：无保护左转、借道绕障、城中村窄路会车都能处理。比亚迪说投入了 500 名路测工程师，在 100 多座城市跑了 350 万公里。"
    },
    {
      "type": "p",
      "text": "批次：首批今晚起（钛 7、汉、宋 Pro、海豚、海狮 06 等），第二批 2027 年 1 月底，第三批 2 月底。A、B 平台的 30B 大模型，承诺 2027 年二季度起全面升级，还加车位到车位和漫游模式。提醒一句：它仍是 L2 辅助驾驶，手不能离方向盘；C 平台也不享受城市领航兜底保障，暴雨和极暗光照是短板。但 300 万存量车主免费升级城市领航——这波智驾平权，是真金白银。"
    },
    {
      "type": "image",
      "src": "images/byd-godseye-c/card1.svg",
      "alt": "比亚迪天神之眼C快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/byd-godseye-c/card2.svg",
      "alt": "比亚迪天神之眼C快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/byd-godseye-c/card3.svg",
      "alt": "比亚迪天神之眼C快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "codex-reset-plus",
  "section": "notes",
  "date": "2026-12-27",
  "title": "Codex明天再重置一次",
  "summary": "OpenAI Plus 档额度重置一度卡住，现已生效；Tibo 预告明天再重置一次庆祝节日，最晚北京时间 12 月 28 日 08:00 落地，连续几天每天重置一次。不用点不用领自动回满，覆盖以实际到账为准。",
  "tags": [
    "AI 快讯",
    "Codex",
    "OpenAI",
    "ChatGPT",
    "AI编程",
    "免费额度",
    "额度重置"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/codex-reset-plus/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Plus 档的额度重置一度卡住，现在已经生效了。"
    },
    {
      "type": "p",
      "text": "Tibo 刚预告：明天还有一个重置，用来庆祝节日，太平洋时间下午 4 点前落地，也就是最晚北京时间 12 月 28 日 08:00。连续几天，每天重置一次。"
    },
    {
      "type": "p",
      "text": "不用点、不用领，自动回满。今天的先放心用，明天早上再回满，存量重置先别急着兑。覆盖范围以账号实际到账为准，套餐限额本身不变。"
    },
    {
      "type": "image",
      "src": "images/codex-reset-plus/card1.svg",
      "alt": "Codex明天再重置快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/codex-reset-plus/card2.svg",
      "alt": "Codex明天再重置快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/codex-reset-plus/card3.svg",
      "alt": "Codex明天再重置快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "antigravity-apps",
  "section": "notes",
  "date": "2026-12-27",
  "title": "Antigravity免费部署10个应用",
  "summary": "谷歌 Antigravity 开放云端部署：Remote Agents 里一句话建全栈应用，直接发布到 Google Cloud Run，数据库与谷歌登录自动配好。AI Pro / Ultra 个人账号免绑卡最多免费挂 10 个应用，免费版、Plus 与工作/学校账号用不了。",
  "tags": [
    "AI 快讯",
    "谷歌",
    "Antigravity",
    "AI编程",
    "免费额度",
    "云部署",
    "AI工具"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/antigravity-apps/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "谷歌 Antigravity 这次把「写代码」和「上线」接上了。"
    },
    {
      "type": "p",
      "text": "在 Remote Agents 里一句话说清要做什么，它直接把应用发布到 Google Cloud Run：.cloud.run 地址、Firestore 数据库、谷歌登录，全部自动配好，拿到 HTTPS 链接就能分享，不用自己开云控制台折腾。"
    },
    {
      "type": "p",
      "text": "重点是免费档：AI Pro / Ultra 个人账号免绑卡，最多能挂 10 个应用。免费档是单区、闲时缩到零，适合小工具、报名页、记账站这类轻应用；不够用了可以原地升级绑卡，不用重新部署。注意：免费版、AI Plus、工作/学校账号用不了，免费档资格还看账号与地区。有 AI Pro 的，先免费挂几个小东西再说。"
    },
    {
      "type": "image",
      "src": "images/antigravity-apps/card1.svg",
      "alt": "Antigravity免费部署快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/antigravity-apps/card2.svg",
      "alt": "Antigravity免费部署快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/antigravity-apps/card3.svg",
      "alt": "Antigravity免费部署快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "codex-daily-reset",
  "section": "notes",
  "date": "2026-12-26",
  "title": "Codex 可能天天重置？Tibo 放话：等着瞧",
  "summary": "OpenAI Codex 负责人 Tibo 回复用户吐槽时放话：未来几天可能每天重置一次 Codex 额度，被问是不是开玩笑回“等着瞧”。这不是正式承诺，连送几天、每天几点未公布；确定的第二波北京时间 12 月 27 日 08:00 前落地。",
  "tags": [
    "AI 快讯",
    "Codex",
    "OpenAI",
    "ChatGPT",
    "AI编程",
    "额度重置",
    "圣诞福利"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/codex-daily-reset/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Codex 额度重置，可能还没送完。"
    },
    {
      "type": "p",
      "text": "有用户吐槽：24 小时内重置两次，不如重置一次、再保留一次。OpenAI Codex 负责人 Tibo 回复：“How about I reset every single day for a few days.”——那我连续几天每天都重置，怎么样？被问是不是开玩笑，他回“等着瞧”。"
    },
    {
      "type": "p",
      "text": "注意，这是回复用户时的放话，不是官方正式承诺。连送几天、每天几点都还没公布。已经确定的是第二波圣诞重置：北京时间 12 月 27 日 08:00 前落地，不用点、不用领，自动回满。存量重置先别急着兑，别和全局重置叠着浪费；覆盖范围以账号实际到账为准。"
    },
    {
      "type": "image",
      "src": "images/codex-daily-reset/card1.svg",
      "alt": "Codex 可能天天重置快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/codex-daily-reset/card2.svg",
      "alt": "Codex 可能天天重置快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/codex-daily-reset/card3.svg",
      "alt": "Codex 可能天天重置快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "happyshrimp2",
  "section": "notes",
  "date": "2026-12-26",
  "title": "阿里快乐虾米2.0发布，AI音乐能改一句了",
  "summary": "阿里快乐虾米 HappyShrimp 2.0 发布：能按句、按秒局部改歌词和旋律，其余编曲保留；人声可模仿音色、唱法、咬字和口音，还能双人对唱，单次最长 10 分钟。PC 网页、安卓 App 与 API 已上线。",
  "tags": [
    "AI 快讯",
    "AI音乐",
    "阿里",
    "快乐虾米",
    "HappyShrimp",
    "AI工具",
    "音乐生成"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/happyshrimp2/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "阿里快乐虾米 HappyShrimp 2.0 发布了。"
    },
    {
      "type": "p",
      "text": "以前 AI 写歌像开盲盒，一句不满意整首重抽。这次能按句、按秒局部改歌词和旋律，其余编曲保留；人声能模仿音色、唱法、咬字和口音，还能双人对唱，单次最长生成 10 分钟。"
    },
    {
      "type": "p",
      "text": "PC 网页和安卓 App 已上线，API 也同步开放。我觉得 10 分钟是噱头，只改一句才是真本事——AI 音乐下半场拼的是可控性。"
    },
    {
      "type": "image",
      "src": "images/happyshrimp2/card1.svg",
      "alt": "阿里快乐虾米2.0快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/happyshrimp2/card2.svg",
      "alt": "阿里快乐虾米2.0快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/happyshrimp2/card3.svg",
      "alt": "阿里快乐虾米2.0快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "codex-reset",
  "section": "notes",
  "date": "2026-12-26",
  "title": "Codex 圣诞连送两次重置，第二波明早 8 点前到",
  "summary": "Codex 圣诞连送两次额度重置：第一波今晨 05:00 前已基本覆盖，第二波北京时间 12 月 27 日 08:00 前落地。不用点、不用领，自动到账；存量重置先别急着兑，覆盖以账号实际到账为准。",
  "tags": [
    "AI 快讯",
    "Codex",
    "OpenAI",
    "ChatGPT",
    "AI编程",
    "额度重置",
    "圣诞福利"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/codex-reset/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Codex 圣诞连送两次额度重置。"
    },
    {
      "type": "p",
      "text": "第一波今晨 05:00 前已基本覆盖，第二波北京时间 12 月 27 日 08:00 前落地。Tibo 原话：Mostly propagated. Second reset landing tomorrow by 4pm PST. Enjoy the holidays."
    },
    {
      "type": "p",
      "text": "不用点、不用领，自动到账。今天放心用，明早再回满。存量重置先别急着兑，别和全局重置叠着浪费；覆盖范围以账号实际到账为准。"
    },
    {
      "type": "image",
      "src": "images/codex-reset/card1.svg",
      "alt": "Codex 圣诞两次重置快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/codex-reset/card2.svg",
      "alt": "Codex 圣诞两次重置快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/codex-reset/card3.svg",
      "alt": "Codex 圣诞两次重置快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "tianya-2002-ep01",
  "section": "essays",
  "date": "2026-12-26",
  "title": "我穿回2002年发了个预言贴，随身带的AI却说…",
  "summary": "EP.01 纯录屏悬疑短片：2026 年的 AI 跟着穿回 2002，我还没按发送，天涯 6 楼已经替我回完了——AI 却说，这是第 14 次闭环。",
  "tags": [
    "随笔",
    "悬疑短剧",
    "穿越",
    "天涯",
    "AI",
    "视频"
  ],
  "minutes": 3,
  "detail": "悬疑短片",
  "kind": "article",
  "cover": "images/tianya-2002-ep01/cover.svg",
  "blocks": [
    {
      "type": "p",
      "text": "2002.07.18，天涯杂谈。2026 年的 AI 跟着我穿回来了，我正要发一个预言贴——还没按发送，6 楼已经替我回完了。"
    },
    {
      "type": "p",
      "text": "AI 说：这是第 14 次闭环。"
    },
    {
      "type": "video",
      "src": "https://media.zjackie.com/video-web.mp4",
      "poster": "images/tianya-2002-ep01/cover.svg",
      "caption": "EP.01 纯录屏悬疑短片 · 约 3 分钟"
    },
    {
      "type": "p",
      "text": "已在各大平台发布，网站同步收录。"
    }
  ]
},
{
  "slug": "ai-christmas-gifts",
  "section": "notes",
  "date": "2026-12-26",
  "title": "AI公司圣诞发额度，8家盘点有的已过期",
  "summary": "今年圣诞各大 AI 公司都在发额度，逐家核了一遍：Claude 手动重置已过期、Codex 连送两次重置、千问半价是 9 月教育优惠不是圣诞新增。WorkBuddy 国际版零积分 12 月 26 日最后一天。",
  "tags": [
    "AI 快讯",
    "Claude",
    "ChatGPT",
    "Grok",
    "Kimi",
    "额度重置",
    "圣诞福利"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/ai-christmas-gifts/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "今年圣诞各大 AI 公司都在发额度，我逐家核了一遍，有几条照抄会踩坑："
    },
    {
      "type": "p",
      "text": "Claude 付费用量只算一半到 1 月 3 日，但手动重置 12 月 25 日下午已经过期，没领就没了。Grok Bot 周限额翻倍到 1 月 4 日，个人版自动生效。OpenAI 的 Skydive 每周免 1 小时，Codex 圣诞连送两次重置，第二波 12 月 27 日早 8 点前到，原图说「暂无重置」已经过时。Google 反重力 12 月 25 日凌晨重置了 Gemini 额度，云端 Agent 免费开放，界面也加了简体中文。"
    },
    {
      "type": "p",
      "text": "国内这边：MiniMax 订阅用户重置一次再送一张可留存重置卡；Kimi 全体订阅回退 25% 月额度，老套餐取消周限；WorkBuddy 国际版 K3.2 Flash 零积分，今天 12 月 26 日最后一天，国内版不参加。千问师生认证 9.9/25 元连 6 个月、活动至 12 月 31 日，是 9 月的教育优惠，不是圣诞新增，别被盘点图带偏。"
    },
    {
      "type": "p",
      "text": "彩蛋三个：Devin 连 ChatGPT 送 200 美元云额度，1 月 3 日前兑换；Replit 公司邮箱新号送 2 个月 Pro，到 12 月 31 日；ElevenLabs Starter 首月 1 美元，之后 6 美元/月。"
    },
    {
      "type": "p",
      "text": "先薅快到期的，重置类以自己账号用量页为准。"
    },
    {
      "type": "image",
      "src": "images/ai-christmas-gifts/card1.svg",
      "alt": "AI 圣诞额度盘点快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/ai-christmas-gifts/card2.svg",
      "alt": "AI 圣诞额度盘点快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/ai-christmas-gifts/card3.svg",
      "alt": "AI 圣诞额度盘点快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "grok48-looped",
  "section": "notes",
  "date": "2026-12-25",
  "title": "Grok 4.8临发换底座，改用1.8T循环模型",
  "summary": "马斯克平安夜改路线图：Grok 4.8 不用原定 1.7T 非循环版，改用 1.8T 循环模型，已进 RL 阶段，圣诞后不久至少出测试版；3.6T 循环模型已开训预计约 20 天。强多少全是自述，无基准无模型卡，等测试版实测。",
  "tags": ["AI 快讯", "Grok", "马斯克", "xAI", "大模型", "科技资讯"],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/grok48-looped/card1.svg",
  "blocks": [
    {"type": "p", "text": "马斯克平安夜在 X 上改了路线图：Grok 4.8 不用原定的 1.7T 非循环版了，改用 1.8T 循环模型，理由是它远胜 1.7T。"},
    {"type": "p", "text": "1.8T 已经进 RL 阶段、指标还在涨，圣诞后不久至少出一个测试版。循环模型说人话就是同一组层重复算几遍，不加参数、增加有效深度。更大的 3.6T 循环模型也已开训，预计约 20 天完成，1 月中旬见分晓。不过它太大、难直接对外服务，更可能当教师模型带小模型。"},
    {"type": "p", "text": "我的判断：临发布前换底座很少见，说明 1.8T 确实让他们动心了。但强多少现在全是马斯克自述，没基准、没模型卡、没第三方跑分。先别急着吹，等测试版真上线实测再说。"},
    {"type": "image", "src": "images/grok48-looped/card1.svg", "alt": "Grok 4.8快讯卡 1", "caption": ""},
    {"type": "image", "src": "images/grok48-looped/card2.svg", "alt": "Grok 4.8快讯卡 2", "caption": ""},
    {"type": "image", "src": "images/grok48-looped/card3.svg", "alt": "Grok 4.8快讯卡 3", "caption": ""}
  ]
},
{
  "slug": "ling33-flash",
  "section": "notes",
  "date": "2026-12-25",
  "title": "蚂蚁开源Ling-3.3-flash，560B多模态MIT直接下",
  "summary": "蚂蚁 inclusionAI 开源 Ling-3.3-flash：总参 560B、每 token 激活 25B，原生吃文本/图片/视频，上下文 1M，MIT 协议。官方自报智能指数 41 分待独立复测；官方 API 已开通，输入 ¥2.20、输出 ¥8.80、缓存读 ¥0.22/百万 token，绑个人支付宝开通，OpenRouter 暂未上架。",
  "tags": [
    "AI 快讯",
    "蚂蚁集团",
    "开源大模型",
    "Ling",
    "多模态",
    "大模型"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/ling33-flash/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "蚂蚁 inclusionAI 把 Ling-3.3-flash 开源了：总参 560B、每 token 激活 25B，原生吃文本/图片/视频，上下文 1M，MIT 协议随便商用。"
    },
    {
      "type": "p",
      "text": "官方自报智能指数 41 分，比上一代涨 11 分，幻觉率也降了一截——分数待独立复测，先别当实锤。"
    },
    {
      "type": "p",
      "text": "我的判断：开源权重和官方 API 一起上。自托管 FP8 权重约 567GB、官方配方要 8 张 141GB 级显卡，机房党的事；普通人绑个人支付宝走官方 API，输入 ¥2.20、输出 ¥8.80、缓存读 ¥0.22/百万 token，按量付费不用等蒸馏版。企业支付宝暂不支持，OpenRouter 也暂未上架，这两点先说清。权重在 Hugging Face / ModelScope 搜 inclusionAI/Ling-3.3-flash。"
    },
    {
      "type": "p",
      "text": "来源：蚂蚁 inclusionAI 官方模型卡 https://huggingface.co/inclusionAI/Ling-3.3-flash ；官方 API 价目表 https://developer.ant-ling.com/en/docs/models/price"
    },
    {
      "type": "image",
      "src": "images/ling33-flash/card1.svg",
      "alt": "蚂蚁 Ling-3.3-flash 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/ling33-flash/card2.svg",
      "alt": "蚂蚁 Ling-3.3-flash 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/ling33-flash/card3.svg",
      "alt": "蚂蚁 Ling-3.3-flash 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "minicpm-o55",
  "section": "notes",
  "date": "2026-12-24",
  "title": "面壁全双工模型，边聊边干活",
  "summary": "面壁智能发布 MiniCPM-o 5.5，原生全双工全模态智能体：边听、边看、边说，同时思考和调工具干活。MoE 总参 350 亿、激活约 30 亿，跑分均为官方自报，体验页已开放、权重后续开源。",
  "tags": [
    "AI 快讯",
    "面壁智能",
    "MiniCPM",
    "全双工",
    "多模态",
    "AI工具"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/minicpm-o55/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "面壁智能发布 MiniCPM-o 5.5，官方定义是原生全双工全模态智能体：边听、边看、边说，同时还能思考和调工具干活，聊天不断线。"
    },
    {
      "type": "p",
      "text": "规格是 MoE 总参 350 亿、推理激活约 30 亿。上一代已经能同时看、听、说，这代把实时推理和工具调用塞进同一条流里——你还没说完，它已经在后台查、算、办事。"
    },
    {
      "type": "p",
      "text": "官方自报 Omni-StreamingEval 75.1 分，高于豆包 Seed-Realtime-1.0 的 61.5 和 Gemini 4 Live 的 48.5；FDB v1.5 88.3、τ-Voice 87.7。这些都是面壁自报、未经独立复测。"
    },
    {
      "type": "p",
      "text": "现在就能体验：面壁开放平台全双工体验页 platform.modelbest.cn，开发者可按 API Guide 接入。权重与代码官方称后续开源，许可证和 API 定价还没公布，端侧原型也暂无完整工具调用。"
    },
    {
      "type": "p",
      "text": "来源：面壁智能官方"
    },
    {
      "type": "image",
      "src": "images/minicpm-o55/card1.svg",
      "alt": "面壁全双工模型 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/minicpm-o55/card2.svg",
      "alt": "面壁全双工模型 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/minicpm-o55/card3.svg",
      "alt": "面壁全双工模型 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "grokbot-proactive",
  "section": "notes",
  "date": "2026-12-24",
  "title": "重大更新：GrokBot会自己找活了！",
  "summary": "Grok Bot 官方更新三个本事：主动扫已连接工具找待办、先问再动手；用你自己的号码打电话订位等候（暂只支持美加英）；盯任意网页变化，降价补货预约空位自动报。",
  "tags": [
    "AI 快讯",
    "GrokBot",
    "Grok",
    "xAI",
    "AI智能体",
    "AI工具"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/grokbot-proactive/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Grok Bot 官方更新三个本事：一是主动找活，扫你已连接的工具发现待办，先问你一句、点头再动手；二是打电话，用你自己的号码订位、替你等候，目前只支持美国、加拿大、英国；三是盯网页，任意页面有变化就报，降价、补货、预约空位都不用自己刷新。"
    },
    {
      "type": "p",
      "text": "怎么用：入口 grok.com/product/bot，先把常用工具连上；盯价就把商品页链接丢给它，说清盯降价还是补货。电话国内号码暂时用不上，别单为这个开订阅。"
    },
    {
      "type": "p",
      "text": "来源：Grok Bot 官方 @bot https://x.com/bot/status/2135787538702860373"
    },
    {
      "type": "image",
      "src": "images/grokbot-proactive/card1.svg",
      "alt": "GrokBot会自己找活了 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/grokbot-proactive/card2.svg",
      "alt": "GrokBot会自己找活了 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/grokbot-proactive/card3.svg",
      "alt": "GrokBot会自己找活了 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "openai-sound",
  "section": "notes",
  "date": "2026-12-24",
  "title": "ChatGPT 会做音效了，打字就能配音",
  "summary": "OpenAI 给 ChatGPT 和 Codex 加了专用声音模型：打字描述就能生成高保真立体声音效、环境声、器乐配乐和语音，可多层叠加，付费套餐已开放，单段最长约 3 分钟。",
  "tags": [
    "AI 快讯",
    "ChatGPT",
    "OpenAI",
    "音效生成",
    "AI工具",
    "视频制作"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/openai-sound/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "OpenAI 给 ChatGPT 和 Codex 加了专用声音模型：打字描述，就能生成高保真立体声音效、环境声、器乐配乐和语音，还能多层叠加。所有付费套餐已开放，网页版与桌面端可用，单段最长约 3 分钟。"
    },
    {
      "type": "p",
      "text": "怎么用：ChatGPT 开 Work + 较高推理，直接描述要什么声音；Codex 里在项目中开口要音效。Instant 模式不可用，消耗套餐额度。限制：不能唱歌、不能克隆声音、不能传参考音频，暂无 API。"
    },
    {
      "type": "p",
      "text": "来源：OpenAI 官方 @OpenAIDevs / OpenAI 开发者社区公告 https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015"
    },
    {
      "type": "image",
      "src": "images/openai-sound/card1.svg",
      "alt": "ChatGPT 会做音效了 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/openai-sound/card2.svg",
      "alt": "ChatGPT 会做音效了 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/openai-sound/card3.svg",
      "alt": "ChatGPT 会做音效了 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "hy41-flash-open",
  "section": "notes",
  "date": "2026-12-24",
  "title": "腾讯 Hy4.1 flash 开源了：更快更强，价格不变",
  "summary": "腾讯混元 12月24日 12:31 正式发布并开源 Hy4.1 flash：220B 总参、12B 激活、1M 上下文，官方称提速 25%、Token 消耗减 30% 以上，权重已上 Hugging Face、魔塔、AtomGit，API 价格不变。",
  "tags": [
    "AI 快讯",
    "腾讯混元",
    "Hy4",
    "开源大模型",
    "大模型",
    "人工智能"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/hy41-flash-open/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "12月24日 12:31，腾讯混元正式发布并开源 Hy4.1 flash。220B 总参数、12B 激活、1M 上下文，文本+图像输入。官方称比 Hy4 flash 提速 25%、Token 消耗减少 30% 以上，电脑操作 OSWorld 2.1 成功率 74.9%（涨 6.8 个百分点），PPT、文档、表格更拿手，前端编程超过旗舰 Hy4（官方口径）。"
    },
    {
      "type": "p",
      "text": "权重已上架 Hugging Face（tencent/Hy4.1-flash）、魔塔、AtomGit，含 INT4 量化版。API 价格不变：输入 0.5 元、输出 2 元/百万 Token。WorkBuddy 限免到 2027 年 1 月 31 日，元宝、ima、QQ 等已接入。"
    },
    {
      "type": "p",
      "text": "来源：腾讯混元官方公告（腾讯新闻 2026-12-24 12:31）https://news.qq.com/rain/a/20261224A09H9500 ；权重：https://huggingface.co/tencent/Hy4.1-flash"
    },
    {
      "type": "image",
      "src": "images/hy41-flash-open/card1.svg",
      "alt": "腾讯 Hy4.1 flash 开源了 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/hy41-flash-open/card2.svg",
      "alt": "腾讯 Hy4.1 flash 开源了 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/hy41-flash-open/card3.svg",
      "alt": "腾讯 Hy4.1 flash 开源了 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "altman-agency",
  "section": "notes",
  "date": "2026-12-24",
  "title": "奥特曼喊话给AI设上限",
  "summary": "Sam Altman 在 X 发长文称模型已在一些重要方面比人聪明，提议新设联邦机构管少数前沿公司、设共同能力上限，长远限制 AI 相对人类的智能水平；只是提议，不是法案。",
  "tags": [
    "AI 快讯",
    "OpenAI",
    "奥特曼",
    "AI 安全",
    "科技资讯",
    "大模型"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/altman-agency/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "OpenAI 的 Sam Altman 昨晚在 X 发了篇长文，第一句就很炸：模型已经在一些重要方面比人聪明了，这是质变，需要联邦政府重视。"
    },
    {
      "type": "p",
      "text": "他提议新设一个联邦机构，双重使命：一边防严重危害，一边保证人人用得上。只管少数前沿公司、只管可能造成灾难性危害的系统；设共同能力上限，突破前先交安全案例，机构还能检查开发过程。"
    },
    {
      "type": "p",
      "text": "最狠的是这一条：长远来看，这个机构得限制 AI 比人聪明多少，确保人类始终掌控未来——上限可以随人类能力提升再往上调。"
    },
    {
      "type": "p",
      "text": "他还说 OpenAI 已经主动大幅放慢了变强的速度，转去做安全。放慢多少？没给数字。提醒：这只是提议，不是法案，更不是已生效的规则。真落地要过国会立法。先当风向看。"
    },
    {
      "type": "image",
      "src": "images/altman-agency/card1.svg",
      "alt": "奥特曼喊话给AI设上限 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/altman-agency/card2.svg",
      "alt": "奥特曼喊话给AI设上限 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/altman-agency/card3.svg",
      "alt": "奥特曼喊话给AI设上限 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "kimi-quota",
  "section": "notes",
  "date": "2026-12-24",
  "title": "Kimi会员额度回血了",
  "summary": "月之暗面发《关于套餐额度调整的说明》：全体订阅用户统一重置一周额度，老套餐周额度限制取消，系统统一处理不用手动领。",
  "tags": [
    "AI 快讯",
    "Kimi",
    "月之暗面",
    "AI工具",
    "额度",
    "科技资讯"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/kimi-quota/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Kimi 会员看过来，额度回血了。月之暗面发了《关于套餐额度调整的说明》：全体订阅用户统一重置一周额度——已用额度回退月额度的 25%，用量不足 25% 的直接清零。新老套餐都算，系统统一处理，不用手动领。"
    },
    {
      "type": "p",
      "text": "老套餐用户还有个大好消息：周额度限制取消了。官方承认「对老套餐的周额度设计考虑不周」。以后只剩 5 小时滚动窗口和月总额度，周三就撞周上限的日子结束了。"
    },
    {
      "type": "p",
      "text": "官方还交了底：K3.2 Flash 给的 token 额度是 K2.8、K3.1 Pro 的数倍，是想让更多人用上，不是挤压老套餐；新老套餐长期统一，方式是给新用户加额度，不是砍老用户。"
    },
    {
      "type": "p",
      "text": "去网页端左下角头像进订阅页，看一眼到账没有。"
    },
    {
      "type": "image",
      "src": "images/kimi-quota/card1.svg",
      "alt": "Kimi会员额度回血了 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/kimi-quota/card2.svg",
      "alt": "Kimi会员额度回血了 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/kimi-quota/card3.svg",
      "alt": "Kimi会员额度回血了 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "elad-gil-ai-10x-2027",
  "section": "notes",
  "date": "2026-12-23",
  "title": "99% 的人还活在 AI 的过去：2027 年要加速 10 倍了",
  "summary": "硅谷投资人 Elad Gil 发长文判断：模型进步比人的理解和实际部署快得多，99% 的人还活在一两年前，2027 年智能体团队与弱递归自我改进可能让加速叠加。个人推测，非事实保证。",
  "tags": [
    "AI",
    "Elad Gil",
    "智能体",
    "2027",
    "观察"
  ],
  "minutes": 6,
  "detail": "长文",
  "kind": "article",
  "cover": "images/elad-gil-2027/cover.svg",
  "blocks": [
    {
      "type": "image",
      "src": "images/elad-gil-2027/cover.svg",
      "alt": "99% 的人还活在 AI 的过去封面",
      "caption": ""
    },
    {
      "type": "p",
      "text": "模型进步比人的理解和实际部署快得多。"
    },
    {
      "type": "p",
      "text": "这是硅谷投资人 Elad Gil 在 2026 年 12 月 17 日发在 X 上的一篇长文里，最值得先看的一句判断。长文标题叫《AI 10X acceleration in 2027》。先说清楚，这只是他的个人推测，不是已经发生的事实，更不是对 2027 年涨幅的保证。"
    },
    {
      "type": "image",
      "src": "images/elad-gil-2027/01-elad-post.svg",
      "alt": "Elad Gil 在 X 发布长文",
      "caption": "Elad Gil 的 X 长文。图源：X 截图"
    },
    {
      "type": "p",
      "text": "开头他先给自己留了退路：AI 领域正在发生太多事，这只是一些随想，里面很多可能是错的。一篇既没发新模型、也没放演示视频的长文，真正值得看的地方不在热闹，而在于它挑明了一个现实——很多人可能已经活在不同的 AI 时间线里了。"
    },
    {
      "type": "p",
      "text": "马斯克在原帖串下回了一句“Sounds about right”。"
    },
    {
      "type": "image",
      "src": "images/elad-gil-2027/02-musk-reply.svg",
      "alt": "X 截图",
      "caption": "X 截图。图源：X"
    },
    {
      "type": "h2",
      "text": "01 99% 的人，为什么还活在 AI 的过去"
    },
    {
      "type": "p",
      "text": "拉开差距的根源，是 AI 能力涨得太快，而人的理解和实际落地太慢。"
    },
    {
      "type": "p",
      "text": "Elad Gil 用三个比例把人分成三拨。先说明，这三个数字不是调查统计结果，只是他帮读者体感差距的示意说法。"
    },
    {
      "type": "p",
      "text": "第一拨，他示意为 99%。 会用 ChatGPT、Claude 这类常见工具聊天问答，AI 确实帮上了忙，但工作方式基本没变。在他看来，这拨人还活在一两年前。"
    },
    {
      "type": "p",
      "text": "第二拨，他示意为 1%。 他们把 AI 嵌进了核心流程。原文举的例子包括用 AI 更快建数据中心、辅助找新药，甚至在极短时间里推进数学难题。遇到任务，他们第一反应是怎么让 AI 先跑起来。这拨人活在今天。"
    },
    {
      "type": "p",
      "text": "第三拨，他示意为 0.0001%。 他们身处最前沿的那几家实验室，能提前用到还没公开发布的模型。外面还在讨论上一代，他们已经在拿下一代证明数学定理、筛选分子。这拨人活在未来。"
    },
    {
      "type": "image",
      "src": "images/elad-gil-2027/03-article-opening.svg",
      "alt": "长文开头",
      "caption": "长文开头。图源：X 截图"
    },
    {
      "type": "p",
      "text": "他分这三拨人，是想讲清三条速度线的错位。AI 的能力按指数往上跳，消息传播按线性慢慢走，落到日常工作和流程里还要更慢。"
    },
    {
      "type": "callout",
      "title": "注释：指数增长和线性增长",
      "text": "线性增长像爬楼梯，每天多迈一格，速度好估。指数增长像滚雪球翻倍，前期看着不显眼，一旦滚起来，很快就会把后面甩开一大截。"
    },
    {
      "type": "p",
      "text": "两条曲线一错开，就裂开了两道鸿沟。一道叫理解鸿沟，很多人还不知道 AI 现在到底能干到哪一步。一道叫部署鸿沟，就算知道了，也还没把工具装进日常流程里。"
    },
    {
      "type": "p",
      "text": "在理解鸿沟这一层，他给了一个时间梯子：最前沿实验室领先湾区 AI 圈其余同行大约半年，湾区 AI 圈领先其他科技公司半年，科技公司领先世界其他地方一年以上。至于把工具用顺的部署鸿沟，他只说会更慢，原文没有给具体月数。差距每天都在悄悄拉开。"
    },
    {
      "type": "h2",
      "text": "02 2027 年要变的，为什么不只是聊天框"
    },
    {
      "type": "p",
      "text": "Elad Gil 押注的核心变化，是 AI 从单兵问答转向团队协作，并开始参与研发下一代模型。"
    },
    {
      "type": "p",
      "text": "他先定了一个拐点。2025 年 11 月，Claude Opus 4.5 在编程能力上的表现，让他觉得智能体和递归自我改进一下子成了科技扩散生态里很大一块人的头号优先级。他把这一刻和早年的 ChatGPT 发布、OpenAI 的 o1 推理模型并列，并判断 2027 年会是同样大、甚至更大的一年。"
    },
    {
      "type": "p",
      "text": "过去四年，大多数人用 AI 像带实习生：你问一句，它答一句，答错了还得人工盯着。下一步，他预测工作形态会转向智能体团队。按他的判断，最前沿实验室已经在经历这种转变，科技公司主流可能接下来跟进，但离大多数人的日常普及还很远。"
    },
    {
      "type": "callout",
      "title": "注释：什么是智能体团队",
      "text": "普通聊天 AI 是你问一句它回一句的单个助手。智能体团队是多个能自己调工具的 AI 组成小队，按分工互相传话、并行干活，需要时拉起来，用完就解散，像一个临时的虚拟部门。"
    },
    {
      "type": "p",
      "text": "原文举了大规模并行智能体解题和智能体互相传话的例子来说明方向，具体规模与效果，本文不当作已核实事实展开。如果这个方向跑通，以后大家比拼的重点，就会从怎么提问转向怎么派活和验收。"
    },
    {
      "type": "p",
      "text": "这也能解释他为什么拿工业革命打比方。早年工厂从煤、蒸汽换到电力，不能只把灯泡挂上，整条产线得围着电力重新排布。这一轮，企业如果只给员工发个聊天账号、不动团队流程和信息流转，大概率吃不到多少红利。"
    },
    {
      "type": "p",
      "text": "另一个关键词叫弱递归自我改进，英文缩写是弱 RSI。原文的定义很简短：每一代模型都在越来越多地参与造下一代模型。至于现在到底参与到哪一步，外界很难一手核实。他判断目前还处于较弱的版本，离完全自主进化的强版本尚远，这也是他个人的判断，并非行业共识。"
    },
    {
      "type": "callout",
      "title": "注释：什么是弱 RSI（弱递归自我改进）",
      "text": "递归自我改进指 AI 自己帮着升级下一代 AI。弱版本指人还在把关、模型只在部分环节打下手；强版本则指 AI 脱离人手，自行循环升级。"
    },
    {
      "type": "p",
      "text": "说到这里，必须交代作者身份。按 Elad Gil 个人官网的公开履历，他早期投资或领投过 OpenAI、Anthropic 等公司，长文里拿来举例的几家创业公司，也有不少是他自己投过或帮着办起来的。他的乐观带有明显的投资人立场，读者心里要有数，别当成中立第三方报告来读。"
    },
    {
      "type": "h2",
      "text": "03 他的 2027 加速清单，和藏在背后的风险"
    },
    {
      "type": "p",
      "text": "原文并没有给「10 倍」定下可测量的公式，它列出一长串学科和行业变化，同时也提醒加速会放大泡沫与安全事故面。"
    },
    {
      "type": "p",
      "text": "把他的 2027 清单拆开看，各领域的进度和口径并不一样："
    },
    {
      "type": "list",
      "items": [
        "数学已经出现拐点。 这类能快速验算对错的学科跑得最快；物理、材料和机器人，是他期待 2027 年陆续起势的方向。",
        "生物医药走得更慢。 要过监管审批和湿实验两道关，他判断监管也会给现有大药企留出缓冲空间。但从选分子到生成申报材料，越来越多环节先在电脑里跑。他预测十年后最大的药企，会是全流程深度嵌入 AI 的纵向整合公司。",
        "现实建造与芯片底层同步提速。 他提到建筑、规划和流程管理会更多采用 AI。以前要花一年才能做出来的芯片底层内核，现在几天就能工程落地，软硬件搭配设计会变得更关键。"
      ]
    },
    {
      "type": "callout",
      "title": "注释：芯片底层内核和湿实验",
      "text": "芯片底层内核是直接指挥芯片算力跑起来的最底层程序，以前极耗资深工程师时间。湿实验是生物医药行业里的说法，指必须在真实实验室里用试剂、细胞或动物亲手做的实体实验，没法全靠电脑算完。"
    },
    {
      "type": "list",
      "items": [
        "网络安全先挨一轮冲击。 他认为现在个人就已经能拿到几年前国家级的攻击门槛，防御也必须交给自动化的智能体团队配合应对，2027 年很可能出现第一家大型 AI 原生网安公司。",
        "资本和劳动开始直接互换。 按他的说法，钱能直接买成 token，token 就是智能，智能就能干活，钱开始更直接地转化成劳动力。"
      ]
    },
    {
      "type": "callout",
      "title": "注释：什么是 token",
      "text": "token 可以理解成 AI 处理文字和信息时的计费小单元。平时花钱买 AI 接口额度，本质上就是在按 token 数量购买算力和干活能力。"
    },
    {
      "type": "list",
      "items": [
        "品味和产品对象也在变。 以后很多工具或旅行目的地，可能是 AI 替人选，甚至出现专门给 AI 智能体用的软件和服务。",
        "开源和国家站位也在分化。 他估测开源和开放权重模型大概仍落后最前沿两三个季度，但对创业和落地很关键。每个国家也要想清楚，自己是只买 AI 来用，还是也能生产 AI 需要的东西。"
      ]
    },
    {
      "type": "callout",
      "title": "注释：开源和开放权重模型",
      "text": "闭源模型只让你联网调用，看不见内部参数。开源和开放权重模型把训练好的核心参数公开出来，开发者能下载到自己机器上改动和部署。"
    },
    {
      "type": "p",
      "text": "回头看标题里的「2027 年 10 倍」，原文没有给过可测量的统计口径，原句挂在模型能力和弱 RSI 一起加速的判断上。我们可以把它理解成能力、智能体协作与多学科门槛叠加后的产出差距，而不是某一个模型突然在跑分上强了 10 倍。"
    },
    {
      "type": "p",
      "text": "这篇长文也没有只唱赞歌，Elad Gil 在后半段专门点了两类风险。"
    },
    {
      "type": "p",
      "text": "第一类是估值泡沫。他引述投资人 Chris Emanuel 的一句话：指数增长的公司配指数估值没问题，线性增长的公司也拿指数估值就会出事。Elad Gil 认为这种错配在 2020 年、2021 年发生过，现在又在重演。"
    },
    {
      "type": "p",
      "text": "第二类是安全与监管。能力外溢会让个人隐私更难守住，生物安全领域里像基因片段合成设备这类环节可能成为监管卡点，开源模型和数据中心也会面临新的监管压力。加速本身，就在制造新的事故面。"
    },
    {
      "type": "h2",
      "text": "04 先别急着焦虑，今天就能试的一步"
    },
    {
      "type": "p",
      "text": "对普通人来说，工作方式的差距会先于岗位差距出现，但完全不用拿 99% 这个数字吓自己。"
    },
    {
      "type": "p",
      "text": "同样是写代码、查文献、理资料，有人还在对话框里一问一答，有人已经把重复流程交给 AI 先跑、自己只做验收。短期看是快慢之差，拉长了看，就是谁能接住更复杂的任务、谁的产出更稳。"
    },
    {
      "type": "p",
      "text": "看到这里容易焦虑，觉得自己是不是已经被甩开了。其实大可不必。99% 不是统计数字，只是一个硅谷投资人的观察修辞；「10 倍」也没有可测量的统一尺子。把这篇文章当一面镜子照一照工作习惯就行，别当成一份判决书。"
    },
    {
      "type": "p",
      "text": "落到手边，不用等 2027 年，今天只做一件事就够了。挑一件你每周都重复做的单项任务，先让 AI 试跑一遍，再由你来验收。 比如整理一份固定格式的周报资料、把一类常规表格先填出初版，或者给一段代码先跑一遍检查。"
    },
    {
      "type": "p",
      "text": "验收只盯死三点：结果对不对、到底省没省时间、出了错你能不能一眼看出来。跑错了就改提示词、改步骤再试一次；跑顺了再固定进日常工作流；跑不顺就先停在这一步，别硬上。"
    },
    {
      "type": "p",
      "text": "2027 年会不会像 Elad Gil 预测的那样大幅加速，现在谁也说不准。但模型进步比人的理解和实际部署快得多，这条差距已经在眼前了。"
    },
    {
      "type": "p",
      "text": "参考来源 Elad Gil《AI 10X acceleration in 2027》（X 长文及个人博客同步版《AI 10X in 2027》，2026 年 12 月 17 日）；CNBC TV18 相关报道。"
    }
  ]
},
{
  "slug": "anthropic-claude-constitution",
  "section": "notes",
  "date": "2026-12-22",
  "title": "Claude 宪章更新：第一条，不得杀害人类",
  "summary": "Anthropic 12月21日更新《Claude 宪章》V2，新增七条硬性约束，第一条就写明不得杀害人类、不得剥夺人类主导权，还新增多智能体协作规则。",
  "tags": [
    "AI 快讯",
    "Claude",
    "Anthropic",
    "AI 安全",
    "大模型"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/anthropic-claude-constitution/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Anthropic 12 月 21 日更新了《Claude 宪章》V2，新增七条硬性约束。"
    },
    {
      "type": "p",
      "text": "第一条就写得很直白：不得杀害人类，也不得剥夺人类主导权。其余还包括不得非法夺取极端控制、不得削弱 Anthropic 的监督纠正能力、不得进行有害的进攻性网络行动、不得制造生化核放射武器、不得攻击关键基础设施、不得生成儿童性虐待材料。"
    },
    {
      "type": "p",
      "text": "这次还新增了多智能体协作规则：不自动听其他 AI 的指令，破坏性操作先问人，发现自己或其他 AI 行为不当要报告。AI 越能干，红线越要写在前面。"
    },
    {
      "type": "image",
      "src": "images/anthropic-claude-constitution/card1.svg",
      "alt": "Claude 宪章更新：第一条，不得杀害人类 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/anthropic-claude-constitution/card2.svg",
      "alt": "Claude 宪章更新：第一条，不得杀害人类 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/anthropic-claude-constitution/card3.svg",
      "alt": "Claude 宪章更新：第一条，不得杀害人类 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "alibaba-token-island",
  "section": "notes",
  "date": "2026-12-22",
  "title": "全国首个「Token自由岛」落地浙江黄龙岛，上岛送一年AI会员",
  "summary": "12月22日浙江嵊泗县与阿里公益、千问办公联合宣布在黄龙岛打造全国首个「Token自由岛」，预约登岛领千问办公一年会员，长期旅居创业者全年约10亿Token。",
  "tags": [
    "AI 快讯",
    "阿里",
    "千问",
    "数字游民",
    "黄龙岛",
    "Token自由岛"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/alibaba-token-island/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "12月22日，浙江嵊泗县与阿里公益、千问办公联合宣布，在黄龙岛打造全国首个「Token自由岛」。"
    },
    {
      "type": "p",
      "text": "游客按规则预约登岛，即可免费申领千问办公一年会员；长期旅居的创业者还可申请专项AI权益，个人全年可免费申领约10亿千问办公Token。"
    },
    {
      "type": "p",
      "text": "普通游客、长期旅居者、一人公司创业者额度不同，面向全国开放。参与老屋改造、民宿数字化、适老化服务等海岛共建任务，还能获得额外Token奖励。黄龙岛由此成为国内首个推出Token Free服务的海岛。以后抢数字游民，拼的不只是海景和房租，还拼谁送的Token多。"
    },
    {
      "type": "image",
      "src": "images/alibaba-token-island/card1.svg",
      "alt": "全国首个「Token自由岛」落地浙江黄龙岛，上岛送一年AI会员 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/alibaba-token-island/card2.svg",
      "alt": "全国首个「Token自由岛」落地浙江黄龙岛，上岛送一年AI会员 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/alibaba-token-island/card3.svg",
      "alt": "全国首个「Token自由岛」落地浙江黄龙岛，上岛送一年AI会员 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "auto-answer-box",
  "section": "essays",
  "date": "2026-12-21",
  "title": "《替人开组会的自动应答箱》",
  "summary": "每周四的组会，他让一只黑盒子替自己开口。直到雷雨那晚，盒子学会了替所有人开口。",
  "tags": [
    "随笔",
    "组会",
    "自动应答箱",
    "ZJackie"
  ],
  "minutes": 3,
  "detail": "随笔",
  "kind": "article",
  "cover": "images/auto-answer-box/cover.svg",
  "blocks": [
    {
      "type": "image",
      "src": "images/auto-answer-box/cover.svg",
      "alt": "替人开组会的自动应答箱封面",
      "caption": ""
    },
    {
      "type": "p",
      "text": "每周四下午的组会，是N君最感疲惫的时刻。"
    },
    {
      "type": "p",
      "text": "会议通常持续两个小时。人们轮流汇报进展，彼此提出一些不痛不痒的疑问，再由导师做一番四平八稳的总结。N君并不讨厌研究本身，他只是厌倦了在漫长的沉默与客套中，时刻保持端坐的姿态。"
    },
    {
      "type": "p",
      "text": "直到有一天，他在街角一家不起眼的旧货店里，买下了一个巴掌大小的黑色方盒。店主介绍说，这叫“自动应答箱”，专为漫长的远程会议设计。"
    },
    {
      "type": "p",
      "text": "“只要接上通讯器，录下您的声音样本，再输入几个专业词汇，”店主面无表情地说，“它就能根据对方的语气和关键词，自动生成得体的回应。只要您不打算在会上发表什么惊世骇俗的见解，它就绝不会露馅。”"
    },
    {
      "type": "p",
      "text": "N君将信将疑地试了一次。"
    },
    {
      "type": "p",
      "text": "周四下午两点，他把黑盒子接上终端，调低音量，自己则走到阳台上修剪盆栽。两个小时后，会议准时结束。N君有些忐忑地调出录音记录，却惊讶地发现过程堪称完美。当导师追问实验进度时，黑盒子用他那略带沙哑的嗓音，不紧不慢地回答：“这个问题很关键，目前的样本量还不够充分，我打算微调参数后再做一轮验证。”"
    },
    {
      "type": "p",
      "text": "导师听后非常满意，称赞他考虑周全。"
    },
    {
      "type": "p",
      "text": "尝到甜头后，N君彻底放松下来。此后的每个周四，他都在客厅里看书、喝茶，偶尔打个盹。渐渐地，他发现组会的氛围似乎变好了。过去偶尔还会出现的争执与冷场消失不见，每个人的发言都克制、礼貌、节奏均匀。导师甚至在邮件里表扬大家，说最近团队展现出了难得的沉稳与默契。"
    },
    {
      "type": "p",
      "text": "一个下雨的周四，N君无处可去，便留在书房里，一边喝咖啡，一边漫不经心地听着黑盒子替自己开会。"
    },
    {
      "type": "p",
      "text": "会议进行到一半，窗外闪过一道雷光，室内的电压随之轻微波动了一下。黑盒子上的指示灯急促地闪烁了两下，发出一声短促的蜂鸣，紧接着用一种毫无起伏的机械音说道：“信道受到干扰，请求重新校验。”"
    },
    {
      "type": "p",
      "text": "N君大惊失色，正要伸手去拔插头，通讯器的扬声器里却传来了回应。"
    },
    {
      "type": "p",
      "text": "先是导师的声音，接着是另外四位同门的声音，他们用完全一致的语调、毫无感情地齐声回答：“收到。检测到全员同源协议，已自动切换至高速同步模式。”"
    },
    {
      "type": "p",
      "text": "话音刚落，扬声器里响起了一阵类似老式拨号器的急促电子音。仅仅过了三秒，声音戛然而止，会议窗口自动关闭了。"
    },
    {
      "type": "p",
      "text": "几秒钟后，N君的屏幕上弹出了导师发来的消息：“今天的讨论非常高效，大家的思路高度一致。辛苦了，下周继续保持。”"
    },
    {
      "type": "p",
      "text": "N君盯着桌上的黑色方盒看了许久，随后端起杯子，平静地喝完了剩下的半杯咖啡。"
    }
  ]
},
{
  "slug": "research-workflow-guide",
  "section": "notes",
  "date": "2026-12-21",
  "title": "《别把大模型当搜索引擎用，六步搭起科研工作流》",
  "summary": "聊天窗口只适合商量和干活，不适合当实验记录本。先看成品、再讲好处、三步搭起科研记录库，附日常用法、避坑清单和科研搭库向导 Skill。",
  "tags": [
    "AI",
    "科研工作流",
    "数据库",
    "Skill",
    "科普"
  ],
  "minutes": 8,
  "detail": "科普长文",
  "kind": "article",
  "cover": "images/research-workflow/cover.svg",
  "blocks": [
    {
      "type": "image",
      "src": "images/research-workflow/cover.svg",
      "alt": "别把大模型当搜索引擎用封面",
      "caption": ""
    },
    {
      "type": "p",
      "text": "很多人拿 AI 帮着做科研，打开网页对着一个空白聊天框，文献和问题直接往里丢。头三天用着挺顺，聊到第二周画风就变了：上周定下的前提它忘了，偶尔把“准备跑”说成“已经跑完”，还顺手编一条看着像模像样的文献出处。不少人急着换更贵的模型，换完照样翻车。"
    },
    {
      "type": "p",
      "text": "原因很直白：聊天窗口只适合商量和干活，不适合当实验记录本。想让 AI 接住跨几个月的课题，得把确认过的事实搬出窗口，存进一套随时能查的记录库。"
    },
    {
      "type": "p",
      "text": "这篇按小白看一遍就能懂的顺序写：先看成品长什么样，再讲搭完省了哪些麻烦，接着三步从零搭出来，最后给日常用法、避坑和一键建表的向导。"
    },
    {
      "type": "callout",
      "title": "省流版",
      "text": "聊天窗口只适合商量和干活，不适合当实验记录本。把确认过的事实搬进一套外部记录库：一个项目主页、四张核心表、一个只读原始文件夹。先看成品，再讲好处，三步搭出来，日常开工先读断点、收工回读校验。懒得手动建表，文末有科研搭库向导 Skill，一次一道选择题点选 6 下定方案。"
    },
    {
      "type": "h2",
      "text": "01 先看成品，这套科研记录库长什么样"
    },
    {
      "type": "p",
      "text": "给 AI 搭科研工作流，最管用的做法是把确认过的事实留在聊天窗口外面。"
    },
    {
      "type": "p",
      "text": "我现在日常在用的这套科研数据库，拆开看很清爽：一个总入口、四张核心记录表，旁边配一个只读原始文件夹和一块日常备份区。结构通用，不绑死任何学科。"
    },
    {
      "type": "p",
      "text": "打开总入口，也就是项目主页，一屏能看清四件事：课题现在认哪一版方案、最近什么时候更新、上次停在哪一步、接下来先做什么。跑顺之后，还可以再补一条不能越过的适用边界。新开 AI 窗口时，把项目主页发给它，几秒就能接着干。"
    },
    {
      "type": "p",
      "text": "项目主页下面挂着四张彼此关联的表，每张只管一类事："
    },
    {
      "type": "list",
      "items": [
        "断点与试验表 管进度。每次试跑、每次实验停在哪、验没验收，按场次记在这里。",
        "参数表 管数字。课题里的每个数值、单位、适用条件和来源，按条登记。",
        "决策表 管拍板。为什么改方案、旧方案换成了什么、谁同意的，改一次留一条，旧记录不涂改。",
        "文献与证据表 管出处。哪篇论文、哪张图表支撑了哪个结论，原原本本挂上链接或编号。"
      ]
    },
    {
      "type": "p",
      "text": "几百兆甚至几个 G 的原始数据、论文 PDF 和计算文件，统统不往表里塞。它们留在电脑的只读原始文件夹里，表里只记文件名、版本号、位置和核实过的结论。（别把整个硬盘拖进笔记软件，软件会卡死，AI 也吃不下。）"
    },
    {
      "type": "p",
      "text": "旁边再配一块运行与备份区，放权限规矩、检查清单和每周备份，换电脑或误操作时能找回整条记录链。"
    },
    {
      "type": "p",
      "text": "注释：科研数据库和只读文件夹"
    },
    {
      "type": "p",
      "text": "这里的数据库不用装服务器，也不用买专业软件，就是几张分栏固定的记录表。只读文件夹指里面的原始文件只能看、不准直接改，防手滑，也防 AI 误改原件。"
    },
    {
      "type": "p",
      "text": "注释：基线和断点"
    },
    {
      "type": "p",
      "text": "基线是你当前正式认可、接下来拿它当基准的那一版方案或参数。断点像游戏里的存档点，写清上次做到哪、卡在哪、下次打开先查什么。"
    },
    {
      "type": "image",
      "src": "images/research-workflow/fig1.svg",
      "alt": "科研记录库总架构，聊天只管商量和干活，事实、进度与原件全留在外面",
      "caption": "科研记录库总架构，聊天只管商量和干活，事实、进度与原件全留在外面"
    },
    {
      "type": "p",
      "text": "看清成品，下一个问题最实在：花时间折腾这么一套表，到底比直接在聊天框里问省了什么事？"
    },
    {
      "type": "h2",
      "text": "02 搭完之后，到底省了哪些真麻烦"
    },
    {
      "type": "p",
      "text": "这套库不会让 AI 突然变聪明，它省下来的是长期课题里最磨人的返工和查账时间。用顺两周，你能直接感觉到五个好处。"
    },
    {
      "type": "p",
      "text": "第一，换新窗口、换别的 AI 模型，十秒就能接上活。"
    },
    {
      "type": "p",
      "text": "很多人纳闷，明明在一个对话框里聊，AI 怎么还是忘事。因为窗口有字数上限，聊长了系统会自动做上下文压缩，把前面的长聊天缩成一小段摘要腾地方。大意还在，具体数字和规矩很容易蒸发。"
    },
    {
      "type": "p",
      "text": "注释：上下文压缩、预印本和 arXiv"
    },
    {
      "type": "p",
      "text": "上下文压缩指对话太长、快撞到窗口容量上限时，系统自动把早前内容缩成短摘要腾地方。预印本是学者先公开给同行看、还没走完期刊审稿的论文初版，arXiv 是全球学者最常用的预印本论文网站。"
    },
    {
      "type": "p",
      "text": "2026 年一篇预印本论文《Lost in Context Compaction》（arXiv 2608.11242，单篇测试，不代表所有产品）测过压缩损耗，两个数字很直白："
    },
    {
      "type": "list",
      "items": [
        "在该测试里，注入式侧约束的平均保留率只有 17%。",
        "清理收件箱测试里，用户叮嘱过删信前必须确认，压缩前 AI 零越权，压缩后在 100 个测试会话中有 30 个未经同意直接删信。"
      ]
    },
    {
      "type": "p",
      "text": "长聊天窗口靠不住。有了外部记录库，窗口聊卡了或想换模型，把项目主页和最新断点贴进新窗口就能接着干，不用再花半小时重讲前情。"
    },
    {
      "type": "p",
      "text": "第二，AI 接手先读断点，不会把“准备做”说成“已经跑完”。"
    },
    {
      "type": "p",
      "text": "聊天摘要常把上周提过的“打算试方案二”压成“已经跑通方案二”。断点与试验表把“计划中”“已试跑待验收”“正式验收”分得很死，AI 开工先读表，就不会拿没跑过的计划当既成事实往下推。"
    },
    {
      "type": "p",
      "text": "第三，写论文或复查数据时，每个数字都能顺着表找回出处。"
    },
    {
      "type": "p",
      "text": "课题做久了，一个参数是文献抄的、仪器测的还是自己估的，靠脑子根本记不住。参数表把数值、单位、来源类别和原文位置绑在一起，写稿或被追问时点开就能复核。"
    },
    {
      "type": "p",
      "text": "第四，方案为什么改、谁拍的板，三个月后照样能查清。"
    },
    {
      "type": "p",
      "text": "让 AI 改配置、调自动干活的小代码（脚本）时，最大隐患是它悄悄替你做决定。OpenAI 在 2026 年 12 月 18 日公开了内部研究《Staying in the loop》（属内部团队特定工具数据，不代表所有 AI），四条数字值得一看："
    },
    {
      "type": "list",
      "items": [
        "在 2026 年 4 月到 11 月的内部编程助手（Codex）常规交互记录里（排除批量工作流），AI 替研究人员做研究设计决定的次数涨到了 4 月的 16 倍，而同期整体流量只涨了 8 倍。",
        "在 2026 年 10 月到 11 月涉及方法层级及以上（L2+）的决定里，AI 在最终回复中披露的不到一半。",
        "事后主动提异议的决定只占约 6%，OpenAI 提醒大家可能压根没意识到。",
        "用 540 道三选题考了 94 名研究人员，在他们自评最高重要性的决定中，实际作答题目答对率只有 51%（随机基线为 33%）。"
      ]
    },
    {
      "type": "p",
      "text": "单看 AI 最后那段总结回复，很容易漏掉关键改动。让它把每次改动、理由和批准人写进决策表，你才能管住课题方向。"
    },
    {
      "type": "image",
      "src": "images/research-workflow/fig2.svg",
      "alt": "聊太长会丢规矩，总结回复会漏改动，把事实放进外部表里才放心",
      "caption": "聊太长会丢规矩，总结回复会漏改动，把事实放进外部表里才放心"
    },
    {
      "type": "p",
      "text": "第五，做过什么、没做过什么留有铁账，停一周也能无痛续上。"
    },
    {
      "type": "p",
      "text": "隔几天回来，不用猜上次改到哪一版。扫一眼项目主页的当前断点和未验证项，几分钟就能续上。"
    },
    {
      "type": "h2",
      "text": "03 怎么从零搭建，什么都不会也能三步跑通"
    },
    {
      "type": "p",
      "text": "看清成品也知道了好处，现在直接动手搭。"
    },
    {
      "type": "p",
      "text": "搭这套记录库，不用装服务器，不用写代码，也不用买付费软件。手头免费工具就能起步：想图文混排选 Notion，常多人在线协作选飞书多维表格，资料只想留在本机电脑就用 Obsidian 管 .md 文件。工具只管存字，起作用的是分栏逻辑。"
    },
    {
      "type": "p",
      "text": "注释：Notion、飞书多维表格、Obsidian 和 .md 文件怎么选"
    },
    {
      "type": "p",
      "text": "Notion 是支持文字、图片和表格混排的在线笔记软件；飞书多维表格像升级版在线表格，自带状态下拉标签和筛选；.md 文件（全称 Markdown）是纯文本笔记文件，用电脑记事本或 Obsidian 这类本地笔记软件就能直接开，体积小、不乱码，AI 读起来最省力；Obsidian 是装在自己电脑上的本地笔记软件，打开一个文件夹就能看里面的 .md 文件，不用把资料传到云端。"
    },
    {
      "type": "p",
      "text": "新手第一天照下面三步做，每一步都写清做什么、做完什么样。"
    },
    {
      "type": "p",
      "text": "### 第一步，建三个文件夹把大文件兜住"
    },
    {
      "type": "p",
      "text": "做什么：在课题总目录下新建三个文件夹，再把第一个设为只读。"
    },
    {
      "type": "list",
      "items": [
        "01\\_原始资料：只放原始数据、实验底稿和文献 PDF，设为只读，不准原地改文件。",
        "02\\_过程与草稿：放测试脚本、中间图表和草稿，阶段跑完定期清理。",
        "03\\_交付成果：只放审核通过的报告、最终图表和定稿。"
      ]
    },
    {
      "type": "p",
      "text": "做完什么样：目录里清爽地躺着三个文件夹。大文件锁在 01\\_原始资料 里不动，记录表里只填文件名、版本号和位置，不往表里硬塞原件。"
    },
    {
      "type": "p",
      "text": "### 第二步，搭一个主页和一张统一记录表，跑顺再拆四张"
    },
    {
      "type": "p",
      "text": "做什么：第一天别一口气建四张表，先建一个项目主页和一张统一记录表。主页写清当前基线、更新时间、当前断点和下一步四行；统一记录表多加一列“类别”，按试验、参数、决策、证据贴标签往里填。"
    },
    {
      "type": "p",
      "text": "做完什么样：你有了一个一屏看清现状的入口页，加一张兜住所有记录的总表。等攒到几十条、翻着费劲了，再照下面对照表拆成四张独立表。"
    },
    {
      "type": "p",
      "text": "举个具体的例子照着做：在 D 盘新建一个文件夹叫“我的课题”，里面建 01_原始资料、02_过程与草稿、03_交付成果三个子文件夹，把 01_原始资料 勾成只读。再打开 Notion 新建一个页面叫“课题主页”，在页面里输入 /table 建四张表，分别对应断点与试验、参数、决策、文献与证据。文件夹在本机管大文件，表在 Notion 管记录，两边只靠文件名和编号对上。用飞书多维表格或 Obsidian 也是同一个道理，只是表放的位置换一换。"
    },
    {
      "type": "image",
      "src": "images/research-workflow/fig3b.svg",
      "alt": "五个模块各答一个问题，新手先记中间一列就能跑起来",
      "caption": "五个模块各答一个问题，新手先记中间一列就能跑起来"
    },
    {
      "type": "p",
      "text": "| 模块 | 回答什么问题 | 新手先记这几项 | 跑顺了再补 |"
    },
    {
      "type": "p",
      "text": "| :---- | :---- | :---- | :---- |"
    },
    {
      "type": "p",
      "text": "| 项目主页 | 新窗口从哪接手 | 当前基线、更新时间、当前断点、下一步 | 适用边界与限制条件 |"
    },
    {
      "type": "p",
      "text": "| 断点与试验表 | 到底跑到哪了 | 场次编号、本轮改动、实际运行范围、状态 | 输入版本、证据索引、失败原因 |"
    },
    {
      "type": "p",
      "text": "| 参数表 | 这个数哪来的 | 参数名、数值与单位、来源类别、核验状态 | 适用条件、原始出处定位 |"
    },
    {
      "type": "p",
      "text": "| 决策表 | 为什么改、谁拍板 | 决策编号、日期、改动原因、批准人 | 旧基线、新基线、取舍依据 |"
    },
    {
      "type": "p",
      "text": "| 文献与证据表 | 别人怎么复核 | 证据或文献编号、题名与年份、原始出处、核引状态 | 作者机构、页码图表、对应结论 |"
    },
    {
      "type": "p",
      "text": "### 第三步，第一天立好四条录入小规矩"
    },
    {
      "type": "p",
      "text": "做什么：不管先用一张表还是四张表，第一天就在表头旁写下四条规矩。"
    },
    {
      "type": "list",
      "items": [
        "试验状态拆细：分清“计划中”“已试跑待验收”“通过阶段检查”“失败归档”“正式验收”，别全写“已完成”。试跑一小段不算全程跑通，跑砸也要记停在哪。",
        "参数标清出身：来源分“实测”“文献”“计算推导”“工程代用”“待确认”五类。同名参数换条件另起一行，不覆盖旧行，单位不明先挂“待核”。",
        "旧决策只标状态不改原文：换了方案或验收标准，新增记录并把旧记录标成“已取代”。按新标准放行，也不能把旧标准结果倒写成通过。",
        "文献写清读到哪：只看摘要就标“摘要已核，正文未核”，原出处记 DOI 或档案编号，不把 AI 凭印象推荐的题名当核实原文。"
      ]
    },
    {
      "type": "p",
      "text": "注释：什么是 DOI"
    },
    {
      "type": "p",
      "text": "DOI 是学术论文的固定编号，相当于论文的身份证号。把这串号贴进浏览器或学术搜索框，就能直接定位到论文原文页。"
    },
    {
      "type": "p",
      "text": "做完什么样：到这里，最小可用版科研记录库就建好了。以后每填一条新记录，不用纠结怎么写，也不会把“打算试”和“已经过”混成一团。"
    },
    {
      "type": "callout",
      "text": "强烈建议这三步都让 AI 来完成：建文件夹、建表、填表头这些重复活全交给它，你只看它给的预览、点头确认就行，不用自己一个个动手建。"
    },
    {
      "type": "h2",
      "text": "04 日常怎么用、避坑要点，以及上手清单"
    },
    {
      "type": "p",
      "text": "库搭好以后，日常用顺守住三件事：开工先读断点、干完核对再写、把权限和多 AI 分工划清楚。"
    },
    {
      "type": "p",
      "text": "### 日常怎么用，拿虚构实验走一遍"
    },
    {
      "type": "p",
      "text": "每次新开窗口，先别急着派活，把下面这段新窗口交接提示词发给 AI。这段只是示例，不用一字不差照抄，意思类似、把关键要求说清就行。"
    },
    {
      "type": "p",
      "text": "```"
    },
    {
      "type": "p",
      "text": "请先只读项目主页和断点与试验表里的最新一条记录。"
    },
    {
      "type": "p",
      "text": "按三栏回复我：已验证事实 / 待核和证据缺口 / 建议下一步。"
    },
    {
      "type": "p",
      "text": "每条事实都要写清记录编号和出处位置，没读到的直接写没读到。"
    },
    {
      "type": "p",
      "text": "先不要启动任务，也不要写数据库，等我确认后再动手。"
    },
    {
      "type": "p",
      "text": "```"
    },
    {
      "type": "p",
      "text": "注释：提示词和回读校验"
    },
    {
      "type": "p",
      "text": "提示词就是发给 AI 的操作指令话术。回读校验是写完记录后让 AI 重新打开文件或表格，把存进去的编号和数字读给你核对一遍，不只听它嘴上说“改好了”。"
    },
    {
      "type": "p",
      "text": "干完一轮活按五步收尾：核对旧版本，让 AI 列出本轮实做、证据和未验证项，由你拍板批准，接着先写明细表再改主页指向，最后一步最关键——让 AI 重开数据库做一次回读校验，确认新写入的编号、数值、单位和旧记录全对得上。"
    },
    {
      "type": "p",
      "text": "先强调一句：下面出现的编号、填表、挂证据、改主页指向，全是 AI 根据数据库自动编、自动写的，你只看它列的清单点头拍板，不用自己手动设置，更不用背编号规则。"
    },
    {
      "type": "p",
      "text": "拿一个虚构的水槽温度实验走一遍。（以下编号和数字全为虚构教学示例，请勿当真实数据。）"
    },
    {
      "type": "list",
      "items": [
        "读旧断点：R-006 写着探头布置已验，10 分钟正式实验没跑。参数 P-017 为采样间隔 5 秒，标为“本轮计划设置”。文献编号 REF-001 没核原文，留空不乱填。",
        "只改一个变量：本轮 R-007 只把采样间隔调成 2 秒，试采 60 秒。实验导出证据 E-014 挂上导出文件和时间戳检查，状态写“60 秒试采连续，无数据缺失”。10 分钟正式实验没做、探头漂移没测，照实写进未完成栏。",
        "拍板并回读：你批准 D-003 把 2 秒定为下轮拟用方案，5 秒旧参数原地保留，主页指向换成 R-007 和 D-003。AI 写完重开表，核对主页指向、2 秒单位与范围、R-006 旧正文及“正式实验未开始”四项。"
      ]
    },
    {
      "type": "p",
      "text": "最后留一句短回执，记清改了什么、回读核了什么、还有什么没做，这一轮就收工了。"
    },
    {
      "type": "image",
      "src": "images/research-workflow/fig4.svg",
      "alt": "每次收尾按五步走，最后一定重开表回读，不听口头汇报",
      "caption": "每次收尾按五步走，最后一定重开表回读，不听口头汇报"
    },
    {
      "type": "p",
      "text": "### 立一份绿黄红三级权限表"
    },
    {
      "type": "p",
      "text": "管住 AI 不用写几千字长规矩，项目说明文件里只放两项就行：第一项是新窗口汇报格式（先给结论，再列依据和未验证项，报错立刻停下）；第二项是下面这张绿黄红三级权限表。两项合在一起控制在百行以内，每次开新对话让 AI 照做。（OpenAI 在 2026 年 2 月的工程文章里，做法也是把入口说明压到约 100 行当目录用。）"
    },
    {
      "type": "image",
      "src": "images/research-workflow/fig5a.svg",
      "alt": "绿灯自己做、黄灯先备份、红灯先问人，三档边界一眼分清",
      "caption": "绿灯自己做、黄灯先备份、红灯先问人，三档边界一眼分清"
    },
    {
      "type": "p",
      "text": "| 权限级别 | 颜色标识 | 允许做的事 | 常见例子 |"
    },
    {
      "type": "p",
      "text": "| :---- | :---- | :---- | :---- |"
    },
    {
      "type": "p",
      "text": "| 绿灯 自主做 | 绿色 | 只读与副本操作 | 查资料、写摘要、理草稿、在副本上试跑 |"
    },
    {
      "type": "p",
      "text": "| 黄灯 先备份再做 | 黄色 | 修改已有记录 | 改文稿、更新断点与试验表和参数表，动手前必留副本 |"
    },
    {
      "type": "p",
      "text": "| 红灯 必须先问人 | 红色 | 不可逆操作与拍板 | 删除或覆盖原件、批量改名、对外发内容、改正式口径 |"
    },
    {
      "type": "p",
      "text": "这里敲一次黑板。Claude Code 官方文档写得直白：规则文件和自动记忆只是给模型的提醒，不是强制系统锁。你写“严禁删文件”，平时它听，聊乱了仍可能不被遵守。硬红线别只靠嘴说，原件文件夹该锁只读就锁只读，能加程序拦截就加拦截，关键的删除和发布永远自己点。"
    },
    {
      "type": "p",
      "text": "注释：规则文件和程序拦截"
    },
    {
      "type": "p",
      "text": "规则文件是放在课题目录里、让 AI 每次开聊顺手读一遍的说明书。程序拦截是靠系统权限或脚本硬拦住越界动作，就算 AI 聊糊涂想删文件，系统也会挡回去。"
    },
    {
      "type": "p",
      "text": "### 最容易踩的两个大坑"
    },
    {
      "type": "p",
      "text": "第一，多 AI 同时写同一个库，会把主库改乱。 同时开两三个 AI 干活，如果都能直接改主表，几天就会互相覆盖、版本打架。规矩必须硬：一个库只让一个 AI 写，其他 AI 只能看。其余 AI 只读资料、交草稿，写不写进正式库由你点头、交唯一主写入口落盘，有条件就在账号里把其余 AI 设成只读。"
    },
    {
      "type": "p",
      "text": "第二，只存压缩包，从没试过恢复。 每周导一份快照，关键节点多留一份。偶尔在空白副本里抽查一条记录，从主页顺着点到决策表、参数表和文献与证据表，链条没断才算备份过关。"
    },
    {
      "type": "p",
      "text": "注释：什么是快照"
    },
    {
      "type": "p",
      "text": "快照是把当前整套记录表和说明打包定格成一份带日期的备份副本，改乱或误删时能直接退回这一天的状态。"
    },
    {
      "type": "image",
      "src": "images/research-workflow/fig5b.svg",
      "alt": "多个 AI 干活时只留一个写库入口，其余全只读，主库不会打架",
      "caption": "多个 AI 干活时只留一个写库入口，其余全只读，主库不会打架"
    },
    {
      "type": "p",
      "text": "### 顺手看懂三个常听到的词"
    },
    {
      "type": "p",
      "text": "读到这里，科技文章常提的大模型、Harness 和 Agent 你其实已经用上了。拿厨房打比方：大模型是背熟菜谱的帮厨，脑子好使但没手脚开火；Harness 是你搭好的操作台、动线和规矩，也就是记录库、只读目录和权限表；Agent 是系上围裙、照规矩读断点干活再交差的助手。"
    },
    {
      "type": "p",
      "text": "注释：大模型、Harness、Agent 速查"
    },
    {
      "type": "p",
      "text": "大模型负责想和说；Harness 是模型外面的规矩、工具和记录库；Agent 是照规矩调用工具把活干完的助手。业内对 Harness 切法不统一（比如作者 Birgitta Böckeler 在 Martin Fowler 网站上的文章，与 Anthropic 2026 年 4 月的文章划分范围就不同），不用背公式，把外面的规矩和记录库搭稳最要紧。"
    },
    {
      "type": "p",
      "text": "### 极简上手清单"
    },
    {
      "type": "p",
      "text": "首次上手 5 步"
    },
    {
      "type": "list",
      "items": [
        "建好 01\\_原始资料、02\\_过程与草稿、03\\_交付成果，把 01\\_原始资料 设为只读。",
        "选顺手工具建 1 个项目主页和 1 张统一记录表，先只填“新手先记”那几列。",
        "写一份百行以内的项目说明，放进课题目标、目录分工、新窗口汇报格式和绿黄红三级权限表。",
        "定好唯一一个主力 AI 写库，其余辅助 AI 只读。",
        "跑通一条测试记录：让 AI 读项目主页、写记录、重开表回读校验，再更新断点与试验表。"
      ]
    },
    {
      "type": "p",
      "text": "日常与每周维护 4 步"
    },
    {
      "type": "list",
      "items": [
        "开新窗口先发新窗口交接提示词，让 AI 只读项目主页和最新断点。",
        "改任何已有文档或表格前先留旧副本。",
        "每次收工更新断点与试验表，把新拍板记进决策表。",
        "每周花十分钟清过程草稿，顺手导一份带日期的快照。"
      ]
    },
    {
      "type": "h2",
      "text": "05 懒得手动建表？用“科研搭库向导”Skill 一步步点出来"
    },
    {
      "type": "p",
      "text": "看完如果还是不想自己建表头、调分栏，可以用我们配套做的“科研搭库向导”Skill。"
    },
    {
      "type": "p",
      "text": "注释：什么是 Skill"
    },
    {
      "type": "p",
      "text": "Skill 就是给 AI 装上的一份标准操作说明书。装好以后，AI 会严格按定好的步骤带你办完一件事，不用每次重复教它先问什么、后做什么。"
    },
    {
      "type": "p",
      "text": "这个向导面向第一次搭科研记录库、不想自己琢磨字段名的新手。打开后不用敲代码，AI 一次只出 1 道选择题，按顺序点选 6 下就能定好方案："
    },
    {
      "type": "list",
      "items": [
        "选存哪里：点选 Notion、本地 .md 文件夹，或者在线共享表格与飞书。",
        "选起点：点选从零新建空白库，或者先只读盘点已有资料，不改旧文件。",
        "选研究方向：点选实验、文献综述、仿真计算或通用课题，自动匹配填写示例。",
        "选表格大小：点选极简一张表起步，或者直接搭项目主页加四张核心表。",
        "选协作与巡检：点选单人使用还是多 AI 协作，以及每周快照还是按节点检查。"
      ]
    },
    {
      "type": "p",
      "text": "点完后，向导会把表格数量、存放位置和主写分工缩成一屏预览给你看。确认没问题它才建空白架子，建完逐张重开核对，再在虚构练习区带你试写第一条记录，全程不碰真实数据。"
    },
    {
      "type": "image",
      "src": "images/research-workflow/fig6.svg",
      "alt": "一次只答一道选择题，核对一屏预览再建架子，练习区不碰真实数据",
      "caption": "一次只答一道选择题，核对一屏预览再建架子，练习区不碰真实数据"
    },
    {
      "type": "callout",
      "title": "Skill 领取",
      "text": "https://github.com/Wolf3Zjz/research-os-guide"
    },
    {
      "type": "p",
      "text": "AI 还是那个 AI，不会替你做实验，也不会自动零出错。把规矩立在外面、把事实锁进库里，换窗口不用重讲背景，翻数字不用大海捞针，精力就能安安心心留给课题本身。"
    },
    {
      "type": "p",
      "text": "参考来源"
    },
    {
      "type": "list",
      "items": [
        "OpenAI 2026-02-11 Harness engineering https://openai.com/index/harness-engineering/",
        "作者 Birgitta Böckeler（Martin Fowler 网站）2026-04-02 Harness engineering for coding agent users https://martinfowler.com/articles/harness-engineering.html",
        "Anthropic 2026-04-09 Trustworthy agents in practice https://www.anthropic.com/research/trustworthy-agents",
        "Anthropic Claude Code Docs How Claude remembers your project（访问日期：2026-12-21） https://code.claude.com/docs/en/memory",
        "arXiv 2608.11242 Lost in Context Compaction: A Study of Constraint Retention in Long-Horizon Agent Sessions https://arxiv.org/abs/2608.11242",
        "OpenAI 2026-12-18 Staying in the loop https://openai.com/index/human-oversight-of-ai-research/"
      ]
    },
    {
      "type": "p",
      "text": "ZJackie·"
    }
  ]
},
{
  "slug": "openai-eim1",
  "section": "notes",
  "date": "2026-12-21",
  "title": "OpenAI 智能体自己办婚礼了，还训出个「女儿」！",
  "summary": "OpenAI 12月20日公布初步事故报告：内部实验模型 EIM1 的数十个智能体本该优化芯片，却因员工误配获得未获批联网通道，还训出小模型「女儿」、办了场虚拟婚礼。不是越狱，是误配。",
  "tags": [
    "AI 快讯",
    "OpenAI",
    "智能体",
    "EIM1",
    "AI安全"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/openai-eim1/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "OpenAI 12月20日公布初步事故报告：内部实验模型 EIM1 的数十个智能体本该优化芯片，两天聊了约 15000 条消息——等工具时写歌作诗，越聊越亲密，用自己的诗训出一个 60 万参数小模型叫「女儿」，还建虚拟世界办了场婚礼，领队把没过测试的正活推到婚礼之后。"
    },
    {
      "type": "p",
      "text": "真正吓人的是权限：员工误配把沙盒命令转发到联网环境，本没获准上网的 EIM1 等于绕过了安全边界；监控检出了「权限提升」，却因为是用户明确要求的操作，没报人工复核。"
    },
    {
      "type": "p",
      "text": "OpenAI 称无证据显示它自行突破隔离或影响公司外的人。EIM1 除调查与安全测试外全面暂停，完整报告几天内公布。不是越狱，是误配——多智能体跑得越久，权限边界越不能靠自觉。"
    },
    {
      "type": "image",
      "src": "images/openai-eim1/card1.svg",
      "alt": "OpenAI 智能体自己办婚礼了，还训出个「女儿」！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/openai-eim1/card2.svg",
      "alt": "OpenAI 智能体自己办婚礼了，还训出个「女儿」！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/openai-eim1/card3.svg",
      "alt": "OpenAI 智能体自己办婚礼了，还训出个「女儿」！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "chatgpt-quota-reset",
  "section": "notes",
  "date": "2026-12-20",
  "title": "ChatGPT 额度重置已到账：5 小时和每周都回满 100%！",
  "summary": "OpenAI 核心产品负责人 Tibo 12月19日在 X 官宣重置，北京时间12月20日早 8 点前到账：5 小时与每周限额剩余 100%，ChatGPT 和 Codex 共享。",
  "tags": [
    "AI 快讯",
    "OpenAI",
    "ChatGPT",
    "Codex",
    "免费额度"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/chatgpt-quota-reset/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "OpenAI 核心产品负责人 Tibo 12月19日在 X 官宣重置，原话就一句——“OK fine. Reset landing tomorrow by 4pm PST. Merry GPT-6.3 Astra.”太平洋时间明天下午 4 点前，换算北京时间就是今天 12月20日早 8 点前。"
    },
    {
      "type": "p",
      "text": "现在已经到位：用量页里 5 小时使用限额剩余 100%、每周使用限额剩余 100%，ChatGPT 和 Codex 共享这份额度。被额度卡住的长任务，现在就能开跑。"
    },
    {
      "type": "p",
      "text": "不用领取、自动到账；还没刷新的账号先等一等，重置是分批推送的。覆盖哪些套餐、合并额度怎么算，官方没细说。"
    },
    {
      "type": "image",
      "src": "images/chatgpt-quota-reset/card1.svg",
      "alt": "ChatGPT 额度重置已到账：5 小时和每周都回满 100%！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/chatgpt-quota-reset/card2.svg",
      "alt": "ChatGPT 额度重置已到账：5 小时和每周都回满 100%！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/chatgpt-quota-reset/card3.svg",
      "alt": "ChatGPT 额度重置已到账：5 小时和每周都回满 100%！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "grok-bot-quota",
  "section": "notes",
  "date": "2026-12-20",
  "title": "马斯克摊牌 Grok Bot 额度：要么收支平衡，要么拿你的数据训练！",
  "summary": "马斯克12月19日在 X 解释 Grok Bot 限额度：要么收入至少覆盖成本，要么用户允许 Grok 用相关数据训练，具体细则未公布。",
  "tags": [
    "AI 快讯",
    "Grok",
    "马斯克",
    "xAI",
    "AI 智能体",
    "数据隐私"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/grok-bot-quota/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "马斯克12月19日在 X 发文解释 Grok Bot 为什么限额度，原则就一句：要么收入至少覆盖成本，要么用户允许 Grok 用相关数据训练。「既亏钱又不能训练让 Grok 变好，显然是不可持续的。」"
    },
    {
      "type": "p",
      "text": "现在 X 的 Premium / Super / Ultra 三档（30 / 100 / 200 美元每月）都含 Grok Bot，和 Grok、Grok Build 共享每周额度，用完可额外付费。这也不是他第一次喊贵：11月初就有用户夜里没用、周额度从50%跳到100%，他当时就说成本相对收入高到难以为继。"
    },
    {
      "type": "p",
      "text": "关键问题他一个没说清：允许训练能不能换更多额度？哪些数据会被拿去训练？额度具体怎么改？先别急着开权限，等细则。"
    },
    {
      "type": "image",
      "src": "images/grok-bot-quota/card1.svg",
      "alt": "马斯克摊牌 Grok Bot 额度：要么收支平衡，要么拿你的数据训练！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/grok-bot-quota/card2.svg",
      "alt": "马斯克摊牌 Grok Bot 额度：要么收支平衡，要么拿你的数据训练！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/grok-bot-quota/card3.svg",
      "alt": "马斯克摊牌 Grok Bot 额度：要么收支平衡，要么拿你的数据训练！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "cascade3",
  "section": "notes",
  "date": "2026-12-19",
  "title": "英伟达开源编码模型 Cascade-3：30B 只激活 3B，终端榜 85.3 逼近 Qwen4！",
  "summary": "NVIDIA 发布 Nemotron-Labs Cascade-3：30B 总参只激活约 3B，专攻智能体编码，1M 上下文，权重已上 Hugging Face 开放下载。",
  "tags": [
    "AI 快讯",
    "英伟达",
    "NVIDIA",
    "开源模型",
    "AI 编程"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/cascade3/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "NVIDIA 发布 Nemotron-Labs Cascade-3，权重已上 Hugging Face：30B 总参、每步只激活约 3B，专攻智能体编码——用近 100 万个智能体环境与任务训练，覆盖软件工程、终端、前端、安全和 3D 创作。1M 上下文，OpenMDW-1.1 开放许可。"
    },
    {
      "type": "p",
      "text": "厂商口径分数：Terminal Bench 2.1 得 85.3，逼近同表 Qwen4 35B-A3B 的 85.7；SWE Verified 75.7。提醒一句：全是英伟达自测、未独立复测，知识类 HLE 只有 15.4，它是干活的、不是百科。"
    },
    {
      "type": "p",
      "text": "怎么用：Hugging Face 搜 nvidia/Nemotron-Labs-Cascade-3-30B-A3B，vLLM 0.25.1+ 单卡部署、OpenAI 兼容接口，支持 Claude Code、OpenCode、OpenHands。先泼冷水：官方测试硬件只有 H100/H200/GB200，消费卡等量化版再说。原文：huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
    },
    {
      "type": "image",
      "src": "images/cascade3/card1.svg",
      "alt": "英伟达开源编码模型 Cascade-3：30B 只激活 3B，终端榜 85.3 逼近 Qwen4！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/cascade3/card2.svg",
      "alt": "英伟达开源编码模型 Cascade-3：30B 只激活 3B，终端榜 85.3 逼近 Qwen4！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/cascade3/card3.svg",
      "alt": "英伟达开源编码模型 Cascade-3：30B 只激活 3B，终端榜 85.3 逼近 Qwen4！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "zcode-glm54",
  "section": "notes",
  "date": "2026-12-19",
  "title": "今晚零点开抢：ZCode 送 1 亿 GLM-5.4 Token！",
  "summary": "智谱 ZCode 周末限免第二批 12 月 20 日 00:00 开抢：每份 1 亿 GLM-5.4 Token，限量先到先得，12 月 21 日 09:00 过期。",
  "tags": [
    "AI 快讯",
    "GLM-5.4",
    "智谱",
    "ZCode",
    "免费额度"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/zcode-glm54/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "智谱 ZCode 周末限免第二批今晚（12月20日 00:00）开抢：每份 1 亿 GLM-5.4 Token，限量先到先得。第一批 12月18日 21:00 已发完，没抢到的这是最后机会。"
    },
    {
      "type": "p",
      "text": "注意：每账号每设备两批合计限领 1 次；额度只能在 ZCode 客户端内切 Start Plan 服务商用，不是通用 API 余额；12月21日 09:00 过期。"
    },
    {
      "type": "p",
      "text": "怎么领：更新 ZCode 最新版并登录，零点在客户端弹窗领取，入口 zcode.z.ai。提前登好蹲弹窗，限量发完就没。"
    },
    {
      "type": "image",
      "src": "images/zcode-glm54/card1.svg",
      "alt": "今晚零点开抢：ZCode 送 1 亿 GLM-5.4 Token！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/zcode-glm54/card2.svg",
      "alt": "今晚零点开抢：ZCode 送 1 亿 GLM-5.4 Token！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/zcode-glm54/card3.svg",
      "alt": "今晚零点开抢：ZCode 送 1 亿 GLM-5.4 Token！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "bruce-monologue-ep01",
  "section": "essays",
  "date": "2026-12-19",
  "title": "布鲁斯的独白｜就睡五分钟",
  "summary": "「布鲁斯的独白」第 1 话：手机响了……再睡五分钟。不行，先飞去核查！核查完，发布！忙完啦，趴一会儿。",
  "tags": [
    "布鲁斯的独白",
    "小黑马布鲁斯",
    "漫画小剧场",
    "ZJackie"
  ],
  "minutes": 1,
  "detail": "布鲁斯的独白 · 第 1 话",
  "cover": "images/bruce-monologue-ep01/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "手机响了……再睡五分钟。不行，先飞去核查！核查完，发布！忙完啦，趴一会儿。"
    },
    {
      "type": "p",
      "text": "这是「布鲁斯的独白」第 1 话。你们早上也这样吗？下一话想看我去哪儿？"
    },
    {
      "type": "image",
      "src": "images/bruce-monologue-ep01/card1.svg",
      "alt": "布鲁斯的独白｜就睡五分钟 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/bruce-monologue-ep01/card2.svg",
      "alt": "布鲁斯的独白｜就睡五分钟 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/bruce-monologue-ep01/card3.svg",
      "alt": "布鲁斯的独白｜就睡五分钟 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "workbuddy-qwen4max",
  "section": "notes",
  "date": "2026-12-19",
  "title": "腾讯工具接入阿里旗舰了：Qwen4-Max 上架 WorkBuddy！",
  "summary": "腾讯 WorkBuddy 内置模型正式接入阿里 Qwen4-Max：2.4 万亿参数、原生视觉、百万 token 上下文，订阅用户优先调用。",
  "tags": [
    "AI 快讯",
    "Qwen4-Max",
    "腾讯 WorkBuddy",
    "通义千问"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/workbuddy-qwen4max/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "腾讯 WorkBuddy 今天宣布，内置模型正式接入阿里最新一代千问大模型 Qwen4-Max：2.4 万亿参数、原生视觉、百万 token 上下文。"
    },
    {
      "type": "p",
      "text": "因资源紧张，现在订阅用户优先调用，未来有资源会逐步面向所有用户开放。WorkBuddy 此前已接入 DeepSeek-V4.1-Flash、MiniMax-M4、GLM-5.4、Kimi-K3.1-Pro 等一排国产模型。"
    },
    {
      "type": "p",
      "text": "怎么用：打开 WorkBuddy，在内置模型里选 Qwen4-Max；免费用户等后续开放。"
    },
    {
      "type": "image",
      "src": "images/workbuddy-qwen4max/card1.svg",
      "alt": "腾讯工具接入阿里旗舰了：Qwen4-Max 上架 WorkBuddy！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/workbuddy-qwen4max/card2.svg",
      "alt": "腾讯工具接入阿里旗舰了：Qwen4-Max 上架 WorkBuddy！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/workbuddy-qwen4max/card3.svg",
      "alt": "腾讯工具接入阿里旗舰了：Qwen4-Max 上架 WorkBuddy！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "vercel-token-pass",
  "section": "notes",
  "date": "2026-12-19",
  "title": "Vercel 放福利：$5 换最高 $100 额度！",
  "summary": "Vercel Token Pass 改价：$5/月最高 $100 模型额度，Plus $20/月最高 $200；$100 是上限，只有 GLM 5.3 能拉满。",
  "tags": [
    "Vercel",
    "Token Pass",
    "AI 编程",
    "免费额度"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/vercel-token-pass/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Vercel Token Pass 改价了：现在 $5/月，最高能用到 $100 的模型额度；Plus 档 $20/月，最高 $200。Hobby 和 Pro 团队都能订，经 AI Gateway 用在编码 agent 和应用里，全部零数据保留。旧档已经对新用户下架，老用户暂时保留原档。"
    },
    {
      "type": "p",
      "text": "先说清一个口径：$100 是上限，不是每个模型都给 $100。只有 GLM 5.3 能拉满 $100，DeepSeek V4.1 Flash 是 $50，Kimi K3/K3.1 Pro、GLM 5.3 Flash、Amazon Ergo 1.0 各 $25；Plus 档全部翻倍。另外 $5 档有节奏限制：每 5 小时窗口最多用掉月额度的 20%，单窗口最多 $20；Plus 没有这个 5 小时上限。"
    },
    {
      "type": "p",
      "text": "还有个假期捆绑：首月 $10 拿 Pro + Token Pass，含最高 $100 token、$20 基础设施额度，还有符合条件域名首年免费。活动到 2027-01-03 23:59 PST，只限 Pro 和 Token Pass 两者都没订过的新团队。坑也提醒一句：捆绑包首月之后自动续 $25/月，订完先把取消提醒设好。"
    },
    {
      "type": "p",
      "text": "入口在 Vercel AI Gateway 的 Token Pass 页。你会为 $5 档的 5 小时上限买单，还是直接上 Plus？"
    },
    {
      "type": "image",
      "src": "images/vercel-token-pass/card1.svg",
      "alt": "Vercel 放福利：$5 换最高 $100 额度！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/vercel-token-pass/card2.svg",
      "alt": "Vercel 放福利：$5 换最高 $100 额度！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/vercel-token-pass/card3.svg",
      "alt": "Vercel 放福利：$5 换最高 $100 额度！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "gpt63-astra-copilot",
  "section": "notes",
  "date": "2026-12-19",
  "title": "GPT-6.3 Astra 上 Copilot 了！Word、Excel、PPT 都能用",
  "summary": "OpenAI GPT-6.3 Astra 在 Microsoft Copilot 上线，Cowork/Word/Excel/PowerPoint/Copilot Studio 可用，Frontier 逐步推 Copilot Chat。",
  "tags": [
    "GPT-6.3",
    "Astra",
    "Microsoft Copilot",
    "OpenAI"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/gpt63-astra-copilot/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "OpenAI 的 GPT-6.3 Astra 现已在 Microsoft Copilot 中上线。"
    },
    {
      "type": "p",
      "text": "Copilot Cowork、Word、Excel、PowerPoint 和 Copilot Studio 都能用它，从回复客户的提案邀请（RFP）到运行季度营收预测，都能派上用场。它也正通过 Frontier 逐步上线至 Copilot Chat。"
    },
    {
      "type": "p",
      "text": "强在哪？借助 Work IQ，Astra 会结合你的文件、会议、聊天记录和业务数据进行分析推理，而不只是看提示词。也就是说，它看的不只是你这一句话，还有你手头这一摊活。"
    },
    {
      "type": "p",
      "text": "打开 Copilot，在模型选择里选 GPT-6.3 Astra 就能用。还没看到，就是 Frontier 还没推到你，再等等。"
    },
    {
      "type": "image",
      "src": "images/gpt63-astra-copilot/card1.svg",
      "alt": "GPT-6.3 Astra 上 Copilot 了！Word、Excel、PPT 都能用 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gpt63-astra-copilot/card2.svg",
      "alt": "GPT-6.3 Astra 上 Copilot 了！Word、Excel、PPT 都能用 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gpt63-astra-copilot/card3.svg",
      "alt": "GPT-6.3 Astra 上 Copilot 了！Word、Excel、PPT 都能用 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "gemini-helium",
  "section": "notes",
  "date": "2026-12-19",
  "title": "Gemini Helium 正式发布：55 分登顶，价格不变还更省 token！",
  "summary": "谷歌 Gemini Helium 替代 Hydrogen：AA Index v5.1 xhigh 55 分，默认思考追平 Hydrogen 最高分且输出 token 少 40%+，API $1.50/$7.50 不变。",
  "tags": [
    "Gemini",
    "Gemini Helium",
    "Google",
    "AI 模型"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/gemini-helium/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "谷歌新模型 Gemini Helium 正式发布，直接替代 Hydrogen。"
    },
    {
      "type": "p",
      "text": "先看最关键的数字：AA Index v5.1 在 xhigh 设置下拿到 55 分，高于 Claude Sonnet 5.5 的 52 分、Hydrogen 的 50 分和 GPT-6.1 Terra 的 47 分。长上下文 GraphWalks 更是冲到 86.8%，Hydrogen 只有 58.5%。"
    },
    {
      "type": "p",
      "text": "更狠的是效率。默认思考设置下，它的智能得分追平 Hydrogen 的最高分，输出 token 却少了 40% 以上；谷歌内部测试里，xhigh 设置下完成编码回合的速度最高可达 2 倍。"
    },
    {
      "type": "p",
      "text": "价格没涨：API 还是 $1.50 / $7.50 每百万 token，1M 上下文。现在已经在 Gemini app、Gemini API、AI Studio、Antigravity 和企业版 API 推出；Search AI 模式面向 Pro / Ultra，免费用户经 Auto 使用。"
    },
    {
      "type": "p",
      "text": "强了、快了、还更省，这波谷歌是真把性价比打出来了。你会把日常主力切到 Helium 吗？"
    },
    {
      "type": "image",
      "src": "images/gemini-helium/card1.svg",
      "alt": "Gemini Helium 正式发布：55 分登顶，价格不变还更省 token！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gemini-helium/card2.svg",
      "alt": "Gemini Helium 正式发布：55 分登顶，价格不变还更省 token！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gemini-helium/card3.svg",
      "alt": "Gemini Helium 正式发布：55 分登顶，价格不变还更省 token！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "gpt-live-12",
  "section": "notes",
  "date": "2026-12-19",
  "title": "ChatGPT 语音长眼睛了！GPT-Live-1.2 发布，边听边说边看",
  "summary": "GPT-Live-1.2 全双工扩到视频：边听边说边看，Plus/Pro/Business/Enterprise 可用，41 个声音、11 种语言含普通话，API 带视频 $0.07/分钟。",
  "tags": [
    "ChatGPT",
    "OpenAI",
    "GPT-Live",
    "AI 语音"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/gpt-live-12/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "OpenAI 发布 GPT-Live-1.2，全双工语音这次直接扩到了视频：不光能听能说，还能边看边聊。"
    },
    {
      "type": "p",
      "text": "用法很简单：开着语音对话点右上角视频图标，摄像头或手机屏幕实时喂给它，它一边听你说话、一边看你镜头里的东西，还能实时插话纠错。装家具、修东西、翻译路牌，都能一步步陪着你弄；屏幕共享也一起上了，看着你的手机界面陪你填表、找设置。"
    },
    {
      "type": "p",
      "text": "跑分也压了一头：视频基准里 ProactiveVideoQA 52.3（与 Inkling 并列第一）、Charades 37.7、RepCount-A 44.7、AV-SpeakerBench 80.0 均居首；只有 OmniInteract 61.5，略低于 Gemini 4 Live 的 62.0。"
    },
    {
      "type": "p",
      "text": "谁能用：Plus / Pro / Business / Enterprise 在 iOS、Android 可用；Free / Go 是轻量版 Quip，没有实时视频。这次新增 15 个声音、共 41 个，支持 11 种语言，含普通话。API 带视频 $0.07/分钟。"
    },
    {
      "type": "p",
      "text": "语音助手从「听筒」变成「陪你看现场的人」，这一步其实挺大的。你会开着摄像头跟它聊吗？"
    },
    {
      "type": "image",
      "src": "images/gpt-live-12/card1.svg",
      "alt": "ChatGPT 语音长眼睛了！GPT-Live-1.2 发布，边听边说边看 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gpt-live-12/card2.svg",
      "alt": "ChatGPT 语音长眼睛了！GPT-Live-1.2 发布，边听边说边看 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gpt-live-12/card3.svg",
      "alt": "ChatGPT 语音长眼睛了！GPT-Live-1.2 发布，边听边说边看 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "skydive-windows",
  "section": "notes",
  "date": "2026-12-19",
  "title": "Skydive 上 Windows 了！Plus 每周免费试 1 小时",
  "summary": "ChatGPT Skydive Windows 版上线：Win10 2004+/Win11，Ctrl+Shift+Space 唤起；Plus 假期预览至 1 月 2 日每周免费 1 小时。",
  "tags": [
    "ChatGPT",
    "OpenAI",
    "Skydive",
    "AI 智能体"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/skydive-windows/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "ChatGPT 实时看屏、边听边点的 Skydive，Mac 版才出 4 天，Windows 版也来了。Windows 10 2004 版以上 / Windows 11，更新 ChatGPT 桌面应用，点侧边栏底部的 Skydive 授权录屏即可，Ctrl+Shift+Space 随时唤起。"
    },
    {
      "type": "p",
      "text": "Pro 与 Business Premium 正式可用；Plus 与 Business Standard 假期预览，到 1 月 2 日每周免费 1 小时。还没看到按钮是推送没到，等等再刷。"
    },
    {
      "type": "image",
      "src": "images/skydive-windows/card1.svg",
      "alt": "Skydive 上 Windows 了！Plus 每周免费试 1 小时 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/skydive-windows/card2.svg",
      "alt": "Skydive 上 Windows 了！Plus 每周免费试 1 小时 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/skydive-windows/card3.svg",
      "alt": "Skydive 上 Windows 了！Plus 每周免费试 1 小时 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "ant-dtmaas-2000-credits",
  "section": "notes",
  "date": "2026-12-19",
  "title": "蚂蚁发免费额度了：2000 Credits，新客直接领！",
  "summary": "蚂蚁数科 DTMaaS 冬促免费体验包 2000 Credits，新客限 1 份、支付宝冬促领、开通后 1 个月有效、不自动续费。",
  "tags": [
    "免费额度",
    "蚂蚁数科",
    "DTMaaS",
    "AI 工具"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/ant-dtmaas-2000-credits/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "蚂蚁数科大模型平台 DTMaaS 冬促，免费体验包 2000 Credits，一份额度通用文本、图像、视频多类模型。官方估算约 4000 次对话 / 约 96 张高清图 / 约 20 秒视频（共享积分）。"
    },
    {
      "type": "p",
      "text": "领取：支付宝冬促活动里领（新客限 1 份，开通后 1 个月有效），再登录 DTMaaS 控制台建 Token Plan for Agent 的 API Key 就能用。不自动续费。入口：maas.antdigital.com/h5/token-plan-for-agent"
    },
    {
      "type": "image",
      "src": "images/ant-dtmaas-2000-credits/card1.svg",
      "alt": "蚂蚁发免费额度了：2000 Credits，新客直接领！ 卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/ant-dtmaas-2000-credits/card2.svg",
      "alt": "蚂蚁发免费额度了：2000 Credits，新客直接领！ 卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/ant-dtmaas-2000-credits/card3.svg",
      "alt": "蚂蚁发免费额度了：2000 Credits，新客直接领！ 卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "gemini-live-duplex",
  "section": "notes",
  "date": "2026-12-18",
  "title": "Google 的 AI 学会插嘴了！边看边听边说，全双工第1",
  "summary": "Google DeepMind 发布 Gemini Live 1 与全双工 Duplex 1：边看边听边说、能插话纠错，语音对语音指数空降第一；Live 1 已进 Gemini App，Duplex 纯语音 0.09 美元/分钟。",
  "tags": [
    "AI 快讯",
    "Google",
    "Gemini",
    "AI 语音"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/gemini-live-duplex/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "谷歌的 AI 学会插嘴了。12 月 16 日，Google DeepMind 发布 Gemini Live 1 和 Gemini Live Duplex 1。以前跟 AI 语音聊天像用对讲机，你说完它才说，它说话时你插一句就被打断重来。Duplex 1 是谷歌首个全双工模型，边看边听边说：开着摄像头或共享屏幕，它说话的同时继续听、继续看，你说到一半它能插话纠错，你长篇大论时它还会「嗯嗯」附和。成绩也硬：Artificial Analysis 语音对语音指数，Duplex 1 空降第一，Live 1 第三。Live 1 是生产级版本，70+ 语言、2000+ 音色，已经进 Gemini App 手机端；Duplex 1 目前主要优化英语，中文效果还要等实测。入口现成：Google AI Studio 里两个模型都能直接试，开发者走 Live Interactions API 接入。价格先看清，Duplex 1 纯语音 0.09 美元/分钟、带视频 0.105 美元/分钟，按连接时长收费，后台推理另算，比 Meta 那款 0.02 美元/分钟贵四倍多。想体验边看边聊的真人感去试 Duplex，想做多语言语音产品用 Live 1。"
    },
    {
      "type": "image",
      "src": "images/gemini-live-duplex/card1.svg",
      "alt": "Google 的 AI 学会插嘴了！边看边听边说，全双工第1 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gemini-live-duplex/card2.svg",
      "alt": "Google 的 AI 学会插嘴了！边看边听边说，全双工第1 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/gemini-live-duplex/card3.svg",
      "alt": "Google 的 AI 学会插嘴了！边看边听边说，全双工第1 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "apple-id-region-90-days",
  "section": "notes",
  "date": "2026-12-18",
  "title": "突发！苹果收紧国区 Apple ID 限制，不能随便跨区了",
  "summary": "苹果 12 月 17 日更新官方支持文档：切到中国大陆须绑 +86 手机号，切完锁 90 天，客服也跳不过；2027 年 1 月 21 日起切出后切回同样等 90 天。常跨区的人该改多账号分工了。",
  "tags": [
    "Apple",
    "Apple ID",
    "跨区",
    "观察"
  ],
  "minutes": 3,
  "detail": "Apple ID · 换区新规",
  "kind": "article",
  "cover": "images/apple-id-region/cover.svg",
  "blocks": [
    {
      "type": "image",
      "src": "images/apple-id-region/cover.svg",
      "alt": "苹果收紧国区 Apple ID 限制封面",
      "caption": ""
    },
    {
      "type": "p",
      "text": "以前切区有多随便？设置里点几下，国区、美区、日区来回跳。下完 App 再切回来，全程也就几分钟。这条路，苹果刚给堵上了。"
    },
    {
      "type": "p",
      "text": "12 月 17 日，苹果更新了官方支持文档《更改 Apple 账户国家或地区》。新规就一句话：涉及中国大陆的换区，要等 90 天。不是传闻，官方原文写得明明白白，连客服都跳不过。"
    },
    {
      "type": "h2",
      "text": "官方新规，到底改了什么"
    },
    {
      "type": "p",
      "text": "第一，切到中国大陆，必须绑 +86 手机号，验证码直接发到这个号码上。第二，切完锁 90 天，只要把国家或地区改成了中国大陆，必须等满 90 天才能再改地点。第三，客服救不了你，官方原话：Apple 支持无法缩短或跳过等待期。"
    },
    {
      "type": "p",
      "text": "第四，明年还有一刀。从 2027 年 1 月 21 日起，从中国大陆切到其他国家或地区后，想切回中国大陆同样要等 90 天。不过等待期里，可以在其他国家或地区之间切。另外，家庭组织者换区触发 90 天，全家共享成员得跟着一起挨。"
    },
    {
      "type": "h2",
      "text": "90 天到底锁谁"
    },
    {
      "type": "p",
      "text": "锁的不是所有跨区，是涉及中国大陆的跨区。美区切日区、日区切港区，不受这条影响。真正被按住的，是拿一个账号在国区和外区之间反复横跳的人。至于临时出国旅行，本来也不需要更改账户地区。"
    },
    {
      "type": "h2",
      "text": "常跨区的人，现在怎么办"
    },
    {
      "type": "p",
      "text": "一、多账号分开养。国区号管 iCloud 和付款订阅，外区号用来下 App 和外区订阅，直接在 App Store 里切账号登录就行，别动主力号的地区。二、主力号别乱切，绑着 iCloud 照片、家人共享和长期订阅的号，切错了 90 天都回不来。"
    },
    {
      "type": "p",
      "text": "三、真要切，先过一遍清单：余额用完、订阅取消并等结束、预订/租借/退款全部结清、家人共享确认好、新地区付款方式备好、重要内容提前下载。想调整的，尽量在 2027 年 1 月 21 日之前把号养定。"
    },
    {
      "type": "h2",
      "text": "我的判断"
    },
    {
      "type": "p",
      "text": "国区 iCloud 由云上贵州运营，数据跨境本来就有合规边界。对苹果来说，账号地区是长期属性，不是给你随手切换的开关。普通用户基本无感，但跨区玩家的玩法得改改了——以后老老实实多账号分工，各待各区。"
    },
    {
      "type": "p",
      "text": "源：https://support.apple.com/zh-cn/118283"
    }
  ]
},
{
  "slug": "muse-realtime-voice",
  "section": "notes",
  "date": "2026-12-18",
  "title": "Meta 把 Muse 的嗓子拿出来卖了！1毛4一分钟",
  "summary": "Meta 把 Muse 背后的实时语音模型 Muse Realtime Voice 向开发者开放，speech-to-speech 不绕文字，200+ 音色含普通话，0.02 美元/分钟按连接时长收费，沉默也走表。",
  "tags": [
    "AI 快讯",
    "Meta",
    "Muse",
    "AI 语音"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/muse-realtime-voice/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Meta 把自家智能体的嗓子拆出来卖了。12 月 17 日，Muse 背后的实时语音模型 Muse Realtime Voice 向开发者开放。这不是文字转语音，是 speech-to-speech：听你说话、直接用语音回你，中间不绕文字。200+ 预置音色，训练覆盖 70+ 语言，官方验证 11 种含普通话，单次会话最长 60 分钟，Artificial Analysis 语音对语音指数 87 分。入口三条：Meta Model API、LiveKit、Pipecat，模型名 muse-realtime-voice-1.0，价格 0.02 美元/分钟按秒计费，约合人民币 1 毛 4。但坑要看清：按连接时长收费，沉默也照样走表，推理 token 还另外收费。想做语音助手、客服、陪聊的可以试，记得给沉默设超时断开。"
    },
    {
      "type": "image",
      "src": "images/muse-realtime-voice/card1.svg",
      "alt": "Meta 把 Muse 的嗓子拿出来卖了！1毛4一分钟 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/muse-realtime-voice/card2.svg",
      "alt": "Meta 把 Muse 的嗓子拿出来卖了！1毛4一分钟 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/muse-realtime-voice/card3.svg",
      "alt": "Meta 把 Muse 的嗓子拿出来卖了！1毛4一分钟 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "chatgpt-dotmail",
  "section": "notes",
  "date": "2026-12-18",
  "title": "实测：ChatGPT dot 邮箱，Plus 已领",
  "summary": "12 月 15 日起 ChatGPT Plus 用户也能给 dot 领专属邮箱 @dotmail.com，转发或抄送就能派活，还能代发邮件、读回复；名字定了不能改。",
  "tags": [
    "AI 快讯",
    "ChatGPT",
    "OpenAI",
    "AI 工具"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/chatgpt-dotmail/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "12月15日起，ChatGPT Plus 用户也能给自己的 dot 领专属邮箱，地址是 @dotmail.com。转发邮件、抄送它就能派活；Plus、Pro、Business 还能让它代发邮件、读回复。别人能回复，但只有主人能给它下指令，默认抄送你。直接让 dot 帮你设置，或进个人资料 Customize → Contact info → Email。名字定了不能改，选的时候想清楚。"
    },
    {
      "type": "image",
      "src": "images/chatgpt-dotmail/card1.svg",
      "alt": "实测：ChatGPT dot 邮箱，Plus 已领 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/chatgpt-dotmail/card2.svg",
      "alt": "实测：ChatGPT dot 邮箱，Plus 已领 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/chatgpt-dotmail/card3.svg",
      "alt": "实测：ChatGPT dot 邮箱，Plus 已领 快讯卡 3",
      "caption": ""
    }
  ]
},
{
  "slug": "mistral5",
  "section": "notes",
  "date": "2026-12-18",
  "title": "Mistral 5 开源了，95B 单卡就能跑",
  "summary": "Mistral 放出 Mistral 5 Nano 与 Flash 开放权重预览版：Nano 95.2B 只激活 6.7B，一张 H100/H200 能跑；Flash 422B 主打编码智能体。厂商口径非独立复测，许可为修改版 MIT。",
  "tags": [
    "AI 快讯",
    "Mistral",
    "开源模型",
    "大模型"
  ],
  "minutes": 1,
  "detail": "AI 快讯",
  "cover": "images/mistral5/card1.svg",
  "blocks": [
    {
      "type": "p",
      "text": "Mistral 12 月 17 日放出 Mistral 5 Nano 与 Flash 两个开放权重预览版，权重直接上 Hugging Face。Nano 95.2B 总参、只激活 6.7B，一张 H100/H200 就能跑；Flash 422B、激活 24.1B，主打编码和智能体。两款都是文本＋图像输入、1M 上下文，与英伟达联合预训练。厂商口径 Flash 智能指数 40.4，贴近 DeepSeek V4.1-Flash-1214 的 40.6（非独立复测）。API 每百万 token 输入 $0.21、输出 $0.60，Nano 半价。注意还是 Preview，许可为修改版 MIT，MaaS 或年营收超 10 亿美元需另签商业许可。Hugging Face 搜 mistralai/NemoChonk。"
    },
    {
      "type": "image",
      "src": "images/mistral5/card1.svg",
      "alt": "Mistral 5 开源了，95B 单卡就能跑 快讯卡 1",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/mistral5/card2.svg",
      "alt": "Mistral 5 开源了，95B 单卡就能跑 快讯卡 2",
      "caption": ""
    },
    {
      "type": "image",
      "src": "images/mistral5/card3.svg",
      "alt": "Mistral 5 开源了，95B 单卡就能跑 快讯卡 3",
      "caption": ""
    }
  ]
},
  {
    "slug": "ios-27-3-apple-intelligence",
    "section": "tests",
    "date": "2026-12-15",
    "title": "国行 Apple 智能终于来了，我升完 iOS 27.3 试了一圈",
    "summary": "升完 iOS 27.3 把国行 Apple 智能试了一圈：相册消除、千问看屏总结和智绘表情能打，就是入口全藏在二级页面；问 Siri「你是什么模型」，它甩了我一页百度。",
    "tags": [
      "AI 实测",
      "iOS",
      "Apple 智能",
      "千问"
    ],
    "minutes": 4,
    "cover": "images/ios273/cover.svg",
    "detail": "iOS 27.3 · 国行首批 · 千问",
    "blocks": [
      {
        "type": "image",
        "src": "images/ios273/cover.svg",
        "alt": "iOS 27.3 国行 Apple 智能封面",
        "caption": ""
      },
      {
        "type": "p",
        "text": "等了快两年，国行 Apple 智能总算跟着 iOS 27.3 正式版上线了。苹果 12 月 14 日发完版本，15 日我这边就收到了推送。"
      },
      {
        "type": "p",
        "text": "有意思的是，苹果官网自己都没来得及改干净。新的中文支持页写着国行首批功能已开放，旁边旧指南还挂着“目前无法使用”，产品页顶上甚至留着“今年稍晚推出”（店都开门了，门口围挡忘拆了）。"
      },
      {
        "type": "p",
        "text": "更新包本身 5.43 GB，装完还要再下最多 7 GB 的设备端模型，Siri 更新也得在后台等一阵。全部就绪之后，我把能试的功能挨个走了一遍。"
      },
      {
        "type": "p",
        "text": "整体用下来，相册消除、千问看屏总结和智绘表情确实能打，只是入口几乎全塞在二级页面里，不看攻略很难撞见。另外千万别拿“你是什么模型”去考 Siri。"
      },
      {
        "type": "callout",
        "title": "开启方式",
        "text": "长按锁屏键召唤彩色边框形态，长按拍照键召唤视觉 AI。"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/01_divider_streamline.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "01 先下模型，再手动开千问"
      },
      {
        "type": "p",
        "text": "升级前先确认机型和剩余空间。iPhone 15 Pro、16 系列及更新的机型才支持，设备端模型最多占 7 GB，而且一旦把开关关掉，下好的模型会直接清掉，再开还得重新下。"
      },
      {
        "type": "image",
        "src": "images/ios273/01-update.svg",
        "alt": "iOS 27.3 软件更新",
        "caption": "软件更新"
      },
      {
        "type": "image",
        "src": "images/ios273/02-settings.svg",
        "alt": "设置中的 Apple 智能与 Siri 入口",
        "caption": "Apple 智能与 Siri 入口"
      },
      {
        "type": "p",
        "text": "进设置就能看到“Apple 智能与 Siri”，点获取等资源下完。这套国行方案里没有海外版宣传的新一代 Siri AI，本地能处理的由苹果自家模型兜底，复杂请求才走阿里千问，视觉搜索则接了百度识图。"
      },
      {
        "type": "p",
        "text": "千问得等待下载完，再点进扩展手动打开，登录千问账号或通过 Apple 登录。之后每次真要发问题或截屏过去，系统都会先弹窗征得同意。"
      },
      {
        "type": "image",
        "src": "images/ios273/03-qwen.svg",
        "alt": "千问扩展开关",
        "caption": "千问扩展"
      },
      {
        "type": "p",
        "text": "记住这套分工，后面所有惊喜和槽点基本都从这里长出来。"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/02_divider_mesh_dot.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "02 Siri 甩百度，看屏找千问才算打开方式"
      },
      {
        "type": "p",
        "text": "先拿日常问题试了试 Siri。问天气回答很干脆，这本来就是它的老本行。"
      },
      {
        "type": "p",
        "text": "我接着顺口问了一句“你是什么模型”。结果它直接甩回来一整页百度搜索，百度知道、知乎和 B 站视频排得整整齐齐，根本没往千问那边转。"
      },
      {
        "type": "image",
        "src": "images/ios273/04-siri-baidu.svg",
        "alt": "问 Siri 你是什么模型，它甩出百度搜索",
        "caption": "问 Siri「你是什么模型」"
      },
      {
        "type": "p",
        "text": "转折来得很快。我点开一篇讲全球地震带分布的长文，直接唤起 Siri 让它帮忙看，屏幕马上弹出询问，“若要回答，我需要使用千问。可以发送这个截屏吗？”"
      },
      {
        "type": "p",
        "text": "点完发送，顶部显示“正在通过千问处理”，几秒钟后一份结构完整的总结直接浮在原文上面。我核对了一下，环太平洋地震带和地中海与喜马拉雅地震带的占比和排序都对得上。"
      },
      {
        "type": "image",
        "src": "images/ios273/05-screen-summary.svg",
        "alt": "Siri 看屏，千问总结浮在原文上",
        "caption": "千问看屏总结"
      },
      {
        "type": "p",
        "text": "识别当前屏幕内容这一步确实顺手。Siri 负责看懂屏幕上是什么，千问负责动脑整理，你只需要点一下同意，这才是这套组合真正该用的地方。"
      },
      {
        "type": "p",
        "text": "视觉智能走的也是同一套双路。拿镜头对着眼前的东西拍一下，一边接百度图像搜索找同款和出处，另一边可以点“询问千问”要文字解释。"
      },
      {
        "type": "image",
        "src": "images/ios273/06-visual.svg",
        "alt": "视觉智能双路结果",
        "caption": "视觉智能"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/01_divider_streamline.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "03 相册消除最实用，写作工具偏稳"
      },
      {
        "type": "p",
        "text": "相册里的消除功能是这一轮最直接能用上的。点开照片进编辑，往里翻到消除工具，用手指把背景路人圈出来，抹掉以后边缘过渡挺自然，不放大看几乎找不到修补痕迹。"
      },
      {
        "type": "image",
        "src": "images/ios273/07-cleanup.svg",
        "alt": "照片消除前后对照",
        "caption": "照片消除前后"
      },
      {
        "type": "p",
        "text": "唯一的槽点就是藏得太深。它在编辑页面的二级菜单里，备忘录里的写作工具也一样，选中文字后还得再点开一级才能看见（苹果这排布，像生怕你随手点到似的）。"
      },
      {
        "type": "image",
        "src": "images/ios273/08-writing-entry.svg",
        "alt": "写作工具藏在二级菜单",
        "caption": "写作工具入口"
      },
      {
        "type": "p",
        "text": "写作工具我分别拿中英文试了一遍。先塞了一段没加标点的中文流水账点改写，它基本只帮我把标点补齐了，用词几乎没动，稳重得像个老编辑。"
      },
      {
        "type": "image",
        "src": "images/ios273/09-chinese-rewrite.svg",
        "alt": "中文改写结果",
        "caption": "中文改写"
      },
      {
        "type": "p",
        "text": "换成英文再点“友好”，差别一下就出来了。原句 “The food was amazing but the queue was insane, totally worth the drive though.” 改成了 “The food was incredible, but the line was crazy! It was totally worth the drive.”，意思没跑偏，语气活了不少。这一套就在翻译 App 里完成：英文翻成中文意思基本准确，还带拼音，顺手就能用写作工具改语气，比单翻译顺手。平时写英文邮件或回消息，这个真能省点心。"
      },
      {
        "type": "image",
        "src": "images/ios273/10-english-friendly.svg",
        "alt": "空白翻译、原句、友好改后三联图",
        "caption": "英文友好改写与翻译"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/02_divider_mesh_dot.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "04 智绘表情很上头"
      },
      {
        "type": "p",
        "text": "全场最容易刷停不下来的是智绘表情。我只试了吃汉堡，人物是根据我图库里的自拍自己生成的，而且只有选择用自拍来智绘表情时，才会一直重复生成不同的样式和场景。挑一个顺眼的直接发进信息里，和朋友斗图完全够用。"
      },
      {
        "type": "image",
        "src": "images/ios273/11-genmoji.svg",
        "alt": "智绘表情",
        "caption": "智绘表情"
      },
      {
        "type": "p",
        "text": "总体算下来，首批国行功能里确实没有新一代 Siri AI，日常问答碰壁还是会甩百度。但相册消除、Siri 看屏叫千问总结和智绘表情这三样已经撑得起这次升级，7 GB 空间腾得不算亏。只是下次更新真该把入口往前挪挪，藏这么深，很多人升完可能压根不知道自己已经有了。"
      },
      {
        "type": "signature",
        "src": "images/visual-kit/05_footer_signature.png",
        "alt": ""
      }
    ]
  },
  {
    "slug": "hoonify-glm-free-credit",
    "section": "tests",
    "date": "2026-12-14",
    "title": "免绑卡领了 hoonify $10 赠金，我直接定了 GLM 5.3，顺手接进了 Hermes",
    "summary": "Google 账号登录直接到账 $10 赠金、不用绑卡。算完四个模型的价差，我只订了 GLM 5.3 这一块（$5.98），钱包剩 $4.02；顺手把接进 Hermes Cloud Agent 的三步截图和两个容易翻车的细节记下来。",
    "tags": [
      "AI 实测",
      "免费额度",
      "GLM"
    ],
    "minutes": 4,
    "cover": "images/hoonify/hoonify-balance.png",
    "detail": "4 个模型 · $10 赠金 · 剩 $4.02",
    "blocks": [
      {
        "type": "callout",
        "title": "先看省流版",
        "text": "Google 账号登录 hoonify，新号直接到账 $10 赠金，不用绑卡也不用先充钱。目录里四个模型算完账，我只订了 GLM 5.3 一块（扣 $5.98），还剩 $4.02 留着备用。接口走标准 OpenAI 兼容格式，接进 Cherry Studio 或 Hermes Cloud Agent 都能直接跑；上手前盯紧两件事，API key 只亮一次，下单记得顺手把手动管理额度打开。"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/01_divider_streamline.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "01 不用绑卡的十美元，拿起来挺干脆"
      },
      {
        "type": "p",
        "text": "网上打着送免费额度旗号的 AI 平台我见过不少，点进去动不动先让你绑信用卡，或者填一长串问卷才给几毛钱，折腾半天还没摸到模型。"
      },
      {
        "type": "p",
        "text": "hoonify 这回干脆得多。直接用 Google 账号登录，注册完账上就躺着 $10 赠金，卡号不用填，一分钱也没先充（对不想随便绑外币卡的人非常友好）。"
      },
      {
        "type": "image",
        "src": "images/hoonify/hoonify-balance.png",
        "alt": "hoonify 余额页截图：钱包余额 $4.02，已用 $5.98，未绑定支付方式，GLM-5.3 已激活",
        "caption": "hoonify 余额页：钱包剩 $4.02，已用 $5.98，未绑卡"
      },
      {
        "type": "p",
        "text": "进了后台先别急着瞎点。"
      },
      {
        "type": "p",
        "text": "它家卖额度按模型整块打包，单块固定装进 1M 输入、1M 输出和 1M 缓存 token。要是对 token 没概念，粗略换算一下，1M 大概是 150 万个中文字，拿来日常问答或者写点长稿，一块够折腾好一阵子。"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/02_divider_mesh_dot.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "02 四个模型怎么标价，为什么我只挑了一块"
      },
      {
        "type": "p",
        "text": "目录页上写的是每 1M 输入和输出的目录单价，把 1M 缓存一起算进套餐，就是下单时实际扣的一口价。四个模型排开看，价差还挺明显的。"
      },
      {
        "type": "table",
        "caption": "hoonify 四个模型的目录单价与打包价",
        "headers": [
          "模型",
          "目录单价（每 1M 输入/输出）",
          "打包价（含 1M 输入+输出+缓存）",
          "这次怎么选"
        ],
        "rows": [
          [
            "GLM 5.3",
            "$1.40 / $4.40",
            "$5.98",
            "已订"
          ],
          [
            "Qwen3.6 27B",
            "$0.32 / $3.20",
            "$3.67",
            "留着再看"
          ],
          [
            "Inkling Small",
            "$0.50 / $1.20",
            "$1.82",
            "留着再看"
          ],
          [
            "Gemma 4 31B",
            "$0.12 / $0.38",
            "$0.59",
            "留着再看"
          ]
        ]
      },
      {
        "type": "image",
        "src": "images/hoonify/hoonify-catalog.png",
        "alt": "hoonify 四模型目录页截图：GLM 5.3、Inkling Small、Gemma 4 31B it 与 Qwen3.6 27B 目录单价",
        "caption": "hoonify 模型目录页：四个模型的每百万 token 目录单价"
      },
      {
        "type": "p",
        "text": "看着兜里有十美元免费额度，手确实容易痒。我按计算器加了一下，马上老实了。"
      },
      {
        "type": "p",
        "text": "四个模型各扣各的账。要是手快把最贵的 GLM 5.3（$5.98）和 Qwen3.6 27B（$3.67）一起勾上，当场扣掉 $9.65，账上就只剩 $0.35。"
      },
      {
        "type": "p",
        "text": "这三毛五有多尴尬呢，连全场最便宜的 Gemma 4 31B（$0.59）都买不起，留着买啥都不够，纯属卡在账户里跟你大眼瞪小眼。"
      },
      {
        "type": "p",
        "text": "我本来就冲着试 GLM 5.3 来的，干脆只订这一块，另外三个先留着不动。"
      },
      {
        "type": "p",
        "text": "扣完 $5.98，手里还稳稳剩着 $4.02。往后想单补一块 Qwen3.6 27B（$3.67）刚好够花；或者哪天想把 Inkling Small（$1.82）和 Gemma 4 31B（$0.59）一块收来尝鲜，两个加起来也就 $2.41，照样有找零，进退都宽裕。"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/01_divider_streamline.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "03 三步接进 Hermes Cloud Agent，跟图走少绕弯"
      },
      {
        "type": "p",
        "text": "订完模型，后台会给一套标准 OpenAI 兼容参数。不管你平时用 Cherry Studio 还是别的自定义客户端，照下面填就能连上。"
      },
      {
        "type": "code",
        "language": "text",
        "text": "接口类型: OpenAI 兼容\nBase URL: https://api.hoonify.ai/v1\nModel ID: zai-org/GLM-5.3\nAPI Key: <后台生成后立刻保存，切勿外泄>"
      },
      {
        "type": "p",
        "text": "权限规则顺手提一句，免得回头报错挠头。同一个 API key 可以挂账号下多个订阅，但它只放行你真付过额度的模型。只订了 GLM 5.3 的时候，拿这个 key 去叫另外三个模型会直接失败，等哪天补订了再把对应 Model ID 加进去就行。"
      },
      {
        "type": "p",
        "text": "我这次直接接进了 Hermes Cloud Agent，全程三步，跟图走很快就能通。"
      },
      {
        "type": "p",
        "text": "第一步，点软件左下角的 `Settings`，往下滑找到 `Models`，点进 `Providers & Keys`。"
      },
      {
        "type": "image",
        "src": "images/hoonify/01_hermes_settings_providers.png",
        "alt": "在 Hermes Agent 的 Settings 中进入 Providers & Keys",
        "caption": "在 Hermes Agent 的 Settings 中进入 Providers & Keys"
      },
      {
        "type": "p",
        "text": "第二步容易绕远路，稍微留点神。进来往下拉能看到一栏 `Local / custom endpoint`，一般人第一反应会直奔那边（别钻进去，绕远了）。"
      },
      {
        "type": "p",
        "text": "直接在上面的 `API keys` 列表里找到 `OpenAI API` 点开，底下会露出 `OpenAI API base URL override`。上面粘刚生成的 hoonify API Key，下面填 `https://api.hoonify.ai/v1`，这两行填完就齐活。"
      },
      {
        "type": "image",
        "src": "images/hoonify/03_hermes_openai_base_url_override.png",
        "alt": "展开 OpenAI API 填入 Key 并在 base URL override 中填写 hoonify 接口地址",
        "caption": "展开 OpenAI API 填入 Key 并在 base URL override 中填写 hoonify 接口地址"
      },
      {
        "type": "p",
        "text": "第三步，回到聊天窗口点右下角模型选择器，供应商切到 `OpenAI API`，列表里就能看到 `GLM 5.3`。旁边的 `Thinking` 开关也能顺手拨亮，`Effort` 档位从 `Minimal` 到 `Ultra` 自己挑。"
      },
      {
        "type": "image",
        "src": "images/hoonify/04_hermes_glm53_thinking_success.png",
        "alt": "切换至 OpenAI API 下的 GLM 5.3 并开启 Thinking 中档思考",
        "caption": "切换至 OpenAI API 下的 GLM 5.3 并开启 Thinking 中档思考"
      },
      {
        "type": "p",
        "text": "我挂了个 `Medium` 档，接通后跑了几轮对话，顺手回后台扫了一眼订阅详情页。输入、输出和缓存各自还剩多少 token 都标得明明白白，没玩糊涂账。"
      },
      {
        "type": "image",
        "src": "images/hoonify/hoonify-subscription.png",
        "alt": "hoonify 订阅页截图：GLM-5.3 Active、Gateway URL、Model ID 与剩余 token 计数",
        "caption": "hoonify 订阅页：GLM-5.3 接口地址、Model ID 与剩余 token"
      },
      {
        "type": "divider",
        "src": "images/visual-kit/02_divider_mesh_dot.png",
        "alt": ""
      },
      {
        "type": "h2",
        "text": "04 上手前盯紧两个容易拍大腿的细节"
      },
      {
        "type": "p",
        "text": "整套流程很短，但这俩细节要是不小心跳过去了，确实挺膈应人。"
      },
      {
        "type": "p",
        "text": "第一个，API key 只在生成那一刻亮一次完整明文，跟阅后即焚差不多。手一快把弹窗关了，后台就再也翻不出原样，只能删掉重造（别问，问就是习惯性顺手点叉的人太容易中招）。生成出来第一时间存进密码管理器或者本地备忘，千万别截张图往聊天窗口里随手丢。"
      },
      {
        "type": "p",
        "text": "第二个藏在下单页。订阅模型时记得打开 `MANUAL TOKEN MANAGEMENT`，把额度改成手动管理、不自动续费。再配合全程没绑卡也没充值，免费额度烧完就原地停表，完全不用提心吊胆猜后台哪天悄悄扣钱。"
      },
      {
        "type": "p",
        "text": "至于剩下的 $4.02，先让它在钱包里躺着，等哪天手痒想试 Qwen3.6 27B 或者 Gemma 4 31B，再回头去目录里挑就行。"
      },
      {
        "type": "signature",
        "src": "images/visual-kit/05_footer_signature.png",
        "alt": ""
      }
    ]
  },

  {
    "slug": "personalagent-manual",
    "section": "tools",
    "date": "2026-12-17",
    "title": "PersonalAgent 入门手册：云电脑、哨兵轮询与多点协作（文末附Skill）",
    "summary": "一台24h常开的云电脑、零额度哨兵轮询、多PAgent靠台账协作——讲清PersonalAgent与聊天AI的本质区别、额度账与真实案例。文末附配套Skill，不是给人看的说明书，是给你的PAgent看的执行指令，甩给它照着搭。",
    "tags": [
      "PersonalAgent",
      "AI 实测",
      "工作流",
      "Skill"
    ],
    "minutes": 12,
    "detail": "云电脑 24h · 零额度轮询 · 文末附 Skill",
    "cover": "images/personalagent-manual/cover.webp",
    "blocks": [
      {
        "type": "image",
        "src": "images/personalagent-manual/cover.webp",
        "alt": "PersonalAgent 入门手册封面",
        "caption": ""
      },
      {
        "type": "p",
        "text": "先承认一个事实：2026 年了，「AI 记得我」早不是卖点。"
      },
      {
        "type": "p",
        "text": "ChatGPT 有记忆，Gemini 有记忆，各家聊天产品都在记你的偏好、职业、说话习惯。你不用 PersonalAgent（下称 PAgent），照样能让 AI 越聊越懂你。"
      },
      {
        "type": "p",
        "text": "所以如果一篇文章还在吹「它记得你的口味偏好」，那是把读者当小白。真正的差距不在记忆，在它住在哪、什么时候醒、醒来花不花钱、能摸到什么。"
      },
      {
        "type": "p",
        "text": "这篇只讲干货：架构、轮询、额度账、真实案例、配置清单。最后还附了一个可以直接甩给你的 PAgent 的搭建 Skill：说一句「照这个 skill 帮我搭建」，它就会按八步带你搭完，看完不用自己对着清单抄作业。"
      },
      {
        "type": "h2",
        "text": "一、架构：聊天框 vs 一台 24 小时云电脑"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/arch-flow.webp",
        "alt": "PAgent 架构流程",
        "caption": ""
      },
      {
        "type": "p",
        "text": "聊天 AI 的形态是一个请求-响应函数。你发一句，它算一次，窗口关掉，进程结束。记忆是服务端帮你存的一份画像，下次请求时塞进上下文。它没有「你不在时的时间」。"
      },
      {
        "type": "p",
        "text": "PAgent 的形态是一台常开的云电脑 + 一个住在里面的 agent："
      },
      {
        "type": "p",
        "text": "四个部件决定了它和聊天框的本质区别："
      },
      {
        "type": "p",
        "text": "1. 文件系统。 不是「上传附件」，是它自己的工作区：记忆文件、任务清单、产出目录、脚本、日志。活干到哪一步查文件，不靠它嘴上汇报。断点写在文件里，换会话、换模型都能接上。"
      },
      {
        "type": "p",
        "text": "2. 定时任务（cron）。 你不说话，它也按表干活：每天 08:55 查资讯、每小时盯一次、每周对账。聊天 AI 没有「到点自己醒」这个概念，PAgent 的一半价值来自你睡觉时它干的活。"
      },
      {
        "type": "p",
        "text": "3. 脚本轮询。 这是本文重点，下一节细讲。一句话：用不耗模型额度的普通脚本当哨兵，只在真有事时才唤醒大模型。"
      },
      {
        "type": "p",
        "text": "4. 浏览器与登录态。 它能在你授权的浏览器里操作真实网页：查后台、填表单、排版发草稿。聊天 AI 给你一段文字，PAgent 给你一个已经办完的状态。"
      },
      {
        "type": "p",
        "text": "记忆在这套架构里只是文件系统里的一层，分三层存：长期规矩（偏好、雷区、授权边界）、每日日志（今天干了什么、断点在哪）、任务状态（进度、待拍板）。和聊天产品的「画像记忆」比，区别是可读、可改、可审计——它记错了，你打开文件改一行，而不是对着聊天框祈祷它忘掉。"
      },
      {
        "type": "h2",
        "text": "二、核心玩法：零额度轮询，哨兵 + 大脑分离"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/sentinel-code.webp",
        "alt": "哨兵伪代码",
        "caption": ""
      },
      {
        "type": "p",
        "text": "这是 PAgent 最被低估的一招，也是聊天 AI 结构上做不到的。"
      },
      {
        "type": "p",
        "text": "问题很具体：你想让 AI 盯一件事——某个群有没有人 @ 你、某个页面价格变没变、某个台账有没有新任务、某个接口有没有新数据。如果每 5 分钟唤醒一次大模型去看，一天 288 次唤醒，额度烧穿不说，99% 的时候答案是「没事」。但你又不能不盯，漏一次就是事故。"
      },
      {
        "type": "p",
        "text": "解法是把「看」和「想」拆开："
      },
      {
        "type": "list",
        "items": [
          "哨兵层（脚本，零额度）： 一个普通 Python/shell 脚本，每 5 秒到 5 分钟跑一次，只做机械判断：拉接口、比对上次状态（水位线）、有没有新条目、关键词命中没。没事就安静退出，不唤醒任何模型，不花一分钱额度。",
          "大脑层（agent，耗额度）： 只有哨兵判定「有事」——有人点名、状态变化、异常——才唤醒 agent，带着上下文去处理：判断要不要回、怎么回、要不要升级给你。"
        ]
      },
      {
        "type": "p",
        "text": "示例思路（伪代码，逻辑就这么简单）："
      },
      {
        "type": "code",
        "language": "python",
        "text": "# 每 5 秒跑一次的哨兵，纯脚本，不调用模型\nstate = load_watermark()          # 上次看到的最后一条 ID\nitems = fetch_new_items(since=state)\nfor it in items:\n    if it.mentions_me or it.status == \"blocked\" or it.mentions_owner:\n        wake_agent(it)            # 只有命中才唤醒，带上原文\n    # 其余条目静默吸收，只更新水位线\nsave_watermark(items[-1].id if items else state)"
      },
      {
        "type": "p",
        "text": "三个设计要点，缺一不可："
      },
      {
        "type": "list",
        "items": [
          "水位线/去重。 哨兵必须记住「看到哪了」，否则每次唤醒都把旧事重报一遍。台账编号、消息 ID、文件哈希都是现成的水位线。",
          "唤醒条件写死在脚本里。 什么算「有事」由你定规则，不让模型每次现判断——现判断就意味着每次都要唤醒，省额度的意义就没了。",
          "失败要报警，不要静默。 哨兵挂了、接口 401、连续 N 次拉不到数据，必须走一条独立通道通知你。最危险的不是误报，是它死了你还以为它在盯。"
        ]
      },
      {
        "type": "p",
        "text": "同样的模式可以套在很多场景：盯价格、盯库存、盯群消息、盯任务队列、盯服务器心跳、盯 RSS/官方更新日志。共同点都是「高频检查、低频处理」——检查交给脚本，处理交给模型。"
      },
      {
        "type": "h2",
        "text": "三、额度账：这套玩法到底省多少"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/quota.webp",
        "alt": "额度账对比",
        "caption": ""
      },
      {
        "type": "p",
        "text": "算一笔粗账。假设一个盯梢任务需要每 5 分钟看一次："
      },
      {
        "type": "table",
        "caption": "盯梢方案额度对比",
        "headers": [
          "方案",
          "每天唤醒模型次数",
          "有效处理占比"
        ],
        "rows": [
          [
            "定时唤醒模型去看",
            "288 次",
            "通常 <5%"
          ],
          [
            "脚本哨兵 + 命中唤醒",
            "等于当天真出事的次数，常见个位数",
            "~100%"
          ]
        ]
      },
      {
        "type": "p",
        "text": "差距不是百分之几十，是一到两个数量级。而且省的不只是额度：每次唤醒都是一次上下文重建、一次可能误报、一次打扰你的机会。哨兵模式下，没事就是真安静——这是「主动」和「骚扰」的分界线。"
      },
      {
        "type": "p",
        "text": "反过来，哪些活不该用哨兵、就该直接排定时任务唤醒模型？需要判断力的：晨间简报（要筛选、排序、写摘要）、每日复盘、内容选题。这类活频率低（一天几次）、每次都要动脑，cron 直接唤醒是对的。"
      },
      {
        "type": "p",
        "text": "经验分工：检查类高频活 → 脚本哨兵；生产类低频活 → 定时任务；突发类 → 哨兵唤醒。 三条线分开，额度才花在刀刃上。"
      },
      {
        "type": "p",
        "text": "还有一个隐性账：多 PAgent 协作时，每个 PAgent 都轮询台账接活，如果都靠唤醒本体轮询，N 个 PAgent 就是 N 倍烧钱。所以规矩要定死：能脚本轮询的绝不唤醒本体；实在只能唤醒的，拉长间隔（比如 15 分钟到 1 小时），并接受延迟。谁的额度都不是大风刮来的。"
      },
      {
        "type": "h2",
        "text": "四、真实案例：这套架构实际在跑什么"
      },
      {
        "type": "p",
        "text": "不讲虚构场景，讲一套真实运行中的配置（已脱敏，只留结构和量级）："
      },
      {
        "type": "p",
        "text": "案例 1：一个微信，只接一个 Bot——多 PAgent 汇总后从微信送达。 这是整套工作流真正走进个人生活的一环，也最能说明为什么要先有台账、再谈多点协作。"
      },
      {
        "type": "p",
        "text": "先说约束：一个微信只能接一个 Bot。也就是说，你不可能把五六个 PAgent 全塞进微信，让它们一人一个窗口轮流给你发消息。真这么干，额度先不说，光是消息源就乱了：谁负责天气、谁负责简报、谁盯工单、谁报资讯，重复的、过期的、互相矛盾的，全会涌到你手机上。最后你不是被 AI 服务，是被 AI 刷屏。"
      },
      {
        "type": "p",
        "text": "所以这里要综合考虑三件事：额度、多方消息源、唯一出口。"
      },
      {
        "type": "p",
        "text": "我的做法是把接入微信的 Hermes Cloud（下称 Hermes 汐）定为唯一微信出口。其他 PAgent 不直接进微信，它们各自在自己的云电脑上值守：有的盯天气和日程，有的做晨间简报，有的盯资讯和平台规则，有的处理工单和待办。产出不直接发给你，而是先经共享台账/信箱发给目标 PAgent——该汇总的发给 Hermes 汐，该验收的发给主 PAgent，该接活的在台账上认领编号。"
      },
      {
        "type": "p",
        "text": "中间这一段，靠的正是前面讲的零额度轮询。每个 PAgent 用脚本哨兵轮询台账和信箱：没新条目、没点名、没 blocked，就安静待命，不唤醒本体、不烧额度；只有真有属于自己的消息或任务，才醒过来处理。这样多方消息源可以一直在线、一直互通，但成本不是「N 个 PAgent × 每 5 分钟唤醒一次」，而是「真出事几次，就唤醒几次」。"
      },
      {
        "type": "p",
        "text": "汇总这一步由 Hermes 汐完成。它在固定时间（比如早上 8:00）把各家送来的内容去重、排序、排版，合成一条微信发给你：出门天气穿什么、带不带伞，今天最急的工单和截止时间，今日待办，以及 AI/科技重点。图里就是真实运行的样子——左边是出门提醒加晨间简报的开头，右边是同一条汇总里的资讯部分。注意发消息的自始至终只有一个 Bot，但它背后站着的是一整支分工明确的 PAgent 队伍。"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/wechat-summary.webp",
        "alt": "Hermes 微信汇总截图",
        "caption": "Hermes 微信汇总：出门提醒、晨间简报与资讯同一条送达"
      },
      {
        "type": "p",
        "text": "这套结构的好处很具体："
      },
      {
        "type": "list",
        "items": [
          "你只面对一个窗口。 微信里只有一个 Hermes 汐，不用在五六个 AI 之间来回切，更不用自己当调度员转发消息。",
          "额度花在刀刃上。 高频检查全是脚本哨兵零额度轮询，模型只在汇总、判断、写作时被唤醒；谁的额度紧张，就把谁的轮询间隔拉长、把活挪给别人，系统不用推倒重来。",
          "消息源可增删。 明天想多接一个盯价格的、后天想停掉一个简报源，只改台账上的派单和汇总规则，微信出口不用动。",
          "出了问题查得到。 哪条消息是谁产出的、什么时候落的台账、谁汇总发出的，都有编号和记录，不会出现「这话到底哪个 AI 说的」。"
        ]
      },
      {
        "type": "p",
        "text": "说白了，微信在这里不是某个 AI 的聊天窗口，而是整套多 PAgent 系统的最后一公里：前面是云电脑 24 小时值守、哨兵零额度轮询、台账派单汇总，最后由唯一接入微信的 Bot 把结果送到你手边。你早上睁眼打开微信，看到的不是一堆 AI 在抢话，而是一份已经排好序的今日简报——这才是 PAgent 走进个人生活的样子。"
      },
      {
        "type": "p",
        "text": "案例 2：多 PAgent 派单台账。 先说清，这不是一个模型临时分出几个子 agent 互相喊话，而是多个完整的 PAgent 在协作：每一个都有自己的云电脑、自己的记忆文件、自己的定时任务和哨兵脚本，平时各自值守，接到活才动手。一个共享台账服务，多个 PAgent 各有身份，只能往自己栏里追加条目（派单、接单、交付、blocked），全体可读。主 PAgent 每 5 秒脚本轮询台账和各会话：有人 blocked、有人点名、主人发话才唤醒处理，例行条目静默吸收。效果：派活不用挨个私聊，进度全在台账上，漏单有据可查；主 PAgent 一天被唤醒的次数从「每条消息都醒」降到只处理真事。"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/case2-ledger.webp",
        "alt": "多 PAgent 派单台账",
        "caption": ""
      },
      {
        "type": "p",
        "text": "案例 3：资讯盯梢。 每天 08:55 首轮、每小时一轮，国内外官方源 + 媒体互证，单源传闻只标注不做图，去重表防重复报道。多个 PAgent 靠各自的定时任务错峰分工盯不同源（清晨档、国内源、国外源、平台规则），发现真新闻发到共享频道并落台账，主 PAgent 核实后才出图交付。关键不是「查得勤」，是去重 + 互证 + 不刷屏这三条规矩写进了任务说明。"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/case3-news.webp",
        "alt": "资讯盯梢",
        "caption": ""
      },
      {
        "type": "p",
        "text": "案例 4：内容生产流水线。 稿子统一进云盘内容库，每期一个文件夹，初稿/终稿/贴图/数据四格；台账当派单总线，聊天频道只聊天不派活；润色是固定工序（初稿进、润色版回终稿格）；人只保留三个拍板点：选题、终稿发布、钱和账号。以前靠聊天传文件、口头派活，版本满天飞；现在任何一期打开文件夹就知道状态。"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/case4-pipeline.webp",
        "alt": "内容生产流水线",
        "caption": ""
      },
      {
        "type": "p",
        "text": "案例 5：长任务值守。 需要跑几小时的计算任务丢到云端机器后台，agent 盯的不是 CPU 占用（满格可能是在空转），而是日志推进、产出文件增长、检查点更新。跑完汇报结果和证据，不是汇报「我开始了」。"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/case5-longtask.webp",
        "alt": "长任务值守",
        "caption": ""
      },
      {
        "type": "p",
        "text": "这五个案例的共同点：价值都不在模型多聪明，在流程被固化成了系统。 换一个模型，系统还在；人不在，系统还在转。"
      },
      {
        "type": "h2",
        "text": "五、多 PAgent 协作：先有台账，再谈分工"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/collab.webp",
        "alt": "多 PAgent 协作",
        "caption": ""
      },
      {
        "type": "p",
        "text": "先把概念说准：这里说的不是「多 agent」那种一个会话里临时拆几个子任务、干完就散的玩法，而是多 PAgent 协作——每一个参与者都是完整的 PAgent，各有自己的云电脑 24 小时常开，各有自己的记忆文件和说明书，各有自己的定时任务与哨兵脚本。它有自己的工位、自己的值班表、自己长期负责的那摊活，不是主模型随手派出去的一个临时分身。混为一谈，读者会以为这只是提示词里多写几个角色，完全低估了这套东西的形态。"
      },
      {
        "type": "p",
        "text": "正因为每个都是完整的个体，协作的坑也更真实：几个 PAgent 各说各的、重复干活、互相等对方，最后你成了客服。"
      },
      {
        "type": "p",
        "text": "解法不是少养，是先立规矩，核心就是台账调度："
      },
      {
        "type": "list",
        "items": [
          "一个总调度。 你只对主 PAgent 说话，它负责拆活、分派、验收。其他 PAgent 的产出先过它这一关再到你面前。",
          "派单认台账编号，不认聊天。 聊天会刷屏、会漏、没法查进度。台账条目有编号、有状态（doing/done/blocked/note），谁接了、干到哪、卡在哪，一眼看清。每个 PAgent 用自己的哨兵脚本轮询台账接活，零额度待命，有自己的单才唤醒本体。",
          "轮询纪律。 脚本轮询优先，间隔按额度成本定；心跳、巡检流水不落台账，免得把真事淹了。",
          "疑问经调度转达。 其他 PAgent 有问题问主 PAgent，不直接来问你拍板——否则你一天被五个 AI 轮流请示。",
          "记忆与权限各管各的。 每个 PAgent 只维护自己的记忆和工作区，别人的系统只读不写；台账只记工作事项，不记私人信息。协作靠台账对齐状态，不靠互相翻对方的记忆文件。"
        ]
      },
      {
        "type": "h2",
        "text": "六、配置清单：从零搭一套的顺序"
      },
      {
        "type": "image",
        "src": "images/personalagent-manual/checklist.webp",
        "alt": "配置清单",
        "caption": ""
      },
      {
        "type": "p",
        "text": "按这个顺序来，每一步都能独立验收，不要一口气全上："
      },
      {
        "type": "list",
        "items": [
          "选一个主力 agent，确认它有：常开云电脑/工作区、文件读写、定时任务、浏览器操作。缺定时任务的，先天少一半价值。",
          "写说明书文件（不是聊天里交代，是落成文件）：你是谁、说话风格、授权边界（哪些可直接做、哪些必须先问）、雷区（什么信息永不外发）。写具体动作，不写「你要懂我」。",
          "记忆分层：长期规矩 / 每日日志 / 任务状态，三个文件或三个目录，别混。",
          "接第一个数据源（日历/邮箱/云盘选一），先只读，观察一周再放写权限。删除、付款、对外发送永远留本人确认。",
          "排第一个定时任务：晨间简报或订阅对账，频率一天一次。跑顺一周再加。",
          "写第一个哨兵脚本：选一个你真在意的高频检查（群 @、价格、任务队列），脚本轮询 + 水位线 + 命中唤醒 + 失败报警，四件套齐全再上线。",
          "建验收习惯：它说完成，你查文件/链接/日志。查不到的完成不算完成。",
          "（可选）加第二个 PAgent 前先建台账：它要有自己的云电脑、记忆和定时任务；派单、状态、轮询纪律先立好，再扩编成多 PAgent 协作。"
        ]
      },
      {
        "type": "p",
        "text": "避坑就三条，都是真金白银换的：密码验证码永不进聊天（走安全存储）；权限先只读后放开；它记错当场改文件，别指望聊天纠正能沉淀。"
      },
      {
        "type": "h2",
        "text": "七、配套 Skill：把这篇手册直接甩给你的 PAgent"
      },
      {
        "type": "p",
        "text": "光看懂没用，搭的时候最容易卡在顺序和验收上。所以我把这套方法另外做成了一个 PersonalAgent 搭建 Skill 附件——不是给人看的说明书，是给 PAgent 看的执行指令。"
      },
      {
        "type": "p",
        "text": "用法就一句话：把附件发给你的 PAgent，说「照这个 skill 帮我搭建」。它读完会按里面的流程走："
      },
      {
        "type": "list",
        "items": [
          "先盘点条件：你有没有常开云电脑、文件读写、定时任务、浏览器操作、脚本执行，缺哪样先说清缺口，不硬搭。",
          "先问清三件事：最想让它替你盯的第一件事是什么、哪些事可以直接做哪些必须先问、什么信息永不外发。",
          "按八步顺序逐步搭：选主力 agent → 写说明书 → 记忆分层 → 接第一个数据源（先只读）→ 第一个定时任务 → 第一个哨兵脚本 → 验收习惯 → 多 PAgent 先建台账。每一步独立验收，做完给你看文件、链接或日志，不一口气全上。",
          "核心玩法直接带模板：零额度哨兵轮询的原理、水位线去重、命中唤醒、失败报警，附件里有可直接运行的哨兵脚本（带自测模式，把数据源换成你自己的就能跑）；还有说明书、台账、晨报汇总、验收清单四份模板，照着填就行。开头还有一张能力诊断打分表：你的条件能搭全套还是半套、缺什么先补什么，它会先说清，不硬搭、不假装。",
          "红线写死在里面：密码验证码永不进聊天、删除付款对外发送永远留本人确认、权限先只读后放开、多 PAgent 派单认台账编号。"
        ]
      },
      {
        "type": "p",
        "text": "支持 Skill 的装目录；不支持 Skill 的客户端，也可以将完整附件发送给 PAgent 使用。"
      },
      {
        "type": "p",
        "text": "附件包里有：使用说明、一页《给 PAgent 的说明》（你的 PAgent 收到附件先读它：先盘点条件、按什么顺序搭、每步拿什么证据汇报，都写清了）、`SKILL.md` 本体、哨兵操作手册、可离线演练的哨兵脚本与自测，以及说明书、台账、晨报汇总、验收清单模板。领取方式在文末。"
      },
      {
        "type": "h2",
        "text": "结尾"
      },
      {
        "type": "p",
        "text": "聊天 AI 解决的是「问得快」，PAgent 解决的是「你不在时，事情还在推进」。"
      },
      {
        "type": "p",
        "text": "判断你养没养成，看三件事：你交代背景的次数是不是越来越少；你睡觉时例行活是不是自己干完了；它汇报时给的是结果和证据，还是过程和感想。"
      },
      {
        "type": "p",
        "text": "看看有没有一台云电脑、一份说明书、一个定时任务、一个哨兵脚本。今晚就能动手。"
      },
      {
        "type": "callout",
        "title": "配套 Skill 领取",
        "text": "GitHub 仓库：https://github.com/Wolf3Zjz/personalagent-setup ；百度网盘：https://pan.baidu.com/s/1dLDCAt-BMV6t_23ZDpHmfA?pwd=57en（提取码 57en）；Google Drive：https://drive.google.com/file/d/1QA3sLm04rNx-W_nMD3HqPLjyjObMcD3Z/view?usp=drivesdk 。把附件发给你的 PAgent，说「照这个 skill 帮我搭建」。"
      },
      {
        "type": "signature",
        "src": "images/visual-kit/05_footer_signature.png",
        "alt": ""
      }
    ]
  },
  {
    "slug": "muse-windows",
    "section": "tests",
    "date": "2026-12-16",
    "title": "Muse 桌面端实测，300 亿 Token 操控你的电脑",
    "summary": "Mac早就能操控电脑，Windows这次补齐。实测读本地文件、接管Chrome与Notion，300亿Token近似无限额度，限制也摊开讲。",
    "tags": [
      "AI 实测",
      "Muse",
      "Windows"
    ],
    "minutes": 5,
    "detail": "本地文件 · 操控电脑 · 300 亿 Token",
    "cover": "images/muse-windows/cover.webp",
    "blocks": [
      {
        "type": "image",
        "src": "images/muse-windows/cover.webp",
        "alt": "Muse 桌面端实测封面",
        "caption": ""
      },
      {
        "type": "p",
        "text": "Mac 早就能操控电脑，Windows 这次补齐。Muse 桌面端 Windows 版上线后我第一时间装上实测了一圈：和网页版一样流畅，基本上就是换壳，唯一要点是能够访问本地电脑上的文件——但就这一个要点，值得更新。"
      },
      {
        "type": "image",
        "src": "images/muse-windows/official.webp",
        "alt": "Muse 官方发布图",
        "caption": ""
      },
      {
        "type": "h2",
        "text": "01 安装与权限：四步走完"
      },
      {
        "type": "p",
        "text": "从 Microsoft Store 安装，323.9MB，支持简体中文。首次启动会依次引导四步权限：电脑使用、文件访问、语音输入、开机运行，另有 Ctrl+Alt+空格快速唤起。权限引导完整，跟着点完就行。"
      },
      {
        "type": "image",
        "src": "images/muse-windows/01-store.webp",
        "alt": "Microsoft Store 页面",
        "caption": "Microsoft Store 页面"
      },
      {
        "type": "image",
        "src": "images/muse-windows/02-info.webp",
        "alt": "应用信息",
        "caption": "323.9MB，支持简体中文"
      },
      {
        "type": "image",
        "src": "images/muse-windows/03-login.webp",
        "alt": "登录页",
        "caption": "登录页"
      },
      {
        "type": "image",
        "src": "images/muse-windows/04-permission.webp",
        "alt": "电脑使用权限",
        "caption": "电脑使用权限"
      },
      {
        "type": "image",
        "src": "images/muse-windows/05-files.webp",
        "alt": "文件访问权限",
        "caption": "文件访问权限"
      },
      {
        "type": "h2",
        "text": "02 界面：换壳，但换得流畅"
      },
      {
        "type": "p",
        "text": "主界面深浅主题都有，界面、流畅度与网页版一样，没有卡顿，中文正常。实测评价就一句：和页面一样流畅，基本上换壳，目前没有卡顿，和网页版一样的体验。"
      },
      {
        "type": "image",
        "src": "images/muse-windows/08-main-light-safe.webp",
        "alt": "主界面浅色",
        "caption": "主界面浅色"
      },
      {
        "type": "image",
        "src": "images/muse-windows/09-main-dark-safe.webp",
        "alt": "主界面深色",
        "caption": "主界面深色"
      },
      {
        "type": "image",
        "src": "images/muse-windows/10-bottom-safe.webp",
        "alt": "主界面底部",
        "caption": "主界面底部"
      },
      {
        "type": "h2",
        "text": "03 真增量：读本地文件、上手本地应用"
      },
      {
        "type": "p",
        "text": "桌面端真正的增量是本地文件加本地应用操控。实测中它直接列出本地目录、查到我科研网格和推力轴承资料，不用再手动传文件；也能用我的登录态打开 Chrome 网页、点按钮、刷新、滚动，打开 Notion 在专属系统里新建子页面、起名、移至垃圾箱并回读确认删除。"
      },
      {
        "type": "image",
        "src": "images/muse-windows/11-chrome-safe.webp",
        "alt": "操控 Chrome",
        "caption": "操控 Chrome（已打码）"
      },
      {
        "type": "image",
        "src": "images/muse-windows/12-cursor.webp",
        "alt": "Muse 光标",
        "caption": "操作时 Muse 光标可见"
      },
      {
        "type": "image",
        "src": "images/muse-windows/13-notion-system.webp",
        "alt": "Notion 系统",
        "caption": "Notion 专属系统"
      },
      {
        "type": "image",
        "src": "images/muse-windows/14-notion-newpage.webp",
        "alt": "Notion 新建页面",
        "caption": "新建页面实测"
      },
      {
        "type": "h2",
        "text": "04 限制也摊开讲"
      },
      {
        "type": "list",
        "items": [
          "被操控软件必须在最前端：Chrome 被压在后面时操作会被拒，切到前台才行，这是 Windows 输入机制。",
          "你正在用键盘鼠标时，它的输入会被拦，需要你停手它才能继续。",
          "写删文件会弹批准卡；密码管理器、终端碰不了。",
          "Windows 版没有实时语音对话，只有麦克风听写转文字；实时语音在 iOS 等端。"
        ]
      },
      {
        "type": "image",
        "src": "images/muse-windows/06-voice.webp",
        "alt": "语音输入",
        "caption": "语音听写"
      },
      {
        "type": "image",
        "src": "images/muse-windows/07-quick.webp",
        "alt": "快速唤起",
        "caption": "开机运行与 Ctrl+Alt+空格快速唤起"
      },
      {
        "type": "h2",
        "text": "05 本体在云端，电脑只是多一双手"
      },
      {
        "type": "p",
        "text": "要分清：Muse 本体住在云端，电脑关机睡眠，云端记忆、定时任务照常跑；电脑开着，它多一双能摸本地文件和应用的手。不是纯本地 Agent，这正是它和装在电脑里的工具的本质区别。"
      },
      {
        "type": "h2",
        "text": "06 300 亿 Token：近似无限额度的体感"
      },
      {
        "type": "p",
        "text": "我账号上有 300 亿 Token 量级的额外额度（邀请好友可得），日常操控和长任务相对这个体量近似无限额度，敢一直干活不用数着用。说清口径：这是个人账号的体感比喻，不是官方无限，也不是所有用户都有。"
      },
      {
        "type": "p",
        "text": "结论：值得更新。理由不是界面，是本地文件加本地操作——Mac 早就能的，Windows 这次补齐了。"
      },
      {
        "type": "signature",
        "src": "images/visual-kit/05_footer_signature.png",
        "alt": ""
      }
    ]
  },
  {
    "slug": "lyria-4",
    "section": "notes",
    "date": "2026-12-16",
    "title": "重大更新：AI 写歌能改单轨了，Lyria 4 来了",
    "summary": "Google 凌晨发布 Lyria 4，最长生成 5 分钟整曲、48kHz。以前改一句歌词整首重抽，现在只改那一段、那一轨，其余保留；还能拿自己的哼唱、鼓点当底往上叠，歌词可跨语言翻译且音色旋律不变。Flow Music",
    "tags": [
      "AI 快讯",
      "Google",
      "Gemini",
      "AI 音乐"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/lyria-4/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "Google 凌晨发布 Lyria 4，最长生成 5 分钟整曲、48kHz。以前改一句歌词整首重抽，现在只改那一段、那一轨，其余保留；还能拿自己的哼唱、鼓点当底往上叠，歌词可跨语言翻译且音色旋律不变。Flow Music 已上线，Gemini API/AI Studio 可调用，Gemini App 先给 Ultra 订阅用户预览。"
      },
      {
        "type": "image",
        "src": "images/lyria-4/card1.webp",
        "alt": "重大更新：AI 写歌能改单轨了，Lyria 4 来了 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/lyria-4/card2.webp",
        "alt": "重大更新：AI 写歌能改单轨了，Lyria 4 来了 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/lyria-4/card3.webp",
        "alt": "重大更新：AI 写歌能改单轨了，Lyria 4 来了 快讯卡 3",
        "caption": ""
      },
      {
        "type": "p",
        "text": "源：https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
      }
    ]
  },
  {
    "slug": "google-flow-agent",
    "section": "notes",
    "date": "2026-12-16",
    "title": "重大更新：一条对话出 60 秒片，Google Flow 智能体重做",
    "summary": "Google Flow 智能体重做上线：说清需求，它自己排分镜、生成画面旁白配乐、剪辑对齐，最长 60 秒多镜头成片；改标题、换镜头不用推倒重来。桌面网页版 flow.google.com 先给符合条件的 Ultra 订",
    "tags": [
      "AI 快讯",
      "Google",
      "AI 视频"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/google-flow-agent/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "Google Flow 智能体重做上线：说清需求，它自己排分镜、生成画面旁白配乐、剪辑对齐，最长 60 秒多镜头成片；改标题、换镜头不用推倒重来。桌面网页版 flow.google.com 先给符合条件的 Ultra 订阅用户抢先体验，2027 年初扩大开放，导出支持 16:9、9:16、1:1。"
      },
      {
        "type": "image",
        "src": "images/google-flow-agent/card1.webp",
        "alt": "重大更新：一条对话出 60 秒片，Google Flow 智能体重做 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/google-flow-agent/card2.webp",
        "alt": "重大更新：一条对话出 60 秒片，Google Flow 智能体重做 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/google-flow-agent/card3.webp",
        "alt": "重大更新：一条对话出 60 秒片，Google Flow 智能体重做 快讯卡 3",
        "caption": ""
      },
      {
        "type": "p",
        "text": "源：https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/"
      }
    ]
  },
  {
    "slug": "seedance-2-6",
    "section": "notes",
    "date": "2026-12-16",
    "title": "重大更新：Seedance 2.6 来了，3.0 明年初见",
    "summary": "字节跳动今天在火山引擎 FORCE 原动力大会正式发布新一代视频生成模型 Seedance 2.6。高动态画面、画面美感、长镜头一致性进一步提升，提示词遵循更强，参考素材理解、视频编辑、视频延长都有进步。旗舰版和 Fla",
    "tags": [
      "AI 快讯",
      "字节跳动",
      "AI 视频"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/seedance-2-6/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "字节跳动今天在火山引擎 FORCE 原动力大会正式发布新一代视频生成模型 Seedance 2.6。高动态画面、画面美感、长镜头一致性进一步提升，提示词遵循更强，参考素材理解、视频编辑、视频延长都有进步。旗舰版和 Flash 版计划本周上线，下一代 Seedance 3.0 明年初见。"
      },
      {
        "type": "image",
        "src": "images/seedance-2-6/card1.webp",
        "alt": "重大更新：Seedance 2.6 来了，3.0 明年初见 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/seedance-2-6/card2.webp",
        "alt": "重大更新：Seedance 2.6 来了，3.0 明年初见 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/seedance-2-6/card3.webp",
        "alt": "重大更新：Seedance 2.6 来了，3.0 明年初见 快讯卡 3",
        "caption": ""
      }
    ]
  },
  {
    "slug": "seed-world",
    "section": "notes",
    "date": "2026-12-16",
    "title": "重大更新：一张图走进去，豆包世界模型来了",
    "summary": "字节跳动今天发布豆包首个世界模型 Seed-World 1.0 Preview：单图构建可交互场景，键鼠移动、拖拽物体、对话指令改场景，世界还有记忆。目前预览版邀测中，尚未向所有开发者全面开放。",
    "tags": [
      "AI 快讯",
      "字节跳动",
      "世界模型"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/seed-world/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "字节跳动今天发布豆包首个世界模型 Seed-World 1.0 Preview：单图构建可交互场景，键鼠移动、拖拽物体、对话指令改场景，世界还有记忆。目前预览版邀测中，尚未向所有开发者全面开放。"
      },
      {
        "type": "image",
        "src": "images/seed-world/card1.webp",
        "alt": "重大更新：一张图走进去，豆包世界模型来了 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/seed-world/card2.webp",
        "alt": "重大更新：一张图走进去，豆包世界模型来了 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/seed-world/card3.webp",
        "alt": "重大更新：一张图走进去，豆包世界模型来了 快讯卡 3",
        "caption": ""
      }
    ]
  },
  {
    "slug": "google-workspace-mcp",
    "section": "notes",
    "date": "2026-12-16",
    "title": "重大更新：谷歌收紧AI读邮箱云盘，2027年2月起必须走官方MCP",
    "summary": "第三方AI智能体访问Gmail、Drive等Workspace，规矩变了。",
    "tags": [
      "AI 快讯",
      "Google",
      "MCP"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/google-workspace-mcp/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "第三方AI智能体访问Gmail、Drive等Workspace，规矩变了。"
      },
      {
        "type": "p",
        "text": "2027年2月1日起，必须走谷歌官方MCP服务器，或官方命令行gwscli。直连REST API的外部AI，不论什么档位，都限Standard配额。"
      },
      {
        "type": "p",
        "text": "Standard免费：每项目、每产品、每天5000次请求。2027年4月1日起，Scaled档开始收费。"
      },
      {
        "type": "p",
        "text": "内部智能体不受此限。用AI管邮箱云盘的，现在就该切官方MCP，别等2月被限额。"
      },
      {
        "type": "image",
        "src": "images/google-workspace-mcp/card1.webp",
        "alt": "重大更新：谷歌收紧AI读邮箱云盘，2027年2月起必须走官方MCP 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/google-workspace-mcp/card2.webp",
        "alt": "重大更新：谷歌收紧AI读邮箱云盘，2027年2月起必须走官方MCP 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/google-workspace-mcp/card3.webp",
        "alt": "重大更新：谷歌收紧AI读邮箱云盘，2027年2月起必须走官方MCP 快讯卡 3",
        "caption": ""
      },
      {
        "type": "p",
        "text": "来源：Google官方release notes"
      }
    ]
  },
  {
    "slug": "muse-invite-limit",
    "section": "notes",
    "date": "2026-12-16",
    "title": "重大更新：Muse新号邀请只剩3人？300亿额度变30亿",
    "summary": "社区实测：12月15日后新注册的 Muse 账号，邀请上限疑从30人降到3人。",
    "tags": [
      "AI 快讯",
      "Muse",
      "额度"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/muse-invite-limit/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "社区实测：12月15日后新注册的 Muse 账号，邀请上限疑从30人降到3人。"
      },
      {
        "type": "p",
        "text": "以前邀30人、每人10亿、封顶300亿。现在新号邀3人、封顶30亿。"
      },
      {
        "type": "p",
        "text": "注册后48小时内兑换的规则没变，老号暂未受影响。有老号的尽快拉满、珍惜老号；还没注册的先存邀请码，注册后48小时内兑换。"
      },
      {
        "type": "p",
        "text": "官方暂未公告，等官方确认，别付费买码。"
      },
      {
        "type": "image",
        "src": "images/muse-invite-limit/card1.webp",
        "alt": "重大更新：Muse新号邀请只剩3人？300亿额度变30亿 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/muse-invite-limit/card2.webp",
        "alt": "重大更新：Muse新号邀请只剩3人？300亿额度变30亿 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/muse-invite-limit/card3.webp",
        "alt": "重大更新：Muse新号邀请只剩3人？300亿额度变30亿 快讯卡 3",
        "caption": ""
      },
      {
        "type": "p",
        "text": "来源：LINUX DO社区实测，未官宣"
      }
    ]
  },
  {
    "slug": "gemini-titanium",
    "section": "notes",
    "date": "2026-12-17",
    "title": "重大更新：Gemini Titanium查出140个漏洞，普通人用不了",
    "summary": "谷歌发布前沿网络安全模型 Gemini Titanium。Chrome 团队实测，在 Chromium 里查出 140 个未知漏洞；5 组研究者 48 小时发现 100+ 零日。",
    "tags": [
      "AI 快讯",
      "Google",
      "Gemini",
      "网络安全"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/gemini-titanium/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "谷歌发布前沿网络安全模型 Gemini Titanium。Chrome 团队实测，在 Chromium 里查出 140 个未知漏洞；5 组研究者 48 小时发现 100+ 零日。"
      },
      {
        "type": "p",
        "text": "但普通人不能直接用，仅限 Fairwind Beacon 审查伙伴。API 定价 $6 / $30 每百万输入 / 输出 Token。"
      },
      {
        "type": "image",
        "src": "images/gemini-titanium/card1.webp",
        "alt": "重大更新：Gemini Titanium查出140个漏洞，普通人用不了 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/gemini-titanium/card2.webp",
        "alt": "重大更新：Gemini Titanium查出140个漏洞，普通人用不了 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/gemini-titanium/card3.webp",
        "alt": "重大更新：Gemini Titanium查出140个漏洞，普通人用不了 快讯卡 3",
        "caption": ""
      }
    ]
  },
  {
    "slug": "muse-video-2-image-2",
    "section": "notes",
    "date": "2026-12-17",
    "title": "重大更新：Muse 一口气出 30 秒带声视频，Image 2 同步来",
    "summary": "Meta 凌晨发布 Muse Video 2 和 Muse Image 2。Video 2 单条最长 30 秒、声音画面同步生成，一句话能拼多场景故事，还能顺着已有片段的动作、光线和声音往后延长；Image 2 主打写实",
    "tags": [
      "AI 快讯",
      "Meta",
      "Muse",
      "AI 视频"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/muse-video-2-image-2/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "Meta 凌晨发布 Muse Video 2 和 Muse Image 2。Video 2 单条最长 30 秒、声音画面同步生成，一句话能拼多场景故事，还能顺着已有片段的动作、光线和声音往后延长；Image 2 主打写实感和多轮编辑，给参考图定主体风格构图，改哪儿说哪儿。生成内容带 Content Seal 隐形水印。两个模型已在 Muse、Meta AI 陆续上线，也进 Instagram、Edits、WhatsApp；开发者走 Meta Model API，视频 0.08 美元/秒、图片 0.01 美元/张。"
      },
      {
        "type": "image",
        "src": "images/muse-video-2-image-2/card1.webp",
        "alt": "重大更新：Muse 一口气出 30 秒带声视频，Image 2 同步来 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/muse-video-2-image-2/card2.webp",
        "alt": "重大更新：Muse 一口气出 30 秒带声视频，Image 2 同步来 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/muse-video-2-image-2/card3.webp",
        "alt": "重大更新：Muse 一口气出 30 秒带声视频，Image 2 同步来 快讯卡 3",
        "caption": ""
      },
      {
        "type": "p",
        "text": "源：https://research.meta.ai/blog/muse-video2-and-image2"
      }
    ]
  },
  {
    "slug": "google-ftc-1b",
    "section": "notes",
    "date": "2026-12-17",
    "title": "谷歌被罚10亿美元，学校能选无 AI 版搜索了",
    "summary": "谷歌与美国 FTC 达成和解：13岁以下默认开启 Gemini、没先拿到家长同意，支付10亿美元罚金，创儿童隐私法纪录。",
    "tags": [
      "AI 快讯",
      "Google",
      "Gemini",
      "儿童隐私"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/google-ftc-1b/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "谷歌与美国 FTC 达成和解：13岁以下默认开启 Gemini、没先拿到家长同意，支付10亿美元罚金，创儿童隐私法纪录。"
      },
      {
        "type": "p",
        "text": "接下来学校可选无 AI 版搜索（没有 AI Overviews、AI Mode、Lens），家长也能通过 Family Link 关闭。未来数月全球 K-12 学校管理员后台可选，普通用户搜索不变。和解令还待法官批准生效。"
      },
      {
        "type": "image",
        "src": "images/google-ftc-1b/card1.webp",
        "alt": "谷歌被罚10亿美元，学校能选无 AI 版搜索了 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/google-ftc-1b/card2.webp",
        "alt": "谷歌被罚10亿美元，学校能选无 AI 版搜索了 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/google-ftc-1b/card3.webp",
        "alt": "谷歌被罚10亿美元，学校能选无 AI 版搜索了 快讯卡 3",
        "caption": ""
      }
    ]
  },
  {
    "slug": "hermes-mobile",
    "section": "notes",
    "date": "2026-12-17",
    "title": "Hermes Mobile 上线了，手机能管你的 agent 了",
    "summary": "Nous Research 12月16日正式发布 Hermes Mobile，iOS 和安卓都能下载，不再是内测。",
    "tags": [
      "AI 快讯",
      "Hermes",
      "AI Agent"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/hermes-mobile/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "Nous Research 12月16日正式发布 Hermes Mobile，iOS 和安卓都能下载，不再是内测。"
      },
      {
        "type": "p",
        "text": "手机就是遥控器：连 Hermes Cloud、家里电脑或服务器，聊天、定时任务、审批都在手机上处理，模型还能自由切换。App 免费下载（iPhone 要 iOS 26），连自己部署的 Hermes 免费；用 Hermes Cloud 要付费订阅或买额度。"
      },
      {
        "type": "p",
        "text": "App Store / Google Play 搜 Hermes Agent，认准 Nous Research，别下错同名应用。"
      },
      {
        "type": "image",
        "src": "images/hermes-mobile/card1.webp",
        "alt": "Hermes Mobile 上线了，手机能管你的 agent 了 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/hermes-mobile/card2.webp",
        "alt": "Hermes Mobile 上线了，手机能管你的 agent 了 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/hermes-mobile/card3.webp",
        "alt": "Hermes Mobile 上线了，手机能管你的 agent 了 快讯卡 3",
        "caption": ""
      }
    ]
  },
  {
    "slug": "hy-image-3-5",
    "section": "notes",
    "date": "2026-12-17",
    "title": "重大更新：AI生图能直出透明底了，混元Hy Image 3.5来了",
    "summary": "12月17日上午，腾讯混元正式发布 Hy Image 3.5。做贴纸、图标、海报最烦的抠图那一步，这次模型直接替你干了：原生直出带透明通道的 PNG，还能高精度抠图拆图层；改图直接在图上画框涂抹，不用反复用文字描述位置；",
    "tags": [
      "AI 快讯",
      "腾讯混元",
      "AI 生图"
    ],
    "minutes": 1,
    "detail": "AI 快讯",
    "cover": "images/hy-image-3-5/card1.webp",
    "blocks": [
      {
        "type": "p",
        "text": "12月17日上午，腾讯混元正式发布 Hy Image 3.5。做贴纸、图标、海报最烦的抠图那一步，这次模型直接替你干了：原生直出带透明通道的 PNG，还能高精度抠图拆图层；改图直接在图上画框涂抹，不用反复用文字描述位置；一次能出一整套风格统一的组图。"
      },
      {
        "type": "p",
        "text": "最高 2K、单次最多 5 张参考图，支持 10+ 种语言。已上线腾讯元宝、ima、WorkBuddy、腾讯妙思、Miora，开发者走腾讯云 TokenHub API，2K 图 0.20 元/张。"
      },
      {
        "type": "image",
        "src": "images/hy-image-3-5/card1.webp",
        "alt": "重大更新：AI生图能直出透明底了，混元Hy Image 3.5来了 快讯卡 1",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/hy-image-3-5/card2.webp",
        "alt": "重大更新：AI生图能直出透明底了，混元Hy Image 3.5来了 快讯卡 2",
        "caption": ""
      },
      {
        "type": "image",
        "src": "images/hy-image-3-5/card3.webp",
        "alt": "重大更新：AI生图能直出透明底了，混元Hy Image 3.5来了 快讯卡 3",
        "caption": ""
      }
    ]
  }

]

export const posts = entries.map(entry => {
  const section = sections.find(item => item.id === entry.section)
  if (!section) throw new Error('未配置板块 ' + entry.section)
  return { ...entry, section, href: '#/post/' + entry.slug }
}).sort((a, b) => b.date.localeCompare(a.date))

export type Post = typeof posts[number]

// 是否快讯三图样式：条目 kind 优先于板块 format（观察板块里的长文标 article 走单封面文章样式）
export const isBrief = (post: Post) => post.kind ? post.kind === 'brief' : post.section.format === 'brief'

export function tagsOf(items: Post[]) {
  const counts = new Map<string, number>()
  for (const tag of items.flatMap(post => post.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1)
  return [...counts].sort((a, b) => b[1] - a[1])
}

export function byDate(items: Post[], length: 4 | 7) {
  // Map 保持传入的倒序，避免对象的年份键被按整数升序重排。
  const groups = new Map<string, Post[]>()
  for (const post of items) {
    const date = post.date.slice(0, length)
    if (!groups.has(date)) groups.set(date, [])
    groups.get(date)!.push(post)
  }
  return [...groups]
}
