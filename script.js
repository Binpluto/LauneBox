// 情绪类别及其对应的纸条内容 - 盲盒效果：每个号码有多个不同内容
const emotionNotes = {
    encouragement: {
        1: ["你比想象中更坚强，继续前行！", "内心的力量比你想象的更强大", "勇气就在你心中，只需要唤醒它"],
        2: ["每一个挑战都是成长的机会，你能行！", "困难是成长路上的垫脚石", "挑战让你发现未知的自己"],
        3: ["相信自己，你有无限潜能。", "潜能如深海，等待你去探索", "你的可能性远超想象"],
        4: ["跌倒了没关系，重要的是能再次站起来。", "每次跌倒都是为了更好地站起", "站起来的次数比跌倒多一次就够了"],
        5: ["今天的努力是明天的收获，加油！", "种下努力的种子，收获成功的果实", "每一份付出都在为未来积蓄力量"],
        6: ["困难只是暂时的，坚持就会看到希望。", "黑夜过后必是黎明", "坚持是通往希望的唯一道路"],
        7: ["你已经克服了很多困难，这次也不例外。", "过往的胜利证明你的实力", "你是困难的征服者"],
        8: ["勇敢面对挑战，你会发现自己比想象中更强大。", "挑战是发现自我的镜子", "勇气让平凡的你变得不凡"],
        9: ["每一步都在靠近梦想，不要放弃。", "梦想的路上没有捷径，但每步都有意义", "坚持走下去，梦想就在前方"],
        10: ["失败是成功之母，继续尝试！", "失败教会你成功的方法", "每次失败都是成功的预演"],
        11: ["你的坚持终将开花结果。", "坚持的花朵最美丽", "时间会证明你坚持的价值"],
        12: ["相信过程，享受旅程，成功就在前方。", "过程比结果更珍贵", "享受奋斗的每一刻"],
        13: ["每一次尝试都是成长，不要害怕失败。", "尝试是成长的催化剂", "失败只是成功路上的风景"],
        14: ["你的努力没有白费，坚持下去！", "努力的种子总会发芽", "坚持让努力变得有意义"],
        15: ["生活不会一直顺利，但你有能力度过难关。", "你比困难更强大", "难关是生活给你的考验"],
        16: ["不要被困难吓倒，你有能力解决它们。", "困难在你面前只是纸老虎", "你的能力足以应对一切"],
        17: ["今天的付出，明天会有回报。", "付出是投资，回报是收获", "今日的汗水是明日的甘露"],
        18: ["你的潜力远超想象，继续挖掘！", "潜力如宝藏，等待发掘", "你还有无数可能等待实现"],
        19: ["成功不是偶然，而是坚持的结果。", "成功是坚持的必然产物", "坚持让偶然变成必然"],
        20: ["相信自己的选择，勇往直前！", "你的选择就是最好的选择", "相信自己，勇敢前行"],
        21: ["每一个成功的人都曾经历失败，坚持就是胜利。", "失败是成功者的必修课", "坚持让你从失败走向成功"],
        22: ["你的梦想值得为之奋斗，不要轻言放弃。", "梦想值得你付出一切", "为梦想奋斗的人最美丽"],
        23: ["困难只会让你更强大，继续前进！", "困难是你成长的养料", "越过困难，你就越强大"]
    },
    sad: {
        1: ["允许自己难过，但不要沉浸其中太久。", "眼泪是心灵的清洁剂，流过就好", "悲伤是暂时的访客，不要让它久留"],
        2: ["眼泪和微笑一样，都是生活的一部分。", "哭泣也是一种勇敢的表达", "泪水洗涤心灵，让它重新闪亮"],
        3: ["伤心是暂时的，阳光总会重新照耀。", "乌云遮不住太阳的光芒", "黑夜过后，黎明必将到来"],
        4: ["每个人都有脆弱的时候，这很正常。", "脆弱不是软弱，而是真实", "接受脆弱，拥抱真实的自己"],
        5: ["悲伤也是一种力量，它让我们更加珍惜快乐。", "痛苦让我们更懂得珍惜", "经历过黑暗，才更珍惜光明"],
        6: ["今天的泪水将滋养明天的希望。", "泪水是希望的种子", "哭过之后，心会更加坚强"],
        7: ["感受悲伤，然后让它随风而去。", "悲伤如风，感受它，然后放手", "让悲伤流过，不要让它停留"],
        8: ["黑夜再长，黎明终会到来。", "最黑暗的时刻过后就是黎明", "坚持到天亮，阳光会照进心房"],
        9: ["悲伤是生命中必要的休息，之后会更有力量。", "休息是为了更好地前行", "悲伤让心灵得到休息和修复"],
        10: ["允许自己感受情绪，这是治愈的第一步。", "感受是治愈的开始", "不要逃避情绪，拥抱它们"],
        11: ["没关系，有时候我们需要一点时间来疗伤。", "时间是最好的疗伤药", "给自己一些时间，慢慢愈合"],
        12: ["痛苦会过去，但你获得的力量会留下。", "痛苦是成长的代价", "每一次痛苦都让你更强大"],
        13: ["每一次心碎都是重新开始的机会。", "心碎是重生的前奏", "破碎之后，重新拼接更美的自己"],
        14: ["悲伤让我们更懂得珍惜生活中的美好。", "对比让美好更珍贵", "经历悲伤，才知快乐可贵"],
        15: ["你不是一个人在战斗，有人理解你的感受。", "世界上总有人懂你", "你的感受被理解，你不孤单"],
        16: ["时间会治愈一切，给自己一点耐心。", "时间是最温柔的治愈师", "耐心等待，伤口会慢慢愈合"],
        17: ["悲伤是暂时的访客，不要让它长住。", "悲伤只是路过，不是永居", "送走悲伤，迎接新的开始"],
        18: ["感受悲伤，但别忘了生活中还有美好。", "悲伤之外，还有无数美好", "在悲伤中寻找生活的亮光"],
        19: ["每一次低谷都是为了更好的攀登。", "低谷是攀登的起点", "跌到谷底，只能向上攀登"],
        20: ["允许自己脆弱，这不是软弱的表现。", "脆弱是人性的一部分", "真实的脆弱比虚假的坚强更美"],
        21: ["悲伤过后，你会变得更加坚强。", "每一次悲伤都是成长", "痛苦过后，内心更加强大"],
        22: ["今天的泪水将成为明天的力量。", "泪水凝聚成力量", "哭过的眼睛看世界更清晰"],
        23: ["接受现实，然后继续前行。", "接受是前行的第一步", "面对现实，才能改变现实"]
    },
    anxiety: {
        1: ["深呼吸，一切都会好起来的。", "呼吸是最好的镇定剂", "一呼一吸间，找回内心的平静"],
        2: ["焦虑只是暂时的，它终将过去。", "焦虑如云，终会散去", "没有永远的焦虑，只有暂时的不安"],
        3: ["一次只处理一件事，不要被未来吓倒。", "专注当下，未来自然明朗", "一步一步来，不要想太远"],
        4: ["你已经克服了很多困难，这次也可以。", "过往的成功证明你的能力", "你比想象中更有能力"],
        5: ["关注当下，未来会自己照顾好自己。", "当下是唯一真实的时刻", "活在当下，未来自然到来"],
        6: ["焦虑是正常的，但不要让它控制你。", "你是情绪的主人，不是奴隶", "感受焦虑，但不被它支配"],
        7: ["试着放慢脚步，享受当下的每一刻。", "慢下来，生活更美好", "急躁解决不了问题，平静才能"],
        8: ["你比想象中更坚强，能够度过这个难关。", "内在的力量超乎想象", "相信自己的坚强和韧性"],
        9: ["不确定性是生活的一部分，学会与之共处。", "不确定中蕴含着无限可能", "拥抱不确定，发现新的机会"],
        10: ["给自己一点时间和空间，一切都会好起来。", "时间和空间是最好的疗愈", "给心灵一些喘息的空间"],
        11: ["你不需要完美，只需要尽力而为。", "完美是幻象，尽力是真实", "接受不完美的自己"],
        12: ["焦虑不会永远持续，它终将消散。", "没有永恒的焦虑", "焦虑如潮水，涨了必退"],
        13: ["专注于你能控制的事情，放下其他。", "控制能控制的，接受不能控制的", "专注当下能做的事"],
        14: ["每一天都是新的开始，不要被过去困扰。", "今天是全新的一天", "过去已过，未来未来，专注今天"],
        15: ["你已经做得很好了，相信自己。", "你比想象中做得更好", "给自己一些肯定和鼓励"],
        16: ["试着接受不确定性，它也是生活的一部分。", "不确定性带来惊喜", "在不确定中寻找可能性"],
        17: ["放下完美主义，接受自己的不完美。", "不完美才是真实的美", "完美是负担，真实是解脱"],
        18: ["今天的担忧不会改变明天的结果。", "担忧改变不了结果", "与其担忧，不如行动"],
        19: ["你有能力应对任何挑战，相信自己。", "你的能力超乎想象", "每一次挑战都证明你的能力"],
        20: ["焦虑只是一种感觉，它不能定义你。", "你不是你的焦虑", "感受焦虑，但不被它定义"],
        21: ["慢慢来，一步一步，你会到达目的地。", "慢慢来比较快", "每一步都在接近目标"],
        22: ["给自己一点宽容，你已经做得很好了。", "对自己温柔一些", "你值得被温柔对待"],
        23: ["记住，这种感觉会过去的，坚持住。", "一切都会过去的", "坚持就是胜利"]
    },
    relax: {
        1: ["休息也是前进的一部分，给自己一点时间。", "休息是为了更好地前行", "适当的休息让生活更有节奏"],
        2: ["躺平一下没关系，充电后再出发。", "躺平是为了更好地站起", "给自己充电的时间"],
        3: ["有时候，什么都不做反而是最好的选择。", "无为而治，顺其自然", "静止也是一种智慧"],
        4: ["放松身心，享受当下的宁静。", "宁静是心灵的港湾", "在宁静中找到内心的平和"],
        5: ["人生不是一场马拉松，偶尔停下来欣赏风景。", "慢下来，看看路边的风景", "生活不只是奔跑，还有欣赏"],
        6: ["给自己一个喘息的机会，这不是懒惰。", "喘息是必要的", "休息不是懒惰，是智慧"],
        7: ["休息是为了走更长远的路。", "磨刀不误砍柴工", "休息好了才能走得更远"],
        8: ["放下负担，让心灵自由飞翔。", "卸下重担，轻装前行", "自由的心灵最美丽"],
        9: ["躺平也是一种智慧，懂得何时该休息。", "知进退是大智慧", "适时躺平，适时奋起"],
        10: ["不必对所有事情都全力以赴，适当放松。", "张弛有度，劳逸结合", "不是所有事都需要拼命"],
        11: ["享受此刻的安宁，不必急于奔向未来。", "当下的安宁最珍贵", "未来会来，现在先休息"],
        12: ["生活不只是工作和责任，也需要放松和享受。", "生活需要平衡", "工作之外，还有诗和远方"],
        13: ["躺平一下，让思绪自由流动。", "放空思绪，让心灵呼吸", "自由的思绪最有创意"],
        14: ["有时候，最好的解决方案是暂时什么都不做。", "无为而治，顺其自然", "静观其变，等待时机"],
        15: ["给心灵放个假，它也需要休息。", "心灵也需要假期", "让心灵去旅行"],
        16: ["放慢脚步，感受生活的美好。", "慢生活，细品味", "慢下来，发现生活的美"],
        17: ["躺平不是放弃，而是为了更好地前进。", "战略性躺平", "休息是为了更好的开始"],
        18: ["偶尔的放空也是生活的一部分。", "放空是心灵的清理", "空杯心态，重新开始"],
        19: ["不要对自己太苛刻，学会享受休息的时光。", "对自己温柔一些", "休息时光也很美好"],
        20: ["放下所有压力，享受片刻的宁静。", "宁静致远", "在宁静中找到力量"],
        21: ["休息是为了更好地生活，不要有负罪感。", "休息是权利，不是罪过", "好好休息，理直气壮"],
        22: ["躺平也是一种生活态度，懂得平衡。", "平衡是生活的艺术", "张弛有度，进退自如"],
        23: ["给自己一点空间，让心灵自由呼吸。", "心灵需要自由的空间", "呼吸自由，心灵自在"]
    },
    happiness: {
        1: ["幸福就是此刻的感受，好好珍惜。", "当下的幸福最真实", "珍惜此刻的美好感受"],
        2: ["生活中的小确幸，都值得感激。", "小确幸汇聚成大幸福", "感激生活中的点点滴滴"],
        3: ["幸福不在远方，而在你的心里。", "幸福源于内心", "心中有爱，处处是幸福"],
        4: ["感恩当下，珍惜所有美好的瞬间。", "感恩的心最幸福", "美好瞬间值得珍藏"],
        5: ["幸福是一种选择，选择看见美好。", "选择幸福，拥抱美好", "积极的心态创造幸福"],
        6: ["真正的幸福来自内心的满足和平静。", "内心的平静是最大的幸福", "满足常乐，心安即福"],
        7: ["幸福不需要完美，只需要真实。", "真实的幸福最珍贵", "不完美中也有幸福"],
        8: ["拥有爱的能力，就是最大的幸福。", "爱是幸福的源泉", "能爱能被爱都是幸福"],
        9: ["幸福是一种心态，与外在条件无关。", "心态决定幸福", "幸福在心不在物"],
        10: ["珍惜当下的幸福，不要等到失去才懂得珍惜。", "幸福就在当下", "珍惜拥有的每一刻"],
        11: ["幸福就是此刻的阳光、微风和你的微笑。", "简单的幸福最美好", "阳光微风都是幸福"],
        12: ["简单的生活，简单的幸福。", "简单即是幸福", "平凡中见真幸福"],
        13: ["幸福不在于拥有多少，而在于珍惜多少。", "珍惜比拥有更重要", "知足者常乐"],
        14: ["感恩生活中的每一个美好瞬间。", "美好瞬间值得感恩", "感恩让幸福加倍"],
        15: ["幸福是一种能力，学会在平凡中发现美好。", "发现美好的眼睛最幸福", "平凡中有不平凡的幸福"],
        16: ["真正的幸福来自于内心的平静和满足。", "内心平静是真幸福", "满足的心最富有"],
        17: ["幸福不需要理由，只需要感受。", "感受幸福，享受当下", "幸福就是一种感觉"],
        18: ["生活中的小确幸，汇聚成幸福的海洋。", "小确幸积少成多", "幸福的海洋由小确幸汇成"],
        19: ["幸福是一种选择，选择积极的态度。", "积极的态度带来幸福", "选择快乐，拥抱幸福"],
        20: ["珍惜眼前人，珍惜当下的幸福。", "眼前人最珍贵", "当下的幸福最真实"],
        21: ["幸福不在远方，而在日常生活的点滴中。", "日常点滴皆幸福", "幸福就在身边"],
        22: ["感恩所有，珍惜当下，这就是幸福。", "感恩珍惜即幸福", "幸福的秘诀是感恩"],
        23: ["幸福是一种能力，学会在平凡中寻找快乐。", "寻找快乐的能力", "平凡生活不平凡的快乐"]
    },
    missing: {
        1: ["思念是爱的延续，它证明你们的感情真实存在。", "思念证明爱的存在", "因为爱，所以思念"],
        2: ["距离让思念更加深刻，也让重逢更加珍贵。", "距离产生美，思念更深刻", "重逢因思念而珍贵"],
        3: ["思念是一种甜蜜的痛苦，因为爱而存在。", "甜蜜的痛苦叫思念", "爱让思念变得甜蜜"],
        4: ["即使相隔千里，心与心仍然相连。", "心灵没有距离", "千里之外，心仍相连"],
        5: ["思念是爱的另一种表达方式。", "思念即是爱的表达", "无声的爱叫思念"],
        6: ["有些人虽然不在身边，却一直在心里。", "身不在，心常在", "心中有你，不觉遥远"],
        7: ["思念是因为重要，重要的人值得被思念。", "重要的人值得思念", "思念是重要的证明"],
        8: ["距离只能隔开身体，无法隔开思念。", "身体有距离，思念无边界", "思念跨越一切距离"],
        9: ["思念是爱的延续，它让爱更加深刻。", "思念让爱更深", "爱在思念中延续"],
        10: ["有时候，思念是最真实的陪伴。", "思念是无形的陪伴", "心中的陪伴最真实"],
        11: ["思念是因为在乎，在乎的人值得被思念。", "在乎所以思念", "思念是在乎的表现"],
        12: ["即使不能相见，心与心依然相连。", "心灵相通无阻碍", "不见面，心也相连"],
        13: ["思念是爱的证明，它让爱更加珍贵。", "思念证明爱的珍贵", "因为珍贵，所以思念"],
        14: ["有些人虽然不在身边，却从未离开过心里。", "心中永远有你", "离开身边，不离心里"],
        15: ["思念是一种幸福的痛苦，因为爱而存在。", "幸福的痛苦叫思念", "爱让痛苦变幸福"],
        16: ["距离让思念更加深刻，也让爱更加坚定。", "距离考验爱，思念证明情", "越远越思念，越爱越坚定"],
        17: ["思念是爱的延续，它让爱更加持久。", "思念让爱持久", "爱在思念中永恒"],
        18: ["有时候，思念是最长情的告白。", "思念是长情的告白", "无声胜有声的告白"],
        19: ["思念是因为珍惜，珍惜的人值得被思念。", "珍惜所以思念", "思念是珍惜的体现"],
        20: ["即使相隔万里，心与心仍然相通。", "万里不隔心", "心有灵犀一点通"],
        21: ["思念是爱的另一种存在方式。", "爱以思念的方式存在", "思念是爱的化身"],
        22: ["有些人虽然不在身边，却永远在心里。", "永远在心里的人", "心中的位置永远为你保留"],
        23: ["思念是因为爱，爱的人值得被思念。", "因爱而思念", "爱与思念相伴而生"]
    },
    wronged: {
        1: ["委屈是成长的养分，让你更加坚强。", "委屈滋养成长", "在委屈中学会坚强"],
        2: ["不被理解的感觉很难受，但你并不孤单。", "不被理解也不孤单", "总有人会懂你的"],
        3: ["允许自己感到委屈，但不要沉浸其中。", "感受委屈，但不沉溺", "委屈是过客，不是常客"],
        4: ["委屈过后，会更加明白自己想要什么。", "委屈让人更清醒", "在委屈中认清自己"],
        5: ["有时候，不被理解是因为你走在了前面。", "走在前面的人常被误解", "超前的思想需要时间被理解"],
        6: ["委屈是暂时的，坚强是永恒的。", "委屈会过去，坚强会留下", "暂时的委屈，永恒的坚强"],
        7: ["感到委屈是正常的，但不要让它定义你。", "委屈不能定义你", "你比委屈更强大"],
        8: ["每一次委屈都是成长的机会。", "委屈是成长的机会", "在委屈中学会成长"],
        9: ["不必解释太多，真正懂你的人不需要解释。", "懂你的人不需要解释", "知音不用多言"],
        10: ["委屈过后，会更加珍惜那些真正理解你的人。", "委屈让你识别真心", "真正的理解更珍贵"],
        11: ["有时候，沉默是最好的回应。", "沉默胜过千言", "不解释也是一种态度"],
        12: ["委屈是因为在乎，学会适当放下。", "在乎所以委屈", "适当放下，心会轻松"],
        13: ["不被理解时，给自己和他人一些时间和空间。", "时间会证明一切", "给理解一些时间"],
        14: ["委屈过后，会更加明白自己的价值。", "委屈让你认识自己的价值", "你的价值不因委屈而减少"],
        15: ["有时候，不被理解是因为你的与众不同。", "与众不同常被误解", "特别的你值得被理解"],
        16: ["委屈是暂时的，自我价值不会因此改变。", "价值不因委屈而改变", "你的价值恒定不变"],
        17: ["感到委屈时，记得关爱自己。", "委屈时更要爱自己", "自我关爱最重要"],
        18: ["每一次委屈都是一次自我认知的机会。", "委屈帮助自我认知", "在委屈中更了解自己"],
        19: ["不必强求所有人的理解，理解自己最重要。", "自我理解最重要", "不必强求所有人理解"],
        20: ["委屈过后，会更加珍惜那些真心对你的人。", "委屈筛选真心人", "真心更值得珍惜"],
        21: ["有时候，时间会证明一切。", "时间是最好的证明", "让时间说话"],
        22: ["委屈是因为有感情，这也是一种美好。", "有感情才会委屈", "感情丰富是美好的"],
        23: ["不被理解时，相信自己的判断和选择。", "相信自己的判断", "你的选择值得坚持"]
    },
    happy: {
        1: ["快乐是一种选择，选择积极的态度。", "选择快乐，拥抱积极", "积极的心态带来快乐"],
        2: ["微笑是最好的妆容，快乐是最好的状态。", "微笑是最美的妆容", "快乐是最好的装扮"],
        3: ["快乐不在于拥有多少，而在于珍惜多少。", "珍惜比拥有更重要", "知足常乐的智慧"],
        4: ["享受当下的每一刻，这就是快乐。", "当下的快乐最真实", "享受此刻的美好"],
        5: ["快乐是一种能力，学会在平凡中寻找乐趣。", "寻找乐趣的能力", "平凡中的不平凡快乐"],
        6: ["生活中的小确幸，都值得开心一笑。", "小确幸大快乐", "为小确幸开心一笑"],
        7: ["快乐是一种心态，与外在条件无关。", "快乐源于心态", "心态决定快乐"],
        8: ["分享快乐，快乐会加倍。", "分享让快乐加倍", "快乐因分享而增长"],
        9: ["快乐不需要理由，只需要感受。", "感受快乐，享受当下", "快乐就是一种感觉"],
        10: ["简单的生活，简单的快乐。", "简单即是快乐", "简单生活，纯粹快乐"],
        11: ["快乐是一种选择，选择看见美好。", "选择看见美好", "美好的眼光带来快乐"],
        12: ["享受生活中的每一个美好瞬间。", "美好瞬间值得享受", "生活处处有美好"],
        13: ["快乐是一种能力，学会在平凡中发现惊喜。", "发现惊喜的能力", "平凡中的小惊喜"],
        14: ["生活中的小确幸，汇聚成快乐的海洋。", "小确幸汇成快乐海洋", "快乐由小确幸积累"],
        15: ["快乐是一种心态，与财富无关。", "快乐不在于财富", "心态富有最快乐"],
        16: ["分享快乐，快乐会传递。", "快乐会传染", "传递快乐，传播美好"],
        17: ["快乐不需要复杂的理由，只需要简单的心情。", "简单的心情，纯粹的快乐", "快乐其实很简单"],
        18: ["平凡的生活，不平凡的快乐。", "平凡中见不平凡", "生活平凡，快乐不凡"],
        19: ["快乐是一种选择，选择积极的生活态度。", "积极态度选择快乐", "生活态度决定快乐"],
        20: ["享受生活中的每一个值得开心的瞬间。", "开心瞬间值得享受", "抓住每个快乐时刻"],
        21: ["快乐是一种能力，学会在平凡中创造乐趣。", "创造乐趣的能力", "在平凡中创造快乐"],
        22: ["生活中的小确幸，都是快乐的源泉。", "小确幸是快乐源泉", "快乐来源于小确幸"],
        23: ["快乐是一种心态，与年龄无关。", "快乐无关年龄", "保持年轻的心态"]
    },
    angry: {
        1: ["愤怒是一种能量，学会正确引导它。", "引导愤怒的能量", "愤怒也可以是动力"],
        2: ["深呼吸，让愤怒随呼吸慢慢消散。", "呼吸平息愤怒", "一呼一吸间找回平静"],
        3: ["愤怒无法解决问题，冷静才能找到出路。", "冷静胜过愤怒", "理性思考找出路"],
        4: ["生气是在用自己的错误惩罚别人的错误。", "生气是自我惩罚", "何必为他人的错误生气"],
        5: ["愤怒是暂时的，不要做永久的决定。", "愤怒时不做决定", "冷静后再做选择"],
        6: ["控制情绪，而不是被情绪控制。", "做情绪的主人", "控制情绪，掌控人生"],
        7: ["愤怒过后，冷静思考才是解决之道。", "冷静思考解决问题", "愤怒过后需要理性"],
        8: ["学会表达愤怒，但不要被愤怒支配。", "表达愤怒但不被支配", "健康表达情绪"],
        9: ["愤怒是一种信号，告诉你什么对你很重要。", "愤怒是重要性的信号", "愤怒提醒你在乎什么"],
        10: ["生气时先停下来，想想是否值得。", "停下来想想值不值得", "三思而后怒"],
        11: ["愤怒是一种能量，可以转化为积极的动力。", "愤怒转化为动力", "负能量变正能量"],
        12: ["深呼吸，给自己一点时间冷静下来。", "给自己冷静的时间", "呼吸带来平静"],
        13: ["愤怒无法改变过去，但可能会影响未来。", "愤怒改变不了过去", "理性规划未来"],
        14: ["生气是在伤害自己，冷静才能保护自己。", "生气伤害自己", "冷静保护自己"],
        15: ["愤怒是暂时的，不要因此做出后悔的决定。", "愤怒时不做决定", "避免冲动的后悔"],
        16: ["控制情绪的人，才能控制自己的生活。", "情绪控制决定生活质量", "掌控情绪掌控人生"],
        17: ["愤怒过后，理性思考才能找到解决方案。", "理性思考找方案", "愤怒后需要理性"],
        18: ["学会健康地表达愤怒，而不是压抑或爆发。", "健康表达愤怒", "既不压抑也不爆发"],
        19: ["愤怒是一种情绪，它会过去的。", "愤怒会过去", "情绪都是暂时的"],
        20: ["生气时先问自己：一年后这件事还重要吗？", "一年后还重要吗", "时间会淡化愤怒"],
        21: ["愤怒是一种反应，你可以选择如何回应。", "选择如何回应愤怒", "你有选择的权利"],
        22: ["深呼吸，让愤怒随着呼吸慢慢平息。", "呼吸平息愤怒", "调息调心"],
        23: ["愤怒无法解决问题，只会制造更多问题。", "愤怒制造问题", "理性解决问题"]
    }
};

// 当前选中的情绪类别
let currentCategory = null;
// 记录每个类别-号码上次抽取的索引，避免连续重复
const lastNoteChoice = {};
// 当前显示的纸条数量
const notesPerCategory = 23;

// DOM元素
const categories = document.querySelectorAll('.category');
const notesContainer = document.getElementById('notesContainer');
const noteModal = document.getElementById('noteModal');
const noteText = document.getElementById('noteText');
const closeModal = document.getElementById('closeModal');
const downloadBtn = document.getElementById('downloadBtn');
const emailBtn = document.getElementById('emailBtn');
const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const cancelEmailBtn = document.getElementById('cancelEmailBtn');
const moodBox = document.getElementById('moodBox');

// 为每个情绪类别添加点击事件
categories.forEach(category => {
    category.addEventListener('click', () => {
        const categoryName = category.getAttribute('data-category');
        currentCategory = categoryName;
        
        // 更新类别样式
        categories.forEach(cat => cat.classList.remove('active'));
        category.classList.add('active');
        
        // 开盒动画 & 显示纸条容器
        if (moodBox) {
            moodBox.classList.add('box-open');
        }
        notesContainer.classList.add('notes-visible');
        
        // 生成纸条
        generateNotes(categoryName);
    });
});

// 生成纸条函数
function generateNotes(category) {
    // 清空容器
    notesContainer.innerHTML = '';
    
    // 获取当前类别的背景颜色
    const categoryElement = document.querySelector(`[data-category="${category}"]`);
    const backgroundColor = categoryElement.style.backgroundColor;
    
    // 生成纸条
    for (let i = 1; i <= notesPerCategory; i++) {
        const note = document.createElement('div');
        note.className = 'note';
        note.style.backgroundColor = backgroundColor;
        note.style.opacity = '0.9';
        
        const noteNumber = document.createElement('div');
        noteNumber.className = 'note-number';
        noteNumber.textContent = i;
        
        note.appendChild(noteNumber);
        
        // 添加点击事件
        note.addEventListener('click', () => {
            openNote(category, i - 1); // 数组索引从0开始
        });
        
        notesContainer.appendChild(note);
    }
    
    // 添加动画效果
    animateNotes();
}

// 打开纸条函数
function openNote(category, index) {
    // 获取当前号码的内容数组
    const contentArray = emotionNotes[category][index + 1]; // index+1 因为数据结构中号码从1开始

    // 初始化类别缓存结构
    if (!lastNoteChoice[category]) lastNoteChoice[category] = {};
    const lastIdx = lastNoteChoice[category][index];
    
    // 随机选择一个内容（盲盒效果，避免连续重复）
    let randomIndex = Math.floor(Math.random() * contentArray.length);
    if (contentArray.length > 1 && randomIndex === lastIdx) {
        // 简单重抽策略，直到不等于上次
        let guard = 0;
        while (randomIndex === lastIdx && guard < 10) {
            randomIndex = Math.floor(Math.random() * contentArray.length);
            guard++;
        }
        // 如果仍然相同（极小概率），则顺延一个
        if (randomIndex === lastIdx) {
            randomIndex = (lastIdx + 1) % contentArray.length;
        }
    }

    const content = contentArray[randomIndex];
    lastNoteChoice[category][index] = randomIndex;
    
    noteText.textContent = content;
    
    // 显示模态框
    noteModal.style.display = 'flex';
}

// 关闭模态框
closeModal.addEventListener('click', () => {
    noteModal.style.display = 'none';
});

// 点击模态框外部关闭
noteModal.addEventListener('click', (e) => {
    if (e.target === noteModal) {
        noteModal.style.display = 'none';
    }
});

// 纸条动画效果
function animateNotes() {
    const notes = document.querySelectorAll('.note');
    
    notes.forEach((note, index) => {
        // 设置延迟，使纸条逐个出现
        setTimeout(() => {
            note.style.opacity = '1';
            note.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// 下载纸条为图片（美化版本，含中文换行与专属图案）
downloadBtn.addEventListener('click', async () => {
    // 等待页面字体加载，确保canvas能使用手写字体
    try { await document.fonts.ready; } catch (e) {}

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 1200; // 适合朋友圈纵向分享

    // 获取当前类别信息
    const categoryElement = document.querySelector(`[data-category="${currentCategory}"]`);
    const backgroundColor = categoryElement ? categoryElement.style.backgroundColor : '#ffffff';
    const categoryName = categoryElement ? categoryElement.querySelector('span').textContent : '';

    // 背景渐变
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, backgroundColor);
    gradient.addColorStop(1, '#ffffff');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 柔和纹理/图案
    drawPattern(currentCategory, ctx, canvas.width, canvas.height);

    // 卡片区域（居中）
    const cardX = 80;
    const cardY = 200;
    const cardW = canvas.width - 160;
    const cardH = canvas.height - 420;
    
    // 阴影与圆角卡片
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.15)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    roundRect(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.fill();
    ctx.restore();

    // 卡片边框
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    roundRect(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.stroke();

    // 标题（类别名）
    ctx.fillStyle = '#333';
    ctx.font = 'bold 36px "Ma Shan Zheng", "Zhi Mang Xing", "Long Cang", "Caveat", "Kalam", "Dancing Script", cursive, "PingFang SC", "Microsoft YaHei", Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`「${categoryName}」纸条`, cardX + 32, cardY + 64);

    // 分割线
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cardX + 28, cardY + 84);
    ctx.lineTo(cardX + cardW - 28, cardY + 84);
    ctx.stroke();

    // 内容文本（中文换行）
    const text = noteText.textContent || '';
    ctx.fillStyle = '#2c3e50';
    ctx.font = '30px "Ma Shan Zheng", "Zhi Mang Xing", "Long Cang", "Caveat", "Kalam", "Dancing Script", cursive, "PingFang SC", "Microsoft YaHei", Arial';
    ctx.textAlign = 'left';
    const contentX = cardX + 32;
    const contentY = cardY + 130;
    const maxWidth = cardW - 64;
    const lineHeight = 42;
    const lines = wrapText(ctx, text, maxWidth);
    lines.forEach((ln, i) => {
        ctx.fillText(ln, contentX, contentY + i * lineHeight);
    });

    // 角标 + 水印
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.font = '22px "Ma Shan Zheng", "Zhi Mang Xing", "Long Cang", "Caveat", "Kalam", "Dancing Script", cursive, "PingFang SC", "Microsoft YaHei", Arial';
    ctx.textAlign = 'right';
    ctx.fillText('情绪盒子 LauneBox', cardX + cardW - 24, cardY + cardH - 24);

    // 下载
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = `LauneBox_${currentCategory}_${Date.now()}.png`;
    link.click();
});

// 中文/中英文通用换行
function wrapText(ctx, text, maxWidth) {
    const result = [];
    let line = '';
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const testLine = line + ch;
        if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
            result.push(line);
            line = ch;
        } else {
            line = testLine;
        }
    }
    if (line) result.push(line);
    return result;
}

// 圆角矩形
function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

// 图案绘制：不同类别专属
function drawPattern(category, ctx, w, h) {
    ctx.save();
    ctx.globalAlpha = 0.15;
    switch (category) {
        case 'encouragement': // 星星
            drawStars(ctx, w, h, '#ffffff');
            break;
        case 'sad': // 雨滴
            drawRaindrops(ctx, w, h, '#ffffff');
            break;
        case 'anxiety': // 之字形
            drawZigzag(ctx, w, h, '#ffffff');
            break;
        case 'relax': // 叶子
            drawLeaves(ctx, w, h, '#ffffff');
            break;
        case 'happiness': // 爱心
            drawHearts(ctx, w, h, '#ffffff');
            break;
        case 'missing': // 纸飞机（三角）
            drawPlanes(ctx, w, h, '#ffffff');
            break;
        case 'wronged': // 泪滴
            drawTeardrops(ctx, w, h, '#ffffff');
            break;
        case 'happy': // 彩带/彩纸
            drawConfetti(ctx, w, h);
            break;
        case 'angry': // 火焰（滴状）
            drawFlames(ctx, w, h);
            break;
    }
    ctx.restore();
}

function drawStars(ctx, w, h, color) {
    ctx.fillStyle = color;
    for (let i = 0; i < 50; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = 2 + Math.random() * 3;
        drawStar(ctx, x, y, 5, r, r/2);
        ctx.fill();
    }
}
function drawStar(ctx, x, y, points, outerRadius, innerRadius) {
    const step = Math.PI / points;
    ctx.beginPath();
    for (let i = 0; i < 2 * points; i++) {
        const r = i % 2 === 0 ? outerRadius : innerRadius;
        const a = i * step;
        ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
    }
    ctx.closePath();
}

function drawRaindrops(ctx, w, h, color) {
    ctx.fillStyle = color;
    for (let i = 0; i < 60; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = 3 + Math.random() * 3;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.quadraticCurveTo(x + r, y - r, x + r, y);
        ctx.quadraticCurveTo(x + r, y + r, x, y + r);
        ctx.quadraticCurveTo(x - r, y + r, x - r, y);
        ctx.quadraticCurveTo(x - r, y - r, x, y - r);
        ctx.fill();
    }
}

function drawZigzag(ctx, w, h, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    const spacing = 40;
    for (let y = spacing; y < h; y += spacing) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += spacing) {
            const yy = y + (x % (spacing*2) === 0 ? -10 : 10);
            ctx.lineTo(x, yy);
        }
        ctx.stroke();
    }
}

function drawLeaves(ctx, w, h, color) {
    ctx.fillStyle = color;
    for (let i = 0; i < 40; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const rx = 8 + Math.random() * 8;
        const ry = 16 + Math.random() * 10;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.random() * Math.PI);
        ctx.beginPath();
        ctx.moveTo(0, -ry);
        ctx.quadraticCurveTo(rx, -ry/2, 0, 0);
        ctx.quadraticCurveTo(-rx, -ry/2, 0, -ry);
        ctx.fill();
        ctx.restore();
    }
}

function drawHearts(ctx, w, h, color) {
    ctx.fillStyle = color;
    for (let i = 0; i < 40; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const s = 8 + Math.random() * 10;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x, y - s, x - s, y - s, x - s, y);
        ctx.bezierCurveTo(x - s, y + s, x, y + s, x, y + 2*s);
        ctx.bezierCurveTo(x, y + s, x + s, y + s, x + s, y);
        ctx.bezierCurveTo(x + s, y - s, x, y - s, x, y);
        ctx.fill();
    }
}

function drawPlanes(ctx, w, h, color) {
    ctx.fillStyle = color;
    for (let i = 0; i < 30; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const s = 10 + Math.random() * 12;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + s, y + s/3);
        ctx.lineTo(x, y + s/2);
        ctx.closePath();
        ctx.fill();
    }
}

function drawTeardrops(ctx, w, h, color) {
    ctx.fillStyle = color;
    for (let i = 0; i < 50; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = 6 + Math.random() * 6;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.quadraticCurveTo(x + r, y - r, x + r, y);
        ctx.quadraticCurveTo(x + r, y + r, x, y + r);
        ctx.quadraticCurveTo(x - r, y + r, x - r, y);
        ctx.quadraticCurveTo(x - r, y - r, x, y - r);
        ctx.fill();
    }
}

function drawConfetti(ctx, w, h) {
    const colors = ['#fff', 'rgba(255,255,255,0.8)'];
    for (let i = 0; i < 80; i++) {
        ctx.fillStyle = colors[Math.floor(Math.random()*colors.length)];
        const x = Math.random() * w;
        const y = Math.random() * h;
        const w2 = 4 + Math.random() * 6;
        const h2 = 4 + Math.random() * 6;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillRect(-w2/2, -h2/2, w2, h2);
        ctx.restore();
    }
}

function drawFlames(ctx, w, h) {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 40; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = 8 + Math.random() * 12;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.quadraticCurveTo(x + r, y - r/2, x + r/2, y);
        ctx.quadraticCurveTo(x, y + r, x - r/2, y);
        ctx.quadraticCurveTo(x - r, y - r/2, x, y - r);
        ctx.fill();
    }
}


// 显示邮箱输入表单
emailBtn.addEventListener('click', () => {
    emailForm.style.display = 'flex';
});

// 取消发送邮件
cancelEmailBtn.addEventListener('click', () => {
    emailForm.style.display = 'none';
    emailInput.value = '';
});

// 邮箱格式校验
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// 发送邮件（mailto方式）
sendEmailBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();
    
    if (!email || !isValidEmail(email)) {
        alert('请输入有效的邮箱地址');
        return;
    }
    
    // 获取纸条内容
    const content = noteText.textContent;
    const categoryName = document.querySelector(`[data-category="${currentCategory}"]`).querySelector('span').textContent;
    
    // 创建mailto链接
    const subject = encodeURIComponent(`来自情绪盒子的${categoryName}纸条`);
    const body = encodeURIComponent(`${content}\n\n——来自情绪盒子`);
    const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
    
    // 打开邮件客户端
    window.open(mailtoLink);
    
    // 重置表单
    emailForm.style.display = 'none';
    emailInput.value = '';
    
    // 显示成功消息
    alert('邮件已准备发送，请在您的邮件客户端中确认发送。');
});

// 不再自动选择类别，首页只显示9个大类