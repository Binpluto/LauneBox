// 情绪类别及其对应的纸条内容
const emotionNotes = {
    encouragement: [
        "你比想象中更坚强，继续前行！",
        "每一个挑战都是成长的机会，你能行！",
        "相信自己，你有无限潜能。",
        "跌倒了没关系，重要的是能再次站起来。",
        "今天的努力是明天的收获，加油！",
        "困难只是暂时的，坚持就会看到希望。",
        "你已经克服了很多困难，这次也不例外。",
        "勇敢面对挑战，你会发现自己比想象中更强大。",
        "每一步都在靠近梦想，不要放弃。",
        "失败是成功之母，继续尝试！",
        "你的坚持终将开花结果。",
        "相信过程，享受旅程，成功就在前方。",
        "每一次尝试都是成长，不要害怕失败。",
        "你的努力没有白费，坚持下去！",
        "生活不会一直顺利，但你有能力度过难关。",
        "不要被困难吓倒，你有能力解决它们。",
        "今天的付出，明天会有回报。",
        "你的潜力远超想象，继续挖掘！",
        "成功不是偶然，而是坚持的结果。",
        "相信自己的选择，勇往直前！",
        "每一个成功的人都曾经历失败，坚持就是胜利。",
        "你的梦想值得为之奋斗，不要轻言放弃。",
        "困难只会让你更强大，继续前进！"
    ],
    sad: [
        "允许自己难过，但不要沉浸其中太久。",
        "眼泪和微笑一样，都是生活的一部分。",
        "伤心是暂时的，阳光总会重新照耀。",
        "每个人都有脆弱的时候，这很正常。",
        "悲伤也是一种力量，它让我们更加珍惜快乐。",
        "今天的泪水将滋养明天的希望。",
        "感受悲伤，然后让它随风而去。",
        "黑夜再长，黎明终会到来。",
        "悲伤是生命中必要的休息，之后会更有力量。",
        "允许自己感受情绪，这是治愈的第一步。",
        "没关系，有时候我们需要一点时间来疗伤。",
        "痛苦会过去，但你获得的力量会留下。",
        "每一次心碎都是重新开始的机会。",
        "悲伤让我们更懂得珍惜生活中的美好。",
        "你不是一个人在战斗，有人理解你的感受。",
        "时间会治愈一切，给自己一点耐心。",
        "悲伤是暂时的访客，不要让它长住。",
        "感受悲伤，但别忘了生活中还有美好。",
        "每一次低谷都是为了更好的攀登。",
        "允许自己脆弱，这不是软弱的表现。",
        "悲伤过后，你会变得更加坚强。",
        "今天的泪水将成为明天的力量。",
        "接受现实，然后继续前行。"
    ],
    anxiety: [
        "深呼吸，一切都会好起来的。",
        "焦虑只是暂时的，它终将过去。",
        "一次只处理一件事，不要被未来吓倒。",
        "你已经克服了很多困难，这次也可以。",
        "关注当下，未来会自己照顾好自己。",
        "焦虑是正常的，但不要让它控制你。",
        "试着放慢脚步，享受当下的每一刻。",
        "你比想象中更坚强，能够度过这个难关。",
        "不确定性是生活的一部分，学会与之共处。",
        "给自己一点时间和空间，一切都会好起来。",
        "你不需要完美，只需要尽力而为。",
        "焦虑不会永远持续，它终将消散。",
        "专注于你能控制的事情，放下其他。",
        "每一天都是新的开始，不要被过去困扰。",
        "你已经做得很好了，相信自己。",
        "试着接受不确定性，它也是生活的一部分。",
        "放下完美主义，接受自己的不完美。",
        "今天的担忧不会改变明天的结果。",
        "你有能力应对任何挑战，相信自己。",
        "焦虑只是一种感觉，它不能定义你。",
        "慢慢来，一步一步，你会到达目的地。",
        "给自己一点宽容，你已经做得很好了。",
        "记住，这种感觉会过去的，坚持住。"
    ],
    relax: [
        "休息也是前进的一部分，给自己一点时间。",
        "躺平一下没关系，充电后再出发。",
        "有时候，什么都不做反而是最好的选择。",
        "放松身心，享受当下的宁静。",
        "人生不是一场马拉松，偶尔停下来欣赏风景。",
        "给自己一个喘息的机会，这不是懒惰。",
        "休息是为了走更长远的路。",
        "放下负担，让心灵自由飞翔。",
        "躺平也是一种智慧，懂得何时该休息。",
        "不必对所有事情都全力以赴，适当放松。",
        "享受此刻的安宁，不必急于奔向未来。",
        "生活不只是工作和责任，也需要放松和享受。",
        "躺平一下，让思绪自由流动。",
        "有时候，最好的解决方案是暂时什么都不做。",
        "给心灵放个假，它也需要休息。",
        "放慢脚步，感受生活的美好。",
        "躺平不是放弃，而是为了更好地前进。",
        "偶尔的放空也是生活的一部分。",
        "不要对自己太苛刻，学会享受休息的时光。",
        "放下所有压力，享受片刻的宁静。",
        "休息是为了更好地生活，不要有负罪感。",
        "躺平也是一种生活态度，懂得平衡。",
        "给自己一点空间，让心灵自由呼吸。"
    ],
    happiness: [
        "幸福就是此刻的感受，好好珍惜。",
        "生活中的小确幸，都值得感激。",
        "幸福不在远方，而在你的心里。",
        "感恩当下，珍惜所有美好的瞬间。",
        "幸福是一种选择，选择看见美好。",
        "真正的幸福来自内心的满足和平静。",
        "幸福不需要完美，只需要真实。",
        "拥有爱的能力，就是最大的幸福。",
        "幸福是一种心态，与外在条件无关。",
        "珍惜当下的幸福，不要等到失去才懂得珍惜。",
        "幸福就是此刻的阳光、微风和你的微笑。",
        "简单的生活，简单的幸福。",
        "幸福不在于拥有多少，而在于珍惜多少。",
        "感恩生活中的每一个美好瞬间。",
        "幸福是一种能力，学会在平凡中发现美好。",
        "真正的幸福来自于内心的平静和满足。",
        "幸福不需要理由，只需要感受。",
        "生活中的小确幸，汇聚成幸福的海洋。",
        "幸福是一种选择，选择积极的态度。",
        "珍惜眼前人，珍惜当下的幸福。",
        "幸福不在远方，而在日常生活的点滴中。",
        "感恩所有，珍惜当下，这就是幸福。",
        "幸福是一种能力，学会在平凡中寻找快乐。"
    ],
    missing: [
        "思念是爱的延续，它证明你们的感情真实存在。",
        "距离让思念更加深刻，也让重逢更加珍贵。",
        "思念是一种甜蜜的痛苦，因为爱而存在。",
        "即使相隔千里，心与心仍然相连。",
        "思念是爱的另一种表达方式。",
        "有些人虽然不在身边，却一直在心里。",
        "思念是因为重要，重要的人值得被思念。",
        "距离只能隔开身体，无法隔开思念。",
        "思念是爱的延续，它让爱更加深刻。",
        "有时候，思念是最真实的陪伴。",
        "思念是因为在乎，在乎的人值得被思念。",
        "即使不能相见，心与心依然相连。",
        "思念是爱的证明，它让爱更加珍贵。",
        "有些人虽然不在身边，却从未离开过心里。",
        "思念是一种幸福的痛苦，因为爱而存在。",
        "距离让思念更加深刻，也让爱更加坚定。",
        "思念是爱的延续，它让爱更加持久。",
        "有时候，思念是最长情的告白。",
        "思念是因为珍惜，珍惜的人值得被思念。",
        "即使相隔万里，心与心仍然相通。",
        "思念是爱的另一种存在方式。",
        "有些人虽然不在身边，却永远在心里。",
        "思念是因为爱，爱的人值得被思念。"
    ],
    wronged: [
        "委屈是成长的养分，让你更加坚强。",
        "不被理解的感觉很难受，但你并不孤单。",
        "允许自己感到委屈，但不要沉浸其中。",
        "委屈过后，会更加明白自己想要什么。",
        "有时候，不被理解是因为你走在了前面。",
        "委屈是暂时的，坚强是永恒的。",
        "感到委屈是正常的，但不要让它定义你。",
        "每一次委屈都是成长的机会。",
        "不必解释太多，真正懂你的人不需要解释。",
        "委屈过后，会更加珍惜那些真正理解你的人。",
        "有时候，沉默是最好的回应。",
        "委屈是因为在乎，学会适当放下。",
        "不被理解时，给自己和他人一些时间和空间。",
        "委屈过后，会更加明白自己的价值。",
        "有时候，不被理解是因为你的与众不同。",
        "委屈是暂时的，自我价值不会因此改变。",
        "感到委屈时，记得关爱自己。",
        "每一次委屈都是一次自我认知的机会。",
        "不必强求所有人的理解，理解自己最重要。",
        "委屈过后，会更加珍惜那些真心对你的人。",
        "有时候，时间会证明一切。",
        "委屈是因为有感情，这也是一种美好。",
        "不被理解时，相信自己的判断和选择。"
    ],
    happy: [
        "快乐是一种选择，选择积极的态度。",
        "微笑是最好的妆容，快乐是最好的状态。",
        "快乐不在于拥有多少，而在于珍惜多少。",
        "享受当下的每一刻，这就是快乐。",
        "快乐是一种能力，学会在平凡中寻找乐趣。",
        "生活中的小确幸，都值得开心一笑。",
        "快乐是一种心态，与外在条件无关。",
        "分享快乐，快乐会加倍。",
        "快乐不需要理由，只需要感受。",
        "简单的生活，简单的快乐。",
        "快乐是一种选择，选择看见美好。",
        "享受生活中的每一个美好瞬间。",
        "快乐是一种能力，学会在平凡中发现惊喜。",
        "生活中的小确幸，汇聚成快乐的海洋。",
        "快乐是一种心态，与财富无关。",
        "分享快乐，快乐会传递。",
        "快乐不需要复杂的理由，只需要简单的心情。",
        "平凡的生活，不平凡的快乐。",
        "快乐是一种选择，选择积极的生活态度。",
        "享受生活中的每一个值得开心的瞬间。",
        "快乐是一种能力，学会在平凡中创造乐趣。",
        "生活中的小确幸，都是快乐的源泉。",
        "快乐是一种心态，与年龄无关。"
    ],
    angry: [
        "愤怒是一种能量，学会正确引导它。",
        "深呼吸，让愤怒随呼吸慢慢消散。",
        "愤怒无法解决问题，冷静才能找到出路。",
        "生气是在用自己的错误惩罚别人的错误。",
        "愤怒是暂时的，不要做永久的决定。",
        "控制情绪，而不是被情绪控制。",
        "愤怒过后，冷静思考才是解决之道。",
        "学会表达愤怒，但不要被愤怒支配。",
        "愤怒是一种信号，告诉你什么对你很重要。",
        "生气时先停下来，想想是否值得。",
        "愤怒是一种能量，可以转化为积极的动力。",
        "深呼吸，给自己一点时间冷静下来。",
        "愤怒无法改变过去，但可能会影响未来。",
        "生气是在伤害自己，冷静才能保护自己。",
        "愤怒是暂时的，不要因此做出后悔的决定。",
        "控制情绪的人，才能控制自己的生活。",
        "愤怒过后，理性思考才能找到解决方案。",
        "学会健康地表达愤怒，而不是压抑或爆发。",
        "愤怒是一种情绪，它会过去的。",
        "生气时先问自己：一年后这件事还重要吗？",
        "愤怒是一种反应，你可以选择如何回应。",
        "深呼吸，让愤怒随着呼吸慢慢平息。",
        "愤怒无法解决问题，只会制造更多问题。"
    ]
};

// 当前选中的情绪类别
let currentCategory = null;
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

// 为每个情绪类别添加点击事件
categories.forEach(category => {
    category.addEventListener('click', () => {
        const categoryName = category.getAttribute('data-category');
        currentCategory = categoryName;
        
        // 更新类别样式
        categories.forEach(cat => cat.classList.remove('active'));
        category.classList.add('active');
        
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
    const content = emotionNotes[category][index];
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

// 下载纸条为图片
downloadBtn.addEventListener('click', () => {
    // 创建一个临时的canvas元素
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // 设置canvas大小
    canvas.width = 600;
    canvas.height = 400;
    
    // 获取当前类别的背景颜色
    const categoryElement = document.querySelector(`[data-category="${currentCategory}"]`);
    const backgroundColor = categoryElement.style.backgroundColor;
    
    // 绘制背景
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制边框
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
    
    // 设置文本样式
    ctx.fillStyle = '#333';
    ctx.font = '24px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // 获取纸条文本
    const text = noteText.textContent;
    
    // 文本换行处理
    const words = text.split(' ');
    let line = '';
    const lines = [];
    const maxWidth = canvas.width - 80;
    
    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        const metrics = ctx.measureText(testLine);
        
        if (metrics.width > maxWidth && i > 0) {
            lines.push(line);
            line = words[i] + ' ';
        } else {
            line = testLine;
        }
    }
    lines.push(line);
    
    // 绘制文本
    const lineHeight = 36;
    const startY = canvas.height / 2 - (lines.length * lineHeight) / 2;
    
    for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], canvas.width / 2, startY + i * lineHeight);
    }
    
    // 添加情绪盒子水印
    ctx.font = '16px Arial, sans-serif';
    ctx.fillText('情绪盒子', canvas.width - 50, canvas.height - 20);
    
    // 将canvas转换为图片并下载
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = `情绪盒子_${currentCategory}_${new Date().getTime()}.png`;
    link.click();
});

// 显示邮箱输入表单
emailBtn.addEventListener('click', () => {
    emailForm.style.display = 'flex';
});

// 取消发送邮件
cancelEmailBtn.addEventListener('click', () => {
    emailForm.style.display = 'none';
    emailInput.value = '';
});

// 发送邮件
sendEmailBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();
    
    if (!email) {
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