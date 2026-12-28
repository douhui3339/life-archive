/*
 * 虚构人物档案 / FICTIONAL DEMO PROFILE
 * 此文件中的姓名、教育经历、院校名称、人生事件、科研活动及留言均为演示创作。
 * 城市名称用于地图示意，相关个人经历均为虚构；照片与影片为生成式示例。
 * 本文件不包含网站所有者的真实身份信息，也不表示任何真实学术成果。
 */
window.LIFE_ARCHIVE_DEMO = (() => {
  const bi = (zh, en) => ({ zh, en });
  return {
    version: 1,
    profile: {
      name: bi('林知行', 'Lin Zhixing'),
      role: bi('空间信息与自然地理方向 · 研究生（虚构）', 'Graduate student · Spatial information & physical geography (fictional)'),
      intro: bi('我喜欢用地图认识世界，用文字保存时间。这里记录一个普通青年从江南小城出发、走向求学与科研的过程，以及一路经历的探索、改变与成长。', 'I enjoy understanding the world through maps and preserving time through writing. This archive follows a young person from a small Jiangnan city through education, research, and the discoveries that accompany growing up.'),
      about: bi('2001年，在虚构故事中，林知行出生于浙江绍兴。童年在安静的街巷与书本之间度过；中学时期逐渐对地理、自然与远方产生兴趣。2019年进入虚构的栖远大学学习空间信息相关专业，2023年开始研究生阶段的学习。\n\n如今，他尝试将遥感、地图与城市生态研究联系起来，也热爱徒步、摄影和记录日常。他相信成长并非一场竞速，而是不断理解世界、认识自己、修正方向的长期旅程。', 'In this fictional story, Lin Zhixing was born in Shaoxing, Zhejiang, in 2001. Childhood was spent among quiet streets and books, while school years cultivated curiosity about geography, nature, and distant places. In 2019, he enrolled at the fictional Qiyuan University to study spatial information, and began fictional graduate studies in 2023.\n\nToday, he explores connections between remote sensing, maps, and urban ecology, while enjoying hiking, photography, and recording ordinary moments. He sees growth not as a race, but as a lifelong process of understanding the world, learning about oneself, and adjusting direction.'),
      birth: bi('2001年（虚构）', '2001 (fictional)'),
      home: bi('浙江绍兴（虚构成长地点）', 'Shaoxing, Zhejiang (fictional background)'),
      education: bi('栖远大学（虚构院校）· 研究生', 'Qiyuan University (fictional) · Graduate student'),
      focus: bi('自然地理、遥感与城市生态', 'Physical geography, remote sensing & urban ecology'),
      interests: bi('徒步、阅读、摄影、手绘地图', 'Hiking, reading, photography & sketching maps'),
      motto: bi('不急于抵达，但不停止前行。', 'There is no rush to arrive, but keep moving.'),
      contact: bi('暂不公开 · 虚构个人档案', 'Not public · Fictional personal archive')
    },
    timeline: [
      {
        id: 't01', date: '2001—2006', category: 'child', photo: 0, image: '',
        title: bi('江南的小小世界', 'A little world in Jiangnan'),
        desc: bi('故事从绍兴一条安静的街巷开始。童年的林知行喜欢跟着家人散步，在雨后的石板路上观察水洼、落叶和来往的行人。那时还不懂什么是地图，但已经开始对周围的世界充满好奇。', 'The story begins on a quiet street in Shaoxing. As a child, Lin enjoyed walking with family, noticing puddles, fallen leaves, and passersby after the rain. He did not yet know what maps were, but curiosity about the world was already taking shape.')
      },
      {
        id: 't02', date: '2007—2013', category: 'child', photo: 0, image: '',
        title: bi('第一本地图册', 'My first atlas'),
        desc: bi('在虚构的云溪小学读书时，他第一次翻开世界地图册。书页上的海洋、山脉与陌生地名让他开始想象远方。课外时间喜欢阅读自然科学书籍，也尝试把上下学的路线画成自己的小地图。', 'At the fictional Yunxi Primary School, he opened his first world atlas. The oceans, mountains, and unfamiliar names on its pages made distant places feel imaginable. Outside class, he enjoyed science books and tried sketching the route between home and school.')
      },
      {
        id: 't03', date: '2013—2019', category: 'study', photo: 1, image: '',
        title: bi('少年时代的选择', 'Learning to choose'),
        desc: bi('在虚构的青栀中学，他开始独立安排学习时间，也经历过对未来方向的犹豫。地理课让山川、气候与城市不再只是书本里的概念。通过一次次练习、失败和复盘，他逐渐理解：真正重要的不是一时的成绩，而是持续学习的能力。', 'At the fictional Qingzhi Secondary School, he began managing his own study time and experienced uncertainty about the future. Geography lessons turned mountains, climate, and cities into more than textbook concepts. Through repeated practice, setbacks, and reflection, he learned that the ability to keep learning mattered more than any single result.')
      },
      {
        id: 't04', date: '2019—2023', category: 'study', photo: 1, image: '',
        title: bi('大学四年，第一次远行', 'University: the first long journey'),
        desc: bi('进入位于南京的虚构栖远大学后，他离开熟悉的生活环境，开始学习地理信息科学、遥感原理与空间数据分析。图书馆、实验室和校园里的长椅构成了大学四年的记忆。课程项目中的一张张地图，也让他第一次感受到科学工具能够帮助解释身边的环境变化。', 'After entering the fictional Qiyuan University in Nanjing, he left a familiar environment and began studying geographic information science, remote sensing, and spatial data analysis. Libraries, laboratories, and campus benches became the backdrop of those four years. Course maps showed him how scientific tools could help explain environmental changes close to home.')
      },
      {
        id: 't05', date: '2023—2024', category: 'research', photo: 2, image: '',
        title: bi('走进研究生阶段', 'Entering graduate studies'),
        desc: bi('研究生阶段的虚构故事从杭州开始。面对新的文献、分析任务和研究问题，他逐步学习数据预处理、研究设计与结果表达。科研没有想象中那样充满即时答案；很多时候，进步来自耐心核对、反复验证，以及对不确定性的诚实记录。', 'The fictional graduate chapter begins in Hangzhou. New literature, analysis tasks, and research questions led him toward data preprocessing, study design, and scientific communication. Research did not offer instant answers; progress often came from patient checking, repeated validation, and an honest record of uncertainty.')
      },
      {
        id: 't06', date: '2025', category: 'research', photo: 2, image: '',
        title: bi('第一次独立的野外观察', 'The first independent field observation'),
        desc: bi('一次虚构的西南地区学习实践，让他从屏幕上的图层走向真实地形。在成都近郊观察道路、植被和地表环境，在昆明记录山地景观差异时，他重新认识了尺度、位置和现场记录的重要性。这段经历提醒他：数据的背后，始终是具体的地方。', 'A fictional study trip to southwest China brought him from digital layers to the landscape itself. Observing roads, vegetation, and surface environments near Chengdu, and noting mountain landscapes in Kunming, renewed his appreciation for scale, location, and field notes. Behind each dataset, he learned, is a real place.')
      },
      {
        id: 't07', date: '2026', category: 'life', photo: 3, image: '',
        title: bi('在忙碌中整理自己', 'Finding balance in a busy life'),
        desc: bi('这一年，他开始把学习日志、阅读笔记、旅途照片与未完成的想法慢慢整理成档案。科研之外，也尝试保持规律作息、运动和独处的时间。个人网站的构想由此产生：不只是展示做过什么，更是记录自己如何一步步走到这里。', 'This year, he began organizing study logs, reading notes, travel photographs, and unfinished ideas into an archive. Beyond research, he made room for regular routines, exercise, and quiet time. The idea of a personal website emerged: not only to display achievements, but to document how he arrived at this point.')
      },
      {
        id: 't08', date: '2027 →', category: 'future', photo: 3, image: '',
        title: bi('未来仍在书写', 'The future is still being written'),
        desc: bi('未来，希望继续提升研究能力，完成具有实际问题意识的学术工作；同时保留对生活和自然的观察。计划走访更多城市、阅读更多不同领域的书，也希望在每一个阶段都留下可以回顾的真实记录。不必急着成为谁，但要始终往前走。', 'Looking ahead, he hopes to deepen his research skills and pursue work grounded in meaningful questions, while continuing to observe everyday life and nature. He plans to explore more cities, read beyond his discipline, and leave a record of each chapter. There is no rush to become someone else, only a reason to keep moving.')
      }
    ],
    gallery: [
      { id: 'g01', category: 'life', title: bi('故乡的石板路', 'The old streets of home'), desc: bi('2006年前后 · 虚构故事中的童年记忆。清晨的街道、灰色砖墙和屋檐下的微光，是林知行构想中的故乡印象。本图为原创生成式示意影像，不是真实童年照片。', 'Around 2006 · A fictional childhood memory. Quiet streets, gray brick walls, and light beneath the eaves suggest an imagined hometown. This generated illustration is not a real childhood photograph.'), photo: 0, image: '', date: '2006 · 虚构 / Fictional' },
      { id: 'g02', category: 'study', title: bi('图书馆的午后', 'An afternoon in the library'), desc: bi('2021年 · 虚构大学生活中的日常片段。书页、笔记与窗边的光，代表一段漫长而安静的学习时光。图片为生成式示意影像。', '2021 · An imaginary campus moment. Books, notes, and window light evoke the quiet years of study. This is a generated illustrative photograph.'), photo: 1, image: '', date: '2021 · 虚构 / Fictional' },
      { id: 'g03', category: 'research', title: bi('在地形与数据之间', 'Between landscape and data'), desc: bi('2025年 · 虚构野外实践主题。石块、野外记录本与山地景观表现对自然环境的观察兴趣，不代表真实采样、测量或科研成果。', '2025 · An illustrative fieldwork memory. Rocks, a field notebook, and mountains reflect an interest in observing nature, not actual sampling, measurement, or scientific results.'), photo: 2, image: '', date: '2025 · 虚构 / Fictional' },
      { id: 'g04', category: 'travel', title: bi('沿着山路去远方', 'Following the road into the distance'), desc: bi('2025年 · 虚构西南旅行主题。暮色中的山路提醒人们，成长并不总是直线，也包含绕行、停顿与重新出发。图片为生成式示意影像。', '2025 · An imagined journey through southwest China. A road at dusk reminds us that growth includes detours, pauses, and new beginnings. This is a generated illustration.'), photo: 3, image: '', date: '2025 · 虚构 / Fictional' }
    ],
    places: [
      { id: 'p01', title: bi('绍兴', 'Shaoxing'), desc: bi('2001—2019 · 虚构故事的起点。想象中的童年街巷、求学记忆和第一本地图册，都属于这个章节。', '2001–2019 · The fictional beginning. Imagined childhood streets, school years, and a first atlas belong to this chapter.'), date: '2001—2019', lat: 30.00, lon: 120.58, x: 83, y: 59 },
      { id: 'p02', title: bi('南京', 'Nanjing'), desc: bi('2019—2023 · 虚构本科求学地点。四年中从熟悉的家乡走向新的城市，学习独立生活与专业知识。', '2019–2023 · Fictional undergraduate years. Four imagined years away from home, learning independence and academic foundations.'), date: '2019—2023', lat: 32.06, lon: 118.80, x: 67, y: 28 },
      { id: 'p03', title: bi('杭州', 'Hangzhou'), desc: bi('2023—2026 · 虚构研究生阶段地点。围绕空间信息与自然环境展开学习，也记录城市中的书店、公园与散步路线。', '2023–2026 · A fictional graduate-study setting. Spatial information and natural environments frame the learning experience, alongside bookstores, parks, and walking routes.'), date: '2023—2026', lat: 30.27, lon: 120.15, x: 75, y: 43 },
      { id: 'p04', title: bi('成都', 'Chengdu'), desc: bi('2025年 · 虚构学习实践与旅行地点。观察城市边缘的空间变化，体会不同地区的生活节奏。', '2025 · An imagined study and travel destination. Observing changes at the urban edge and experiencing a different pace of life.'), date: '2025', lat: 30.57, lon: 104.07, x: 24, y: 42 },
      { id: 'p05', title: bi('昆明', 'Kunming'), desc: bi('2025年 · 虚构山地景观观察地点。以自然景观、地形差异与旅途记录为主题，不代表真实野外工作。', '2025 · An imaginary mountain-landscape observation destination. Its theme is natural scenery, topography, and travel notes, not actual fieldwork.'), date: '2025', lat: 25.04, lon: 102.68, x: 18, y: 75 }
    ],
    journal: [
      {
        id: 'j01', date: '2023-09-16', title: bi('离开熟悉的地方之后', 'After leaving a familiar place'),
        desc: bi('刚刚进入一个新的学习阶段时，总觉得一切都需要迅速适应。新的环境、陌生的课程以及重新建立的生活节奏，有时会让人怀疑自己是否已经做好准备。\n\n后来我发现，适应并不是突然发生的，而是在每天的小事里完成的：认真听一堂课，走完一段陌生的路，主动向别人请教一个问题。那些最不起眼的行动，慢慢积累成了对新生活的熟悉感。\n\n不必在第一天就找到所有答案。给自己一点时间，也给未来留一点空间。\n\n（虚构随笔，非网站所有者真实经历。）', 'Starting a new chapter can make everything feel urgent. A new environment, unfamiliar courses, and a changed daily rhythm can make us question whether we are ready.\n\nI eventually realized that adaptation does not happen all at once. It takes shape through small daily actions: attending a class with attention, walking an unfamiliar route, or asking someone a question. Those ordinary actions gradually make a new life feel familiar.\n\nThere is no need to find every answer on the first day. Give yourself time, and leave some room for the future.\n\n(Fictional journal entry, not an actual experience of the website owner.)')
      },
      {
        id: 'j02', date: '2024-04-21', title: bi('科研教会我的第一件事', 'The first lesson research taught me'),
        desc: bi('科研最初吸引我的，是通过数据理解世界的可能性。但真正开始学习之后，才发现研究的价值并不取决于图表有多漂亮，而在于问题是否清楚、证据是否充分、推断是否经得起检验。\n\n一次分析结果没有符合预期，未必意味着失败。它也可能说明原来的问题设置不够严谨，数据存在局限，或需要考虑不同的解释。与其急于寻找支持自己想法的结果，不如认真记录每一步，允许结论暂时不确定。\n\n这也是我希望长期保留的习惯：以好奇心提出问题，以谨慎态度面对证据。\n\n（虚构学习感悟，非真实科研记录。）', 'What first drew me to research was the possibility of understanding the world through data. As I learned more, I realized that the value of research is not determined by attractive charts, but by clear questions, sufficient evidence, and inferences that can withstand scrutiny.\n\nAn analysis that does not match expectations is not necessarily a failure. It may reveal a poorly framed question, limited data, or alternative explanations. Rather than looking for results that support an idea, it is better to document each step and allow conclusions to remain uncertain.\n\nThat is a habit I hope to keep: curiosity when asking questions, and caution when interpreting evidence.\n\n(Fictional learning reflection, not an actual research record.)')
      },
      {
        id: 'j03', date: '2025-07-08', title: bi('把地图带到现实中', 'Bringing maps into the real world'),
        desc: bi('在电脑屏幕上，地图可以被缩放、分层和重新着色；而走在真实道路上，距离、高差、植被和建筑所带来的感受却无法被完全压缩进一个数据表。\n\n这让我开始珍惜现场观察与文字笔记。即使只是记录天气、道路状况和方向，也能够为后续理解数据提供必要的背景。地图并不是现实本身，而是人们从特定角度认识现实后作出的表达。\n\n旅行也是如此。记住一个地方，不只是记住它的坐标，更是记住在那里的观察与感受。\n\n（虚构旅行与学习随笔。）', 'On a computer screen, maps can be zoomed, layered, and colored again. On an actual road, however, distance, elevation, vegetation, and buildings create experiences that cannot be fully compressed into a table.\n\nThis made me value field observations and written notes. Even recording weather, road conditions, and direction can provide essential context for understanding data later. A map is not reality itself, but an expression of reality from a particular perspective.\n\nTravel is similar: remembering a place means remembering not only its coordinates but also what was observed and felt there.\n\n(Fictional travel and learning reflection.)')
      },
      {
        id: 'j04', date: '2026-12-20', title: bi('给未来的自己留一封信', 'A letter to my future self'),
        desc: bi('如果几年后再打开这个网站，希望那时的自己能够看到的不仅是完成的任务和到过的城市，还有曾经认真对待生活的痕迹。\n\n这一阶段还有许多尚未完成的目标，也会有迷茫和疲惫的时候。但我愿意相信，能够持续学习、保持善意并及时修正方向，本身就是值得珍惜的成长。\n\n愿未来的你仍然爱读书、爱观察，愿你在做自己喜欢的事情时，依旧保持最初那一点好奇。\n\n（虚构书信，并非网站所有者自述。）', 'If I were to reopen this website several years from now, I hope I would find not only completed tasks and visited cities, but also evidence that I once took everyday life seriously.\n\nThere are still unfinished goals and moments of confusion or fatigue. Yet continuing to learn, treating others with kindness, and adjusting my direction when needed are themselves forms of growth worth preserving.\n\nMay my future self still enjoy reading and observing, and retain that first spark of curiosity while doing meaningful work.\n\n(Fictional letter, not a personal statement by the website owner.)')
      }
    ],
    research: [
      { id: 'r01', type: 'DIRECTION', title: bi('城市绿地格局与热环境响应', 'Urban green-space patterns and thermal environments'), desc: bi('虚构研究方向：尝试理解城市植被覆盖及空间布局与地表热环境之间的关联。拟采用遥感影像、土地覆盖分类与空间统计方法构建研究框架。仅为展示用研究构想，未开展实际实验或报告结论。', 'Fictional research direction: exploring possible relationships between urban vegetation patterns and surface thermal environments. The illustrative framework involves remote sensing, land-cover classification, and spatial statistics. No actual experiment or finding is claimed.'), date: '2024—2026 · 虚构', link: '' },
      { id: 'r02', type: 'PROJECT', title: bi('多时相遥感影像的地表覆盖变化识别', 'Land-cover change detection using multitemporal imagery'), desc: bi('虚构课程项目：围绕影像预处理、分类、变化识别和精度评价设计学习流程。页面不提供模拟精度、面积、样本数量等未经验证的数据，也不声称形成正式科研成果。', 'Fictional course project: a learning workflow covering imagery preprocessing, classification, change detection, and accuracy assessment. No fabricated accuracy, area, sample counts, or formal research output is provided.'), date: '2023—2024 · 虚构', link: '' },
      { id: 'r03', type: 'PORTFOLIO', title: bi('地图叙事与空间数据可视化', 'Map storytelling and spatial data visualization'), desc: bi('虚构实践方向：设计地图时间轴、环境信息展示与研究过程图，探索如何清晰表达空间关系和研究逻辑。可作为未来真实作品集的栏目结构参考。', 'Fictional practice area: designing map timelines, environmental information displays, and research-process diagrams to explore clear communication of spatial relationships and research logic. This is a structure for a future real portfolio.'), date: '2025 · 虚构', link: '' },
      { id: 'r04', type: 'PUBLICATION', title: bi('论文、报告与学术交流档案', 'Publications, reports and academic exchange'), desc: bi('预留成果展示栏目。当前不存在可核验的虚构人物论文、期刊记录或 DOI，因此不列出任何虚假文献。正式上线时请替换为真实论文题名、作者、发表年份、期刊及可核验链接。', 'Reserved for verified academic work. There are no verifiable papers, journal records, or DOIs for this fictional character, so no fabricated references are listed. Replace this entry with real titles, authors, publication years, journals, and verified links before publishing.'), date: '待填充真实成果 / TBD', link: '' }
    ],
    video: {
      title: bi('在时间中前行 · 人生片段', 'Moving through time · Life in moments'),
      desc: bi('这段原创静音示例短片以虚构成长故事为线索，从故乡街巷、图书馆到野外观察和远行。全部影像均为生成式展示素材，并非真实人物的生活纪录。后续可替换为个人真实视频。', 'An original silent sample film follows a fictional life story through old streets, libraries, field observations, and distant roads. All imagery is illustrative and generated, not a documentary of a real person. Replace it with your own video later.'),
      url: 'assets/demo.webm'
    },
    messages: [
      { id: 'm01', name: '远方的读者（虚构留言）', nameEn: 'A reader from afar (fictional)', date: '2026-12-21', message: '喜欢这份把日常生活和成长经历认真记录下来的方式。愿每一次出发，都能遇见更丰富的世界。\n— 虚构示例，并非真实访客提交。', messageEn: 'I enjoy the care with which these ordinary moments and memories are preserved. May each departure lead to a richer world.\n— Fictional example; not submitted by a real visitor.' },
      { id: 'm02', name: '同行者（虚构留言）', nameEn: 'A fellow traveler (fictional)', date: '2026-12-23', message: '科研之外保持对生活的热爱，很有意义。期待未来的旅程与新的记录。\n— 虚构示例，并非真实访客提交。', messageEn: 'It is meaningful to maintain curiosity about life beyond research. Looking forward to future journeys and new memories.\n— Fictional example; not submitted by a real visitor.' }
    ]
  };
})();
