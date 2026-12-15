import { sections, type Section } from './sections'

export type Block =
  | { type: 'h2' | 'h3' | 'p' | 'quote', text: string }
  | { type: 'callout', text: string, title?: string }
  | { type: 'code', language: string, text: string }
  | { type: 'table', caption: string, headers: string[], rows: string[][] }
  | { type: 'list', items: string[] }
  | { type: 'image', src: string, alt: string, caption?: string }
  | { type: 'divider' | 'signature', src: string, alt: string }

type Entry = {
  slug: string
  section: Section['id']
  date: string
  title: string
  summary: string
  tags: string[]
  minutes: number
  detail?: string
  sample?: boolean
  blocks: Block[]
}

// 站点真实文章列表（按日期倒序展示）。
const entries: Entry[] = [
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
]

export const posts = entries.map(entry => {
  const section = sections.find(item => item.id === entry.section)
  if (!section) throw new Error('未配置板块 ' + entry.section)
  return { ...entry, section, href: '#/post/' + entry.slug }
}).sort((a, b) => b.date.localeCompare(a.date))

export type Post = typeof posts[number]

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
