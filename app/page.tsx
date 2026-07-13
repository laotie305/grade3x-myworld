"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  BookOpen,
  Compass,
  Map,
  MessageSquare,
  ArrowRight,
  RotateCcw,
  Heart,
  Volume2,
  VolumeX,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Flame,
  Trophy,
  Info,
  HelpCircle,
  Send,
  Pickaxe,
  TreePine,
  Boxes,
  Layers,
  ChevronRight,
  BookOpenCheck,
  AlertCircle
} from "lucide-react";

// Types for Quiz Questions
interface Question {
  id: number;
  text: string;
  options: {
    key: "A" | "B" | "C" | "D";
    text: string;
    item: string; // Minecraft item description
  }[];
  answer: "A" | "B" | "C" | "D";
  explanation: string;
}

interface DifficultyData {
  title: string;
  subtitle: string;
  color: string; // Tailwind hex or class
  bgClass: string;
  borderClass: string;
  textClass: string;
  icon: string;
  badgeName: string;
  questions: Question[];
}

export default function MinecraftChineseAtlas() {
  // Sound toggle
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Sound generator using Web Audio API (retro 8-bit chip synthesizers)
  const playSound = useCallback((type: 'correct' | 'incorrect' | 'victory' | 'click' | 'achievement' | 'level_select') => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;

      if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.08);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } 
      else if (type === 'level_select') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554, now + 0.06);
        osc.frequency.setValueAtTime(659, now + 0.12);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
      else if (type === 'correct') {
        // Minecraft XP orb ding: high pitch clear bell sound
        const notes = [659.25, 880.00, 1318.51]; // E5, A5, E6
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.18, now + idx * 0.07 + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.14);
          
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.15);
        });
      } 
      else if (type === 'incorrect') {
        // Classic Villager 'Hrr' mumble sound
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        
        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        
        osc1.frequency.setValueAtTime(140, now);
        osc1.frequency.linearRampToValueAtTime(110, now + 0.25);
        
        osc2.frequency.setValueAtTime(143, now);
        osc2.frequency.linearRampToValueAtTime(113, now + 0.25);
        
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
        
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.28);
        osc2.stop(now + 0.28);
      } 
      else if (type === 'victory') {
        // High upbeat blocky fanfare
        const melody = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1318.51]; // C5 to E6 arpeggio
        melody.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.09);
          
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.09 + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.22);
          
          osc.start(now + idx * 0.09);
          osc.stop(now + idx * 0.09 + 0.24);
        });
      } 
      else if (type === 'achievement') {
        // Dramatic level completed chime
        const chords = [
          [261.63, 329.63, 392.00], // C major
          [349.23, 440.00, 523.25], // F major
          [392.00, 493.88, 587.33], // G major
          [523.25, 659.25, 783.99]  // C major octave
        ];
        chords.forEach((chord, chordIdx) => {
          chord.forEach((freq) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + chordIdx * 0.18);
            
            gain.gain.setValueAtTime(0, now + chordIdx * 0.18);
            gain.gain.linearRampToValueAtTime(0.12, now + chordIdx * 0.18 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + chordIdx * 0.18 + 0.28);
            
            osc.start(now + chordIdx * 0.18);
            osc.stop(now + chordIdx * 0.18 + 0.3);
          });
        });
      }
    } catch (error) {
      console.warn("Audio Context audio playback failed:", error);
    }
  }, [soundEnabled]);

  // Firebase / Quiz Questions DB (Primary PEP 3rd Grade 1st Semester syllabus)
  const quizDb: Record<string, DifficultyData> = {
    simple: {
      title: "简单模式",
      subtitle: "词语矿场搭配赛",
      color: "#5c8e32",
      bgClass: "bg-[#253e16]",
      borderClass: "border-[#5c8e32]",
      textClass: "text-[#a3e635]",
      icon: "🟩",
      badgeName: "青草方块勋章",
      questions: [
        {
          id: 1,
          text: "三年级上册语文《金色的草地》中，“雨后，大地上湿漉漉的”。句中的【湿漉漉】属于什么叠词形式？",
          options: [
            { key: "A", text: "ABB 形式", item: "苹果 🍎" },
            { key: "B", text: "AABB 形式", item: "金苹果 🍏" },
            { key: "C", text: "ABAC 形式", item: "钻石 💎" },
            { key: "D", text: "AABC 形式", item: "绿宝石 🟩" }
          ],
          answer: "A",
          explanation: "“湿漉漉”是一个典型的【ABB形式】词语。前一字为单字，后两字是相同的叠字，能极大地增强句子的描绘色彩。类似的还有：懒洋洋、兴冲冲。"
        },
        {
          id: 2,
          text: "在课文《美丽的小兴安岭》中，“秋风一吹，落叶把森林封得【严严实实】”。请问该词属于哪种重叠形式？",
          options: [
            { key: "A", text: "ABB 形式", item: "面包 🍞" },
            { key: "B", text: "AABB 形式", item: "铁剑 🗡️" },
            { key: "C", text: "ABAC 形式", item: "熔岩桶 🪣" },
            { key: "D", text: "AABC 形式", item: "蛋糕 🎂" }
          ],
          answer: "B",
          explanation: "“严严实实”属于【AABB形式】叠词。前两个字和后两个字分别相同，表示程度深或动作反复。其他例子：舒舒服服、高高兴兴、开开心心。"
        },
        {
          id: 3,
          text: "小鱼在水底【自由自在】地游着，这个词在《我的世界》中也用来形容在创造模式飞翔。它是什么词语格式？",
          options: [
            { key: "A", text: "AABB 形式", item: "火把 🕯️" },
            { key: "B", text: "AABC 形式", item: "末影之眼 👁️" },
            { key: "C", text: "ABAC 形式", item: "黄金镐 ⛏️" },
            { key: "D", text: "ABB 形式", item: "曲奇饼 🍪" }
          ],
          answer: "C",
          explanation: "“自由自在”属于【ABAC形式】词语。第一和第三个字（自、自）相同，第二和第四个字不同。类似的词还有：百发百中、自言自语、人山人海。"
        }
      ]
    },
    normal: {
      title: "一般模式",
      subtitle: "修辞森林探索赛",
      color: "#eab308",
      bgClass: "bg-[#42330a]",
      borderClass: "border-[#eab308]",
      textClass: "text-[#fde047]",
      icon: "🟨",
      badgeName: "黄金矿石勋章",
      questions: [
        {
          id: 1,
          text: "“秋天的雨，是一把钥匙。它带着清凉和温柔，悄悄地把秋天的大门打开了。”这句经典课文主要运用了什么修辞手法？",
          options: [
            { key: "A", text: "比喻 （把秋天的雨比作钥匙）", item: "熟猪排 🥩" },
            { key: "B", text: "排比 （多句并列结构相同）", item: "熟牛肉 🍖" },
            { key: "C", text: "夸张 （故意言过其实）", item: "马鞍 🏇" },
            { key: "D", text: "反问 （明知故问增强语气）", item: "指南针 🧭" }
          ],
          answer: "A",
          explanation: "《秋天的雨》中首句“秋天的雨，是一把钥匙。”将秋雨比作钥匙，属于【比喻】。它能够化无形为有形，生动传神。"
        },
        {
          id: 2,
          text: "“美丽的菊花在秋雨里频频点头，向我们展示灿烂的笑容。”这句话赋予了菊花人的姿态和神情，运用了什么手法？",
          options: [
            { key: "A", text: "排比", item: "橡木木板 🪵" },
            { key: "B", text: "拟人", item: "红石粉 🔴" },
            { key: "C", text: "比喻", item: "烈焰棒 🔥" },
            { key: "D", text: "设问", item: "不死图腾 🌟" }
          ],
          answer: "B",
          explanation: "“频频点头”和“展示笑容”是人特有的动作和表情。课文将无生命或非人类的“菊花”当作人来写，这属于【拟人】修辞手法。"
        },
        {
          id: 3,
          text: "“有的小鱼在吐泡泡，有的小鱼在捉迷藏，有的小鱼在海底懒洋洋地睡觉。” 这句话运用了什么修辞手法？",
          options: [
            { key: "A", text: "比喻", item: "钓鱼竿 🎣" },
            { key: "B", text: "拟人", item: "海绵 🧽" },
            { key: "C", text: "排比", item: "三叉戟 🔱" },
            { key: "D", text: "反问", item: "河豚 🐡" }
          ],
          answer: "C",
          explanation: "这句话使用三个连续的、结构完全相同的“有的小鱼在……”句式排成一串，用语意相联、语气一致的词组排列开来，是标准的【排比】修辞。"
        }
      ]
    },
    difficult: {
      title: "难度模式",
      subtitle: "标点溶洞矿道战",
      color: "#2ebac6",
      bgClass: "bg-[#103b41]",
      borderClass: "border-[#2ebac6]",
      textClass: "text-[#22d3ee]",
      icon: "🟦",
      badgeName: "钻石矿石勋章",
      questions: [
        {
          id: 1,
          text: "当“说话的人/提示语”放在对话的【中间】时，后面应该用什么标点？（三年级重要考点：直引分段格式）",
          options: [
            { key: "A", text: "逗号 ( ，)", item: "钻石胸甲 👕" },
            { key: "B", text: "冒号 ( ：“ )", item: "钻石镐 ⛏️" },
            { key: "C", text: "分号 ( ；)", item: "红石重复器 🔁" },
            { key: "D", text: "感叹号 ( ！) ", item: "附魔金苹果 🍎" }
          ],
          answer: "A",
          explanation: "当提示语在中间，如：【“今天天气真好，”她高兴地说，“我们要出去玩。”】，说的人在中间，名字后面应该使用【逗号】，且前后两段话分别使用双引号。"
        },
        {
          id: 2,
          text: "请找出下列选项中，提示语放在【后面】且标点符号使用完全正确的一项：",
          options: [
            { key: "A", text: "“我一定会回来的！”灰太狼大声喊道：", item: "下界之星 ✨" },
            { key: "B", text: "“我一定会回来的！”灰太狼大声喊道。", item: "青金石 💎" },
            { key: "C", text: "“我一定会回来的！”灰太狼大声喊道，", item: "黑曜石 🧱" },
            { key: "D", text: "我一定会回来的！灰太狼大声喊道：", item: "打火石 🔥" }
          ],
          answer: "B",
          explanation: "提示语在后面时，话语说完直接加双引号，而“某某大声喊道”的末尾必须直接用【句号】，绝对不能用冒号、逗号或不加标点。"
        },
        {
          id: 3,
          text: "“妈妈说今晚吃烤马铃薯。”这句话如果转为直接对话（提示语在前面），下面哪个标点符合中国标点标准规范？",
          options: [
            { key: "A", text: "妈妈说，“今晚吃烤马铃薯。”", item: "烤马铃薯 🥔" },
            { key: "B", text: "妈妈说：“今晚吃烤马铃薯！”", item: "熔炉 🔥" },
            { key: "C", text: "妈妈说：“今晚吃烤马铃薯。”", item: "熟兔肉 🐇" },
            { key: "D", text: "“今晚吃烤马铃薯。” 妈妈说：", item: "金萝卜 🥕" }
          ],
          answer: "C",
          explanation: "提示语在前面时，说话人名字后接【冒号（：）】，然后用【双引号（“”）】把说话的内容括起来。所以答案是 C。"
        }
      ]
    },
    ultimate: {
      title: "究极模式",
      subtitle: "阅读遗迹终极战",
      color: "#a855f7",
      bgClass: "bg-[#3b1c5a]",
      borderClass: "border-[#a855f7]",
      textClass: "text-[#d8b4fe]",
      icon: "👿",
      badgeName: "下界合金勋章",
      questions: [
        {
          id: 1,
          text: "在课文《总也倒不了的老屋》中，老屋每次要倒下时都被打断。老屋最后是因为答应了谁的请求，而站在原地一直听它讲故事到永远？",
          options: [
            { key: "A", text: "勤劳的蜘蛛 （让它在屋檐织网抓虫）", item: "蜘蛛网 🕸️" },
            { key: "B", text: "避雨的小猫 （让它有个干燥的地方睡觉）", item: "牛奶桶 🥛" },
            { key: "C", text: "孵蛋的老母鸡 （让它有个安全生蛋的环境）", item: "鸡蛋 🥚" },
            { key: "D", text: "寻找迷路伙伴的小狗", item: "骨头 🦴" }
          ],
          answer: "A",
          explanation: "老屋最终答应了小蜘蛛的请求，让小蜘蛛在门板上织网。小蜘蛛吃着小虫还给老屋讲故事，老屋说‘那我就再站一会儿’，一直听下去。所以是蜘蛛。"
        },
        {
          id: 2,
          text: "在小学三年级阅读法中，我们可以运用“预测”法边读边猜接下来的情节。关于“预测”，下列哪句话是**错误**的？",
          options: [
            { key: "A", text: "预测可以根据书名、封面、插图等寻找线索", item: "附魔书 📖" },
            { key: "B", text: "预测可以脱离课文，凭空胡乱捏造，越离谱越好", item: "纸 📄" },
            { key: "C", text: "生活常识和阅读经验是帮助我们预测的重要依据", item: "地图 🗺️" },
            { key: "D", text: "预测并不是一成不变的，随着阅读的深入，我们需要不断修正原本的猜测", item: "羽毛笔 🖋️" }
          ],
          answer: "B",
          explanation: "预测绝对不能脱离课文去凭空胡乱编造！好的预测必须是有理有据的，应当依靠题目、插图、上文的情节逻辑以及个人的生活常识和阅读经验来进行推断。"
        },
        {
          id: 3,
          text: "课文《富饶的西沙群岛》中，第一段写到：“西沙群岛是个美丽、富饶的地方。”这句话在全篇中起到了什么作用？",
          options: [
            { key: "A", text: "它是一个比喻句，增加了文学美感", item: "金锭 🪙" },
            { key: "B", text: "它起到了承上启下的过渡作用", item: "铁轨 🛤️" },
            { key: "C", text: "它是本篇课文的【中心句】，总领全篇", item: "信标 🗼" },
            { key: "D", text: "它是一个设问句，引起读者思考", item: "书架 📚" }
          ],
          answer: "C",
          explanation: "“西沙群岛是个美丽、富饶的地方”是整篇文章的【中心句】。课文接下来的段落（写海水、海底生物、海岛上的鸟）全部都是围绕着“美丽”和“富饶”展开叙述的。"
        }
      ]
    }
  };

  // State managers
  const [activeTab, setActiveTab] = useState<"poster" | "quiz" | "assistant">("poster");
  const [activeZone, setActiveZone] = useState<"mine" | "forest" | "cave" | "ruins">("mine");
  const [activeDifficulty, setActiveDifficulty] = useState<"simple" | "normal" | "difficult" | "ultimate">("simple");

  // Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizStatus, setQuizStatus] = useState<"answering" | "feedback" | "failed" | "completed">("answering");
  const [selectedKey, setSelectedKey] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [passedDifficulties, setPassedDifficulties] = useState<string[]>([]);

  // Sound effect controller state
  const [shakeScreen, setShakeScreen] = useState(false);

  // Firework Canvas reference and loop variables
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showVictoryBanner, setShowVictoryBanner] = useState(false);
  const [victoryBadge, setVictoryBadge] = useState("");

  // AI Assistant section state
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string>("");
  const [assistantLogs, setAssistantLogs] = useState<Array<{ role: 'user' | 'assistant' | 'system', text: string }>>([
    { role: 'assistant', text: "你好，冒险家！我是你的史蒂夫语文助教。在我的世界大地图里，语文知识就像埋藏在地底的红石和钻石。快问我吧，比如：“用苦力怕来打个拟人的比方！”或者“帮我背诵三年级上册修辞秘籍”。" }
  ]);

  // Handle firework rendering
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;
      decay: number;
    }> = [];

    const colors = [
      "#4dedf4", // diamond cyan
      "#a855f7", // nether portal purple
      "#5c8e32", // grass green
      "#ff2200", // redstone red
      "#fdb813", // gold yellow
      "#ffffff", // white spark
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const updateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // gravity
        p.alpha -= p.decay;

        // Render as square "blocks" to match Minecraft theme!
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);

        if (p.alpha <= 0) {
          particles.splice(idx, 1);
        }
      });
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(updateParticles);
    };

    updateParticles();

    // Spawn function attached to window for easy trigger
    (window as any).spawnFirework = (x: number, y: number) => {
      const particleCount = 60 + Math.floor(Math.random() * 40);
      const fireworkColor = colors[Math.floor(Math.random() * colors.length)];
      
      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 8;
        particles.push({
          x: x,
          y: y,
          size: 4 + Math.floor(Math.random() * 6), // Block size
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          color: Math.random() > 0.2 ? fireworkColor : "#ffffff",
          alpha: 1.0,
          decay: 0.01 + Math.random() * 0.015
        });
      }
    };

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Trigger multiple fireworks
  const triggerCelebration = useCallback(() => {
    playSound('victory');
    playSound('achievement');
    
    // Spawn several fireworks across the screen
    const width = window.innerWidth;
    const height = window.innerHeight;

    let count = 0;
    const interval = setInterval(() => {
      if (count >= 8) {
        clearInterval(interval);
        return;
      }
      const x = width * 0.2 + Math.random() * (width * 0.6);
      const y = height * 0.2 + Math.random() * (height * 0.4);
      if ((window as any).spawnFirework) {
        (window as any).spawnFirework(x, y);
      }
      count++;
    }, 280);
  }, [playSound]);

  // Pre-configured questions handler for AI Assistant when key is missing or for standard requests
  const getPreConfiguredResponse = (input: string) => {
    const text = input.trim();
    if (text.includes("苦力怕") || text.includes("拟人")) {
      return `### 🟢 【史蒂夫名师解答：苦力怕拟人比喻】
      
在我们的《我的世界》中，**苦力怕 (Creeper)** 总是悄无声息地走过来，然后“嘶嘶”作响发生爆炸。如果我们用**小学三年级语文**所学的【拟人】和【比喻】修辞手法来描写它，可以这样写：

#### 🎨 拟人手法示范：
> **“苦力怕穿着一件绿色的迷彩大衣，迈着悄悄的步子在大草原上散步，一看到史蒂夫，它就高兴地发出‘嘶嘶’的欢呼声，激动得整张脸都涨红了，最后给自己燃放了一个超级热烈的爆炸烟花。”**
>
> *【解析】*：这里把苦力怕写成会“穿大衣”、“散步”、“欢呼”、“激动”的生命体，赋予它人类的行为和情感，让这个怪物瞬间充满了童话般的趣味。

#### 🎨 比喻手法示范：
> **“苦力怕的爆炸，就像一朵在大地上突然绽放的黑色郁金香，瞬间在地面留下了一个圆圆的土坑。”**
>
> *【解析】*：把苦力怕的“爆炸”比作“黑色郁金香”，把坚硬的地表大坑比作花朵雕刻，化恐怖为生动。

---
💡 **小技巧**：三年级的小朋友们，拟人手法的核心是：**把物当人写，加上表情和动作，句子就会有活力哦！**`;
    }

    if (text.includes("附加") || text.includes("难题") || text.includes("出题") || text.includes("题目")) {
      return `### 💀 【agnes-2.0-flash 实时提炼：终极附加题】
      
恭喜你触发了隐藏的语文黑石遗迹！史蒂夫为你准备了一道**小学三年级语文期末综合预测附加题**。请用你黑曜石般的智慧作答：

#### 📜 题目阅读：
> “秋天的小兴安岭是一座巨大的宝库。落叶像金色的蝴蝶在林间起舞，松柏依然苍翠地站立着。榛子、山葡萄、蘑菇在灌木丛里**挤来挤去**，争着让人们去采摘呢。”

#### ❓ 提问：
1. 划线的词语“**挤来挤去**”属于什么词语格式？它和下列哪个词格式相同？
   - A. 自由自在 (ABAC)
   - B. 严严实实 (AABB)
   - C. 源源不断 (AABC)
2. “榛子、山葡萄争着让人们去采摘” 运用了什么修辞手法？
3. 如果把这段话里的“落叶在林间飞舞”改成比喻句，应该怎么改？

---
*【答案与解析解析】*：
1. **A**。“挤来挤去”是经典的【ABAC形式】叠词，表示往返或状态。
2. 运用了**拟人**手法，果实“争着”让人采摘，是人特有的竞争心理。
3. 比喻句：“落叶像一只只金色的蝴蝶，在林间翩翩起舞。”（把落叶比作蝴蝶）`;
    }

    if (text.includes("词") || text.includes("ABB") || text.includes("AABB") || text.includes("词汇") || text.includes("总结")) {
      return `### 📦 【史蒂夫的藏宝箱：三年级上册重点词汇大盘点】

小朋友，史蒂夫在语文矿洞里为你开采了**三年级上册人教版**所有高频考点叠词，赶紧放进你的背包（Inventory）吧！

#### 🟩 1. 亮晶晶的【ABB形式】（形容颜色/状态，常作定语和补语）
*   **湿漉漉**（《金色的草地》）：雨后土地的湿润。
*   **懒洋洋**（《美丽的小兴安岭》）：冬天的狗熊在洞里。
*   **兴冲冲**：小鸟在枝头欢唱。
*   **圆溜溜**：熟透了的红枣。
*   **红彤彤**：天边的晚霞。
*   **亮晶晶**：钻石般闪烁的露珠。

#### 🟨 2. 稳固的【AABB形式】（表示程度深、结构对称美）
*   **严严实实**（《美丽的小兴安岭》）：落叶封住了森林。
*   **舒舒服服**：秋天大风刮过，树叶躺在地上睡觉。
*   **规规矩矩**：小朋友们坐在教室。
*   **开开心心**：草地上玩耍的儿童。
*   **干干净净**：打扫过后的村庄。

#### 🟦 3. 自由的【ABAC形式】
*   **自由自在**：小鱼在西沙群岛清澈的海水里。
*   **百发百中**：猎人英勇百倍。
*   **自言自语**：小蜘蛛在老屋前自语。
*   **游来游去**：海洋中的成群鱼儿。

---
💡 **助记口诀**：叠词唱歌真好听，ABB尾音长，AABB对称美，ABAC变花样！考试填空必拿满分！`;
    }

    return `### 📚 【史蒂夫的红石语文课堂】
    
你输入的请求是：**“${text}”**

我们的小学三年级上册人教版语文非常注重字词的积累（ABB/AABB）、句子魔力（比喻/拟人/排比）、规范说话（冒号和双引号的运用）以及阅读技巧（寻找文中的中心句、合理的预测结局）。

#### 💡 为你拓展的语文核心考点：
1. **修辞妙用**：比喻就像附魔书，让句子更有威力。例如：“雨落下来像落地的水晶碎片。”
2. **直引规范**：说话者在中间时：**“我们要去挖矿，”史蒂夫说，“请带好火把。”**（注意“说”字后面是逗号哦！）
3. **寻找中心**：读文章，先看段落第一句。很多时候它就是“中心句”（总起句）。

---
💡 *提示：要调用真正的 \`agnes-2.0-flash\` 大模型实时回答您的个性化提问，请在服务器的 \`.env\` 文件中配置好 \`AGNES_API_KEY\`。当前史蒂夫正在使用内置的【本地语文百科芯片】为您精准答疑！*`;
  }

  // Handle Ask AI submit
  const handleAiSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!aiInput.trim()) return;

    playSound('click');
    const userMessage = aiInput;
    setAiInput("");
    setAiLoading(true);

    // Append user log
    const updatedLogs = [...assistantLogs, { role: 'user' as const, text: userMessage }];
    setAssistantLogs(updatedLogs);

    try {
      const response = await fetch("/api/agnes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: userMessage,
          systemPrompt: `你是一个融合了《我的世界》(Minecraft) 像素风格的超级三年级语文助教，拥有极其深厚的教育背景。
          你专门为小学三年级学生科普人教版语文课知识点，语气幽默风趣。
          你会使用我的世界中的矿物等级（木头、铁、金、钻石、下界合金）来比喻题目难度或知识等级。
          你说话极其注意严谨性，绝对不出现任何错别字，用中文作答，排版多用 Markdown 的标题、列表和加粗。`
        })
      });

      const resData = await response.json();
      
      if (resData.success && resData.text) {
        setAssistantLogs(prev => [...prev, { role: 'assistant', text: resData.text }]);
      } else {
        // Fallback to beautiful local responsive system if API key missing
        const fallbackAnswer = getPreConfiguredResponse(userMessage);
        // Delay a bit to simulate smelting/mining feel
        setTimeout(() => {
          setAssistantLogs(prev => [...prev, { role: 'assistant', text: fallbackAnswer }]);
          setAiLoading(false);
        }, 1200);
        return;
      }
    } catch (err) {
      console.error(err);
      const fallbackAnswer = getPreConfiguredResponse(userMessage);
      setAssistantLogs(prev => [...prev, { role: 'assistant', text: fallbackAnswer }]);
    }
    setAiLoading(false);
  };

  // Start quiz handler
  const startQuiz = (difficulty: "simple" | "normal" | "difficult" | "ultimate") => {
    playSound('level_select');
    setActiveDifficulty(difficulty);
    setQuizStarted(true);
    setCurrentQuestionIdx(0);
    setHearts(5);
    setQuizScore(0);
    setQuizAnswers([]);
    setQuizStatus("answering");
    setSelectedKey(null);
    setIsCorrect(null);
    setShowVictoryBanner(false);
  };

  // Select Answer Handler
  const handleSelectAnswer = (key: "A" | "B" | "C" | "D") => {
    if (quizStatus !== "answering") return;
    playSound('click');
    setSelectedKey(key);
    
    const activeQuestions = quizDb[activeDifficulty].questions;
    const currentQuestion = activeQuestions[currentQuestionIdx];
    const correct = key === currentQuestion.answer;
    setIsCorrect(correct);
    
    if (correct) {
      playSound('correct');
      setQuizScore(prev => prev + 1);
    } else {
      playSound('incorrect');
      setHearts(prev => Math.max(0, prev - 1));
      setShakeScreen(true);
      setTimeout(() => setShakeScreen(false), 500);
    }
    
    setQuizStatus("feedback");
  };

  // Next Question Handler
  const handleNextQuestion = () => {
    playSound('click');
    const activeQuestions = quizDb[activeDifficulty].questions;
    
    if (hearts <= 0) {
      setQuizStatus("failed");
      return;
    }

    if (currentQuestionIdx + 1 < activeQuestions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedKey(null);
      setIsCorrect(null);
      setQuizStatus("answering");
    } else {
      // Completed difficulty
      const finalHearts = hearts;
      const finalScore = quizScore + (isCorrect ? 1 : 0); // adjust if score update was laggy
      
      if (hearts > 0) {
        // If they got all questions correct
        const totalQ = activeQuestions.length;
        const correctCount = quizScore;
        
        // Mark as passed
        if (!passedDifficulties.includes(activeDifficulty)) {
          setPassedDifficulties(prev => [...prev, activeDifficulty]);
        }
        
        setQuizStatus("completed");
        
        // Trigger pixel firework celebration if all correct!
        triggerCelebration();
        setVictoryBadge(quizDb[activeDifficulty].badgeName);
        setShowVictoryBanner(true);
      } else {
        setQuizStatus("failed");
      }
    }
  };

  return (
    <main className="relative min-h-screen pb-16 overflow-x-hidden text-gray-200">
      
      {/* BACKGROUND PIXEL GRID DECORATION */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(#1c1c1f_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

      {/* FIREWORKS CANVAS */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-50 pointer-events-none"
        id="firework_canvas"
      />

      {/* SHAKE WRAPPER FOR INCORRECT ANSWERS */}
      <div className={`transition-transform duration-100 ${shakeScreen ? "animate-bounce scale-[1.01]" : ""}`}>
        
        {/* TOP STATUS NAVIGATION BAR */}
        <header className="sticky top-0 z-40 bg-[#16161a]/95 border-b-4 border-[#3a3a42] backdrop-blur-md">
          <div className="max-w-6xl px-4 py-3 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Minecraft Style Logo Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#5c8e32] border-2 border-[#7eb942] rounded-md shadow-[inset_0_-4px_0_#476d27] flex items-center justify-center font-mono text-xl font-bold text-white">
                册
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight font-mono text-white flex items-center gap-2">
                  <span className="bg-gradient-to-r from-[#7eb942] via-[#fdb813] to-[#4dedf4] bg-clip-text text-transparent">
                    我的世界语文图鉴
                  </span>
                  <span className="text-xs px-2 py-0.5 bg-[#4a4a55] border border-gray-600 text-yellow-400 font-normal rounded font-sans">
                    人教版·三年级上
                  </span>
                </h1>
                <p className="text-xs text-gray-400">
                  用【现代图鉴风】开采三年级上册语文核心矿藏 🗺️
                </p>
              </div>
            </div>

            {/* Navigation & Controls */}
            <div className="flex items-center gap-3 flex-wrap">
              <nav className="flex bg-[#232329] p-1 border-2 border-[#41414a] rounded">
                <button
                  onClick={() => { playSound('click'); setActiveTab("poster"); }}
                  className={`px-3 py-1.5 text-xs font-bold transition-all rounded flex items-center gap-1.5 ${
                    activeTab === "poster"
                      ? "bg-[#5c8e32] text-white shadow-[0_2px_0_#3f6620]"
                      : "text-gray-400 hover:text-white hover:bg-gray-800"
                  }`}
                  id="nav_poster"
                >
                  <Map className="w-3.5 h-3.5" />
                  知识图鉴海报
                </button>
                <button
                  onClick={() => { playSound('click'); setActiveTab("quiz"); }}
                  className={`px-3 py-1.5 text-xs font-bold transition-all rounded flex items-center gap-1.5 ${
                    activeTab === "quiz"
                      ? "bg-[#eab308] text-[#1e1b04] shadow-[0_2px_0_#ca8a04]"
                      : "text-gray-400 hover:text-white hover:bg-gray-800"
                  }`}
                  id="nav_quiz"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  关卡挑战答题
                </button>
                <button
                  onClick={() => { playSound('click'); setActiveTab("assistant"); }}
                  className={`px-3 py-1.5 text-xs font-bold transition-all rounded flex items-center gap-1.5 ${
                    activeTab === "assistant"
                      ? "bg-[#2ebac6] text-slate-950 shadow-[0_2px_0_#1b8a94]"
                      : "text-gray-400 hover:text-white hover:bg-gray-800"
                  }`}
                  id="nav_assistant"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  AI 史蒂夫助教
                </button>
              </nav>

              {/* Sound Toggle */}
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded border-2 transition-all ${
                  soundEnabled
                    ? "bg-[#333339] border-[#4a4a54] text-green-400 hover:bg-gray-700"
                    : "bg-[#222] border-red-950 text-gray-500 hover:bg-gray-800"
                }`}
                title={soundEnabled ? "静音音效" : "开启音效"}
                id="toggle_sound"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>

          </div>
        </header>

        {/* MAIN BODY AREA */}
        <div className="max-w-6xl px-4 py-8 mx-auto">
          
          {/* HERO BANNER SECTION (MINECRAFT FLAVORED) */}
          <div className="relative mb-10 overflow-hidden bg-gradient-to-b from-[#405f25] to-[#253915] border-4 border-[#5c8e32] rounded-lg p-6 md:p-8 shadow-[0_8px_0_#16240d]">
            
            {/* Corner Decorative pixels */}
            <div className="absolute top-0 left-0 w-3 h-3 bg-[#7eb942]" />
            <div className="absolute top-0 right-0 w-3 h-3 bg-[#7eb942]" />
            <div className="absolute bottom-0 left-0 w-3 h-3 bg-[#7eb942]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#7eb942]" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/40 border-2 border-[#5c8e32] text-[#c0ff74] text-xs font-mono rounded-full mb-3 uppercase tracking-wider">
                  ⚡ 像素红石驱动 · 3年级上人教版语文 ⚡
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-white font-mono leading-tight tracking-wide drop-shadow-[0_3px_0_#2b4119]">
                  像开采钻石一样探索语文！
                </h2>
                <p className="text-sm md:text-base text-[#d1f2a5] max-w-xl mt-3 leading-relaxed">
                  欢迎来到《我的世界》语文科普大本营！这里有神秘的【词语矿场】、生机的【修辞森林】、崎岖的【标点溶洞】和古老的【阅读遗迹】。开采知识，击败史莱姆，勇夺下界合金勋章！
                </p>
              </div>

              {/* Badges Earned Display */}
              <div className="bg-black/30 border-2 border-[#4c752a] p-4 rounded-md text-center min-w-[180px] self-stretch md:self-auto flex flex-col justify-center">
                <span className="text-xs text-gray-400 block mb-2 font-mono">🏆 已解锁的极境勋章：</span>
                <div className="flex justify-center gap-2 flex-wrap">
                  {passedDifficulties.length === 0 ? (
                    <span className="text-xs text-yellow-600 font-mono italic">
                      暂无勋章 (去答题解锁)
                    </span>
                  ) : (
                    passedDifficulties.map((diff) => (
                      <div
                        key={diff}
                        className="w-9 h-9 flex items-center justify-center rounded bg-gray-800 border-2 border-yellow-500 shadow-md transform hover:scale-110 transition-all cursor-help"
                        title={quizDb[diff].badgeName}
                      >
                        <span className="text-lg">{quizDb[diff].icon}</span>
                      </div>
                    ))
                  )}
                </div>
                {passedDifficulties.length > 0 && (
                  <span className="text-[10px] text-green-400 mt-2 block font-mono">
                    已打通 {passedDifficulties.length}/4 个关卡
                  </span>
                )}
              </div>
            </div>

            {/* Ambient Background decoration */}
            <div className="absolute right-[-20px] top-[-20px] w-48 h-48 bg-[#a855f7]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-[-20px] bottom-[-20px] w-48 h-48 bg-[#4dedf4]/15 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* VIEW TAB 1: KNOWLEDGE ATLAS POSTER */}
          {activeTab === "poster" && (
            <div id="poster_view" className="space-y-8">
              
              {/* Biome-style Knowledge Zone Tabs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-[#19191d] p-2 border-4 border-[#303038] rounded-lg">
                <button
                  onClick={() => { playSound('click'); setActiveZone("mine"); }}
                  className={`py-3 px-4 font-mono font-bold text-xs md:text-sm rounded border-2 flex flex-col items-center gap-2 transition-all ${
                    activeZone === "mine"
                      ? "bg-[#5c8e32] border-[#7eb942] text-white shadow-[0_4px_0_#3b5c20]"
                      : "bg-[#25252b] border-[#1d1d22] text-gray-400 hover:text-white hover:bg-[#2b2b33]"
                  }`}
                  id="tab_zone_mine"
                >
                  <Pickaxe className="w-5 h-5 text-amber-500" />
                  <span>1. 词语矿场</span>
                  <span className="text-[10px] opacity-75 font-normal block font-sans">ABB / AABB 叠词</span>
                </button>
                
                <button
                  onClick={() => { playSound('click'); setActiveZone("forest"); }}
                  className={`py-3 px-4 font-mono font-bold text-xs md:text-sm rounded border-2 flex flex-col items-center gap-2 transition-all ${
                    activeZone === "forest"
                      ? "bg-[#e2aa07] border-[#fde047] text-slate-900 shadow-[0_4px_0_#9a7304]"
                      : "bg-[#25252b] border-[#1d1d22] text-gray-400 hover:text-white hover:bg-[#2b2b33]"
                  }`}
                  id="tab_zone_forest"
                >
                  <TreePine className="w-5 h-5 text-emerald-500" />
                  <span>2. 修辞森林</span>
                  <span className="text-[10px] opacity-75 font-normal block font-sans">比喻 / 拟人 / 排比</span>
                </button>

                <button
                  onClick={() => { playSound('click'); setActiveZone("cave"); }}
                  className={`py-3 px-4 font-mono font-bold text-xs md:text-sm rounded border-2 flex flex-col items-center gap-2 transition-all ${
                    activeZone === "cave"
                      ? "bg-[#2ebac6] border-[#4dedf4] text-slate-900 shadow-[0_4px_0_#1b7a82]"
                      : "bg-[#25252b] border-[#1d1d22] text-gray-400 hover:text-white hover:bg-[#2b2b33]"
                  }`}
                  id="tab_zone_cave"
                >
                  <Boxes className="w-5 h-5 text-purple-400" />
                  <span>3. 标点溶洞</span>
                  <span className="text-[10px] opacity-75 font-normal block font-sans">冒号 / 双引号</span>
                </button>

                <button
                  onClick={() => { playSound('click'); setActiveZone("ruins"); }}
                  className={`py-3 px-4 font-mono font-bold text-xs md:text-sm rounded border-2 flex flex-col items-center gap-2 transition-all ${
                    activeZone === "ruins"
                      ? "bg-[#a855f7] border-[#d8b4fe] text-white shadow-[0_4px_0_#6b21a8]"
                      : "bg-[#25252b] border-[#1d1d22] text-gray-400 hover:text-white hover:bg-[#2b2b33]"
                  }`}
                  id="tab_zone_ruins"
                >
                  <Compass className="w-5 h-5 text-cyan-400" />
                  <span>4. 阅读遗迹</span>
                  <span className="text-[10px] opacity-75 font-normal block font-sans">预测故事 / 中心句</span>
                </button>
              </div>

              {/* ZONE CARD AREA */}
              <AnimatePresence mode="wait">
                
                {/* ZONE 1: WORD ORE MINE */}
                {activeZone === "mine" && (
                  <motion.div
                    key="mine_zone"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="bg-[#242429] border-4 border-[#3a3a44] p-6 rounded-lg space-y-6"
                  >
                    
                    {/* Header info */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#3e3e4a] pb-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#3f3f4a] border-2 border-gray-500 rounded flex items-center justify-center text-2xl shadow-inner">
                          ⛏️
                        </div>
                        <div>
                          <h3 className="text-xl font-bold font-mono text-amber-500 flex items-center gap-2">
                            词语矿场 · 叠字大探秘
                          </h3>
                          <p className="text-xs text-gray-400">语文考点：小学三年级上册高频叠词词型分类与应用</p>
                        </div>
                      </div>
                      <span className="text-xs px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full font-mono">
                        ⚙️ 难度评级：木头 ~ 铁矿级
                      </span>
                    </div>

                    {/* Infographic Layout Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Left: Interactive Ores */}
                      <div className="space-y-4">
                        <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">敲击矿石获得词语宝藏（点击查看释义）：</h4>
                        
                        <div className="grid grid-cols-1 gap-3">
                          
                          {/* ABB Block */}
                          <div 
                            className="group relative overflow-hidden bg-[#2d1b11] hover:bg-[#3d2618] border-2 border-[#866043] rounded p-4 transition-all cursor-pointer shadow-[0_4px_0_#573d26] active:translate-y-1 active:shadow-none"
                            onClick={() => playSound('correct')}
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded bg-[#866043] flex items-center justify-center text-lg text-white font-bold group-hover:scale-110 transition-transform">
                                🧱
                              </span>
                              <div>
                                <span className="text-sm font-mono font-bold text-[#e0a96d] block">【ABB 型叠词】矿</span>
                                <span className="text-xs text-gray-300">懒洋洋、兴冲冲、红彤彤、亮晶晶、圆溜溜</span>
                              </div>
                            </div>
                            <div className="mt-3 text-xs text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed">
                              前一字为核心词，后两字是相同的叠字，起修饰与加深感情、神态、颜色的作用。
                            </div>
                          </div>

                          {/* AABB Block */}
                          <div 
                            className="group relative overflow-hidden bg-[#23351b] hover:bg-[#2d4624] border-2 border-[#5c8e32] rounded p-4 transition-all cursor-pointer shadow-[0_4px_0_#476d27] active:translate-y-1 active:shadow-none"
                            onClick={() => playSound('correct')}
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded bg-[#5c8e32] flex items-center justify-center text-lg text-white font-bold group-hover:scale-110 transition-transform">
                                🌿
                              </span>
                              <div>
                                <span className="text-sm font-mono font-bold text-[#add687] block">【AABB 型叠词】矿</span>
                                <span className="text-xs text-gray-300">严严实实、开开心心、舒舒服服、来来往往</span>
                              </div>
                            </div>
                            <div className="mt-3 text-xs text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed">
                              重叠两个单音节语素，表示程度的加深，或动作的反复、连续。
                            </div>
                          </div>

                          {/* ABAC Block */}
                          <div 
                            className="group relative overflow-hidden bg-[#1b3a3d] hover:bg-[#224b4f] border-2 border-[#2ebac6] rounded p-4 transition-all cursor-pointer shadow-[0_4px_0_#1b7a82] active:translate-y-1 active:shadow-none"
                            onClick={() => playSound('correct')}
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded bg-[#2ebac6] flex items-center justify-center text-lg text-slate-900 font-bold group-hover:scale-110 transition-transform">
                                💎
                              </span>
                              <div>
                                <span className="text-sm font-mono font-bold text-[#86eef6] block">【ABAC 型叠词】矿</span>
                                <span className="text-xs text-gray-300">自由自在、百发百中、自言自语、人山人海</span>
                              </div>
                            </div>
                            <div className="mt-3 text-xs text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed">
                              第一个字和第三个字相同，中间和末尾字变化。常用于表现某种自在随性的状态。
                            </div>
                          </div>

                          {/* AABC Block */}
                          <div 
                            className="group relative overflow-hidden bg-[#3b1a2d] hover:bg-[#4d223a] border-2 border-[#ec4899] rounded p-4 transition-all cursor-pointer shadow-[0_4px_0_#be185d] active:translate-y-1 active:shadow-none"
                            onClick={() => playSound('correct')}
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded bg-[#ec4899] flex items-center justify-center text-lg text-white font-bold group-hover:scale-110 transition-transform">
                                🔮
                              </span>
                              <div>
                                <span className="text-sm font-mono font-bold text-[#fbcfe8] block">【AABC 型叠词】矿</span>
                                <span className="text-xs text-gray-300">念念不忘、源源不断、依依不舍、津津有味</span>
                              </div>
                            </div>
                            <div className="mt-3 text-xs text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed">
                              前两字相同重叠起修饰，后两个字不同，语气更加婉转，富有节奏感。
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* Right: Key Details & Example Sentences */}
                      <div className="space-y-6 bg-[#1b1b1f] border-2 border-gray-800 p-5 rounded">
                        <div>
                          <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-amber-500" />
                            课文原句真题矿道（亮点释义）
                          </h4>
                          <div className="space-y-4 text-xs leading-relaxed text-gray-300">
                            
                            <div className="border-l-4 border-yellow-500 pl-3">
                              <p className="font-semibold text-white">“太阳出来了，它【懒洋洋】地照在大地上。”</p>
                              <p className="text-gray-400 mt-1">—— 摘自《美丽的小兴安岭》。ABB词“懒洋洋”将太阳人格化，形象写出了初冬阳光柔弱无力的状态。</p>
                            </div>

                            <div className="border-l-4 border-green-500 pl-3">
                              <p className="font-semibold text-white">“落叶把森林封得【严严实实】。”</p>
                              <p className="text-gray-400 mt-1">—— 摘自《美丽的小兴安岭》。AABB词“严严实实”形容遮挡得一丝不漏，极富空间压迫感。</p>
                            </div>

                            <div className="border-l-4 border-cyan-500 pl-3">
                              <p className="font-semibold text-white">“鱼成群结队地在珊瑚丛里【游来游去】。”</p>
                              <p className="text-gray-400 mt-1">—— 摘自《富饶的西沙群岛》。ABAC词“游来游去”描摹出海中群鱼自由安适的生态，非常生动。</p>
                            </div>

                            <div className="border-l-4 border-pink-500 pl-3">
                              <p className="font-semibold text-white">“他捧着一本好书【津津有味】地读着。”</p>
                              <p className="text-gray-400 mt-1">—— 摘自三年级语文课外阅读。AABC词“津津有味”生动还原了读书人对知识的痴迷和陶醉之情。</p>
                            </div>

                          </div>
                        </div>

                        {/* Minecraft-styled Metaphor Info */}
                        <div className="bg-[#242429] p-3 border border-[#866043]/30 rounded flex items-start gap-3">
                          <span className="text-xl">💡</span>
                          <div className="text-xs text-gray-400 leading-relaxed">
                            <strong className="text-[#e0a96d] block font-mono">史蒂夫的名师红石札记：</strong>
                            “叠词在作文中，就如同《我的世界》中的**红石火把**！普通的一句话只要加上生动的叠词，整条句子电路就会瞬间被‘点亮’！小朋友写作文一定要多积攒这类词语哦！”
                          </div>
                        </div>

                      </div>

                    </div>

                  </motion.div>
                )}

                {/* ZONE 2: RHETORIC BIOME FOREST */}
                {activeZone === "forest" && (
                  <motion.div
                    key="forest_zone"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="bg-[#242429] border-4 border-[#3a3a44] p-6 rounded-lg space-y-6"
                  >
                    
                    {/* Header info */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#3e3e4a] pb-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#2d3a24] border-2 border-emerald-600 rounded flex items-center justify-center text-2xl shadow-inner">
                          🌳
                        </div>
                        <div>
                          <h3 className="text-xl font-bold font-mono text-[#eab308] flex items-center gap-2">
                            修辞森林 · 句子的附魔术
                          </h3>
                          <p className="text-xs text-gray-400">语文考点：掌握“比喻”、“拟人”、“排比”这三种三年级核心修辞手法</p>
                        </div>
                      </div>
                      <span className="text-xs px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded-full font-mono">
                        ⚙️ 难度评级：金矿 ~ 钻石级
                      </span>
                    </div>

                    {/* Infographic Layout Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Metaphor Card */}
                      <div className="bg-[#1b1b1f] border-2 border-[#866043] rounded-lg p-5 flex flex-col justify-between hover:border-yellow-500 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">🪄</span>
                            <h4 className="text-base font-bold font-mono text-yellow-500">比喻：神奇附魔书</h4>
                          </div>
                          <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                            把一个事物（本体）比作另一个事物（喻体）。两者必须有相似点，但不能是同类。
                          </p>
                          
                          <div className="bg-black/35 p-3 rounded text-xs space-y-2 mb-4">
                            <span className="text-[10px] uppercase font-mono block text-gray-500">【课本例句展示】</span>
                            <p className="text-[#fde047] italic">“秋天的雨，是一把钥匙。”</p>
                            <p className="text-gray-400">—— 把“雨”比作“钥匙”，形象生动地写出了秋雨带来气候变化的作用。</p>
                            
                            <p className="text-[#fde047] italic">“荷叶挨挨挤挤的，像一个个碧绿的大圆盘。”</p>
                            <p className="text-gray-400">—— 把“荷叶”比作“大圆盘”，突出荷叶绿、圆、大的神韵。</p>
                          </div>
                        </div>

                        <div className="text-[11px] text-gray-400 border-t border-gray-800 pt-3">
                          💡 <span className="text-[#eab308]">我的世界连连看</span>：
                          比喻就像**附魔书**，将铁剑附上锋利，让普通名词瞬间有了非凡威力！
                        </div>
                      </div>

                      {/* Personification Card */}
                      <div className="bg-[#1b1b1f] border-2 border-[#5c8e32] rounded-lg p-5 flex flex-col justify-between hover:border-emerald-500 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">🌸</span>
                            <h4 className="text-base font-bold font-mono text-green-400">拟人：生物复活剂</h4>
                          </div>
                          <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                            把自然万物或者无生命的物体赋予人的情感、言行、动作和思维，让其“活”过来。
                          </p>
                          
                          <div className="bg-black/35 p-3 rounded text-xs space-y-2 mb-4">
                            <span className="text-[10px] uppercase font-mono block text-gray-500">【课本例句展示】</span>
                            <p className="text-[#add687] italic">“美丽的菊花在秋雨里频频点头。”</p>
                            <p className="text-gray-400">—— 把菊花的随风摇曳比拟成人的“频频点头”，充满了可爱的童真色彩。</p>
                            
                            <p className="text-[#add687] italic">“风一吹，落叶在林间飞舞。”</p>
                            <p className="text-gray-400">—— 用“飞舞”赋予落叶以舞者的姿态，写活了秋天森林的跃动感。</p>
                          </div>
                        </div>

                        <div className="text-[11px] text-gray-400 border-t border-gray-800 pt-3">
                          💡 <span className="text-[#5c8e32]">我的世界连连看</span>：
                          拟人就像**红石粉**！能给原本不会动的石头/植物注入电能，让它们翩翩起舞！
                        </div>
                      </div>

                      {/* Parallelism Card */}
                      <div className="bg-[#1b1b1f] border-2 border-[#2ebac6] rounded-lg p-5 flex flex-col justify-between hover:border-cyan-400 transition-colors">
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-xl">🌊</span>
                            <h4 className="text-base font-bold font-mono text-cyan-400">排比：超能连锁红石</h4>
                          </div>
                          <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                            把三个或以上结构相同、语气一致的句子排列起来，达到排山倒海般的磅礴气势。
                          </p>
                          
                          <div className="bg-black/35 p-3 rounded text-xs space-y-2 mb-4">
                            <span className="text-[10px] uppercase font-mono block text-gray-500">【课本例句展示】</span>
                            <p className="text-[#22d3ee] italic">“有的小鱼在水里吐泡泡，有的小鱼在捉迷藏，有的小鱼在呼呼大睡。”</p>
                            <p className="text-gray-400">—— 摘自《富饶的西沙群岛》。用三个“有的小鱼在……”句式并列，活现出海中鱼类的多姿多样。</p>
                          </div>
                        </div>

                        <div className="text-[11px] text-gray-400 border-t border-gray-800 pt-3">
                          💡 <span className="text-[#2ebac6]">我的世界连连看</span>：
                          排比就像**充能中继器**，一节连一节，源源不断输送能量，能让整个句子的气势暴涨！
                        </div>
                      </div>

                    </div>

                  </motion.div>
                )}

                {/* ZONE 3: PUNCTUATION SPEECH CAVE */}
                {activeZone === "cave" && (
                  <motion.div
                    key="cave_zone"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="bg-[#242429] border-4 border-[#3a3a44] p-6 rounded-lg space-y-6"
                  >
                    
                    {/* Header info */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#3e3e4a] pb-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#2a1b3d] border-2 border-purple-500 rounded flex items-center justify-center text-2xl shadow-inner">
                          🔮
                        </div>
                        <div>
                          <h3 className="text-xl font-bold font-mono text-cyan-400 flex items-center gap-2">
                            标点溶洞 · 冒号与双引号轨线
                          </h3>
                          <p className="text-xs text-gray-400">语文考点：小学三年级最核心的直言对话、冒号、双引号的三大句型结构</p>
                        </div>
                      </div>
                      <span className="text-xs px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full font-mono">
                        ⚙️ 难度评级：红石 ~ 钻石级
                      </span>
                    </div>

                    <div className="space-y-6">
                      <p className="text-xs text-gray-400">提示语（即“谁谁说”）在对话的不同位置时，标点符号的用法会发生奇妙的改变！就像我的世界中矿车轨道的分岔：</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        
                        {/* Way 1 */}
                        <div className="bg-[#1b1b1f] border-l-4 border-emerald-500 p-4 rounded">
                          <span className="text-[10px] px-2 py-0.5 bg-emerald-950 text-emerald-400 font-mono font-bold rounded block w-max mb-2">
                            轨线 A：提示语在前面 (必考)
                          </span>
                          <strong className="text-sm text-white block font-mono mb-2">某某说：“话语内容。”</strong>
                          <p className="text-xs text-gray-400 leading-relaxed">
                            这是最经典的格式。说话的人名字后面用【冒号】，再用【双引号】括起对话。
                          </p>
                          <div className="mt-3 p-2 bg-[#222] rounded border border-gray-800 text-[11px] text-emerald-300 font-mono">
                            例：<strong>史蒂夫说：“今晚有僵尸，快带好火把！”</strong>
                          </div>
                        </div>

                        {/* Way 2 */}
                        <div className="bg-[#1b1b1f] border-l-4 border-yellow-500 p-4 rounded">
                          <span className="text-[10px] px-2 py-0.5 bg-yellow-950/40 text-yellow-400 font-mono font-bold rounded block w-max mb-2">
                            轨线 B：提示语在后面
                          </span>
                          <strong className="text-sm text-white block font-mono mb-2">“话语内容，”某某说。</strong>
                          <p className="text-xs text-gray-400 leading-relaxed">
                            先说话，说完了再指出是谁说的。此时说的人后面必须使用【句号】，绝不能用冒号。
                          </p>
                          <div className="mt-3 p-2 bg-[#222] rounded border border-gray-800 text-[11px] text-yellow-300 font-mono">
                            例：<strong>“我刚刚挖到了十颗蓝钻石！”艾莉克丝大声喊道。</strong>
                          </div>
                        </div>

                        {/* Way 3 */}
                        <div className="bg-[#1b1b1f] border-l-4 border-purple-500 p-4 rounded">
                          <span className="text-[10px] px-2 py-0.5 bg-purple-950 text-purple-400 font-mono font-bold rounded block w-max mb-2">
                            轨线 C：提示语在中间 (超高难度)
                          </span>
                          <strong className="text-sm text-white block font-mono mb-2">“前话，”某某说，“后话。”</strong>
                          <p className="text-xs text-gray-400 leading-relaxed">
                            话语被中间的说话人隔开。注意：说的人名字后面必须用【逗号（，）】，前后的两段话用双引号括起！
                          </p>
                          <div className="mt-3 p-2 bg-[#222] rounded border border-gray-800 text-[11px] text-purple-300 font-mono">
                            例：<strong>“我要去下界，”史蒂夫穿上盔甲说，“那里面非常危险。”</strong>
                          </div>
                        </div>

                      </div>

                      {/* Interactive Minecart Speech Generator Simulation */}
                      <div className="bg-[#1a1a1f] p-5 rounded border border-[#3e3e4a] space-y-4">
                        <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                          🚂 矿车交互测试：观察标点格式对错（点击观察轨道）
                        </h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          
                          <div 
                            onClick={() => playSound('correct')}
                            className="p-3 bg-green-950/20 hover:bg-green-950/30 border border-green-800/60 rounded cursor-pointer transition-all text-xs"
                          >
                            <span className="text-green-400 font-mono font-bold block mb-1">✔️ 正常行驶的黄金矿轨 (正确)</span>
                            <p className="text-gray-300">“今天真是个好日子，”老屋慈祥地说，“因为小蜘蛛给我讲了新故事。”</p>
                            <span className="text-[10px] text-gray-500 mt-2 block">💡 解析：提示语在中间，用逗号，引号格式完美。</span>
                          </div>

                          <div 
                            onClick={() => playSound('incorrect')}
                            className="p-3 bg-red-950/20 hover:bg-red-950/30 border border-red-900/60 rounded cursor-pointer transition-all text-xs"
                          >
                            <span className="text-red-400 font-mono font-bold block mb-1">❌ 偏轨倾覆的泥土轨道 (错误)</span>
                            <p className="text-gray-300">“今天真是个好日子，”老屋慈祥地说：因小蜘蛛给我讲了新故事。”</p>
                            <span className="text-[10px] text-gray-500 mt-2 block">💡 解析：提示语在中间时，后面错用成了冒号（：），且右侧引号遗漏！</span>
                          </div>

                        </div>
                      </div>

                    </div>

                  </motion.div>
                )}

                {/* ZONE 4: READING COMPREHENSION RUINS */}
                {activeZone === "ruins" && (
                  <motion.div
                    key="ruins_zone"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="bg-[#242429] border-4 border-[#3a3a44] p-6 rounded-lg space-y-6"
                  >
                    
                    {/* Header info */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#3e3e4a] pb-4 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#3a2010] border-2 border-yellow-700 rounded flex items-center justify-center text-2xl shadow-inner">
                          🧭
                        </div>
                        <div>
                          <h3 className="text-xl font-bold font-mono text-purple-400 flex items-center gap-2">
                            阅读遗迹 · 预测与中心大厅
                          </h3>
                          <p className="text-xs text-gray-400">语文考点：掌握“边读边预测情节”的能力，以及通过“寻找中心句”把握段落核心意图</p>
                        </div>
                      </div>
                      <span className="text-xs px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-full font-mono">
                        ⚙️ 难度评级：红石 ~ 下界合金级
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Sub-block A: Predicting story */}
                      <div className="bg-[#1b1b1f] border border-[#a855f7]/30 p-5 rounded space-y-3">
                        <h4 className="text-sm font-mono font-bold text-purple-400 flex items-center gap-2">
                          🔮 1. 预测之谜 (The Art of Predicting)
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          三年级上册第四单元（《总也倒不了的老屋》、《胡萝卜先生的长胡子》）的核心技能。
                        </p>

                        <div className="bg-black/35 p-3 rounded text-xs space-y-2">
                          <span className="font-bold text-white block">🔮 预测的四大“黑曜石”支柱（依据）：</span>
                          <ul className="list-disc list-inside space-y-1.5 text-gray-300">
                            <li><strong className="text-purple-300">文章的标题</strong>：书名通常包含核心线索。</li>
                            <li><strong className="text-purple-300">课文插图</strong>：画面透露人物的表情与环境。</li>
                            <li><strong className="text-purple-300">生活常识</strong>：根据常理推断接下来会发生什么。</li>
                            <li><strong className="text-purple-300">前文的逻辑</strong>：循着前文的重复规律往后推。</li>
                          </ul>
                        </div>

                        <div className="p-3 bg-[#242429] rounded border border-purple-900/30 text-[11px] text-gray-400">
                          🌟 <strong>名师悄悄话</strong>：“预测不是瞎胡猜，必须能自圆其说。随着故事深入，原本的预测被否定也是正常的哦，这能让我们发现阅读的惊喜！”
                        </div>
                      </div>

                      {/* Sub-block B: Central sentence */}
                      <div className="bg-[#1b1b1f] border border-emerald-800/30 p-5 rounded space-y-3">
                        <h4 className="text-sm font-mono font-bold text-green-400 flex items-center gap-2">
                          🏗️ 2. 寻找中心句 (The Central Sentence)
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          三年级上册第六单元（《富饶的西沙群岛》、《美丽的小兴安岭》、《海滨小城》）的核心阅读法。
                        </p>

                        <div className="bg-black/35 p-3 rounded text-xs space-y-2">
                          <span className="font-bold text-white block">🏗️ 中心句的位置规律：</span>
                          <ul className="list-decimal list-inside space-y-1.5 text-gray-300">
                            <li><strong className="text-green-300">段落开头（总起句）</strong>：先给结论，后面具体描绘。例：“西沙群岛也是鸟的天下。”</li>
                            <li><strong className="text-green-300">段落末尾（总结句）</strong>：在把风景细节描述完之后，最后一句升华。</li>
                            <li><strong className="text-green-300">段落中间</strong>：较少见，起到连接、转折和总领作用。</li>
                          </ul>
                        </div>

                        <div className="p-3 bg-[#242429] rounded border border-emerald-900/30 text-[11px] text-gray-400">
                          🌟 <strong>西沙群岛真题解析</strong>：
                          “西沙群岛是个美丽、富饶的地方。”这句话是全篇的中心，接下来课文分别从“海水色彩”、“海底矿藏生物”和“海岛鸟类”来证明它！
                        </div>
                      </div>

                    </div>

                  </motion.div>
                )}

              </AnimatePresence>

              {/* ACTION CALL TO QUIZ */}
              <div className="bg-[#1b1b22] border-4 border-[#eab308] p-6 rounded-lg text-center space-y-4 shadow-[0_4px_0_#ca8a04]">
                <h3 className="text-lg font-bold font-mono text-yellow-400">
                  ⚔️ 知识武装完毕！准备好进入挑战了吗？
                </h3>
                <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
                  你的语文背包已经装满了叠词矿石、修辞附魔书和标点轨线。现在，四大难度的《我的世界》语文大通关挑战已经向你敞开大门！
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                  <button
                    onClick={() => { playSound('click'); setActiveTab("quiz"); startQuiz("simple"); }}
                    className="px-5 py-2.5 bg-[#5c8e32] hover:bg-[#7eb942] text-white font-mono font-bold text-xs rounded border-2 border-green-300 shadow-[0_3px_0_#3f6620] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1.5"
                  >
                    🟩 挑战 简单模式
                  </button>
                  <button
                    onClick={() => { playSound('click'); setActiveTab("quiz"); startQuiz("normal"); }}
                    className="px-5 py-2.5 bg-[#eab308] hover:bg-yellow-400 text-slate-900 font-mono font-bold text-xs rounded border-2 border-yellow-300 shadow-[0_3px_0_#ca8a04] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1.5"
                  >
                    🟨 挑战 一般模式
                  </button>
                  <button
                    onClick={() => { playSound('click'); setActiveTab("quiz"); startQuiz("difficult"); }}
                    className="px-5 py-2.5 bg-[#2ebac6] hover:bg-[#4dedf4] text-slate-900 font-mono font-bold text-xs rounded border-2 border-cyan-200 shadow-[0_3px_0_#1b7a82] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1.5"
                  >
                    🟦 挑战 难度模式
                  </button>
                  <button
                    onClick={() => { playSound('click'); setActiveTab("quiz"); startQuiz("ultimate"); }}
                    className="px-5 py-2.5 bg-[#a855f7] hover:bg-[#be185d] text-white font-mono font-bold text-xs rounded border-2 border-purple-300 shadow-[0_3px_0_#6b21a8] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-1.5"
                  >
                    👿 挑战 究极模式
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* VIEW TAB 2: INTERACTIVE QUIZ CHALLENGE */}
          {activeTab === "quiz" && (
            <div id="quiz_view" className="space-y-6 max-w-4xl mx-auto">
              
              {/* QUIZ PORTAL SELECTOR BAR */}
              {!quizStarted && (
                <div className="bg-[#242429] border-4 border-[#3a3a44] p-6 rounded-lg space-y-6">
                  
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-black font-mono text-white">选择你的挑战传送门</h3>
                    <p className="text-xs text-gray-400">答完题目对错有音效反馈。单关全对将触发【全屏像素焰火】成就庆典！</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Mode 1 */}
                    <div className="bg-[#253e16] border-2 border-[#5c8e32] rounded p-5 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#add687] font-mono">简单模式 (Simple)</span>
                          <span className="text-xs px-2 py-0.5 bg-black/40 text-emerald-300 rounded font-mono">🟩 词语矿场</span>
                        </div>
                        <h4 className="text-lg font-bold text-white font-mono">叠词搭配大比拼</h4>
                        <p className="text-xs text-gray-300 mt-1 leading-relaxed">考核 ABB、AABB、ABAC、AABC 形式的词语结构，帮史蒂夫分拣地底挖出的古老词语。</p>
                      </div>
                      <button
                        onClick={() => startQuiz("simple")}
                        className="w-full py-2 bg-[#5c8e32] hover:bg-[#7eb942] text-white font-mono text-xs font-bold rounded border-b-4 border-[#3b5c20] hover:border-[#476d27]"
                      >
                        开启简单挑战 ⚔️
                      </button>
                    </div>

                    {/* Mode 2 */}
                    <div className="bg-[#42330a] border-2 border-[#eab308] rounded p-5 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#fde047] font-mono">一般模式 (Normal)</span>
                          <span className="text-xs px-2 py-0.5 bg-black/40 text-yellow-300 rounded font-mono">🟨 修辞森林</span>
                        </div>
                        <h4 className="text-lg font-bold text-white font-mono">修辞手法附魔关</h4>
                        <p className="text-xs text-gray-300 mt-1 leading-relaxed">考核比喻、拟人、排比修辞识别。为荒凉的泥土附魔，点亮生机的古木森林。</p>
                      </div>
                      <button
                        onClick={() => startQuiz("normal")}
                        className="w-full py-2 bg-[#eab308] hover:bg-yellow-400 text-slate-900 font-mono text-xs font-bold rounded border-b-4 border-[#9a7304]"
                      >
                        开启一般挑战 ⚔️
                      </button>
                    </div>

                    {/* Mode 3 */}
                    <div className="bg-[#103b41] border-2 border-[#2ebac6] rounded p-5 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#22d3ee] font-mono">难度模式 (Difficult)</span>
                          <span className="text-xs px-2 py-0.5 bg-black/40 text-cyan-300 rounded font-mono">🟦 标点溶洞</span>
                        </div>
                        <h4 className="text-lg font-bold text-white font-mono">直言标点排线战</h4>
                        <p className="text-xs text-gray-300 mt-1 leading-relaxed">三年级重难点！考核提示语在前面、在中间、在后面时冒号与双引号、逗号的使用规范。</p>
                      </div>
                      <button
                        onClick={() => startQuiz("difficult")}
                        className="w-full py-2 bg-[#2ebac6] hover:bg-[#4dedf4] text-slate-950 font-mono text-xs font-bold rounded border-b-4 border-[#1b7a82]"
                      >
                        开启难度挑战 ⚔️
                      </button>
                    </div>

                    {/* Mode 4 */}
                    <div className="bg-[#3b1c5a] border-2 border-[#a855f7] rounded p-5 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#d8b4fe] font-mono">究极模式 (Ultimate)</span>
                          <span className="text-xs px-2 py-0.5 bg-black/40 text-purple-300 rounded font-mono">👿 阅读遗迹</span>
                        </div>
                        <h4 className="text-lg font-bold text-white font-mono">故事预测与中心大厅</h4>
                        <p className="text-xs text-gray-300 mt-1 leading-relaxed">考核《总也倒不了的老屋》等课文细节、预测方法依据和中心句的精准辨析。最难考验！</p>
                      </div>
                      <button
                        onClick={() => startQuiz("ultimate")}
                        className="w-full py-2 bg-[#a855f7] hover:bg-[#be185d] text-white font-mono text-xs font-bold rounded border-b-4 border-[#6b21a8]"
                      >
                        开启究极挑战 ⚔️
                      </button>
                    </div>

                  </div>

                </div>
              )}

              {/* IN-GAME QUIZ INTERFACE */}
              {quizStarted && (
                <div className={`bg-[#202025] border-4 ${quizDb[activeDifficulty].borderClass} p-5 md:p-7 rounded-lg space-y-6 relative overflow-hidden`}>
                  
                  {/* Decorative Banner */}
                  <div className={`absolute top-0 inset-x-0 h-2 bg-gradient-to-r ${activeDifficulty === "simple" ? "from-green-600 to-green-400" : activeDifficulty === "normal" ? "from-yellow-600 to-yellow-400" : activeDifficulty === "difficult" ? "from-cyan-600 to-cyan-400" : "from-purple-600 to-pink-500"}`} />

                  {/* Top bar: Health & XP */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-800 pb-4">
                    
                    {/* Health indicator */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-400 block mr-2">生命值：</span>
                      <div className="flex gap-1.5">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Heart
                            key={idx}
                            className={`w-6 h-6 transition-all ${
                              idx < hearts
                                ? "text-red-500 fill-red-500 drop-shadow-[0_2px_0_#991b1b] scale-100"
                                : "text-gray-700 scale-90"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Mode badge & Progression level */}
                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1 bg-black/40 border border-gray-800 text-xs text-gray-300 font-mono rounded">
                        挑战：<strong className={quizDb[activeDifficulty].textClass}>{quizDb[activeDifficulty].title}</strong>
                      </div>
                      <div className="px-3 py-1 bg-[#1a2f42] border border-blue-900 text-xs text-blue-300 font-mono rounded">
                        题目：{currentQuestionIdx + 1} / {quizDb[activeDifficulty].questions.length}
                      </div>
                    </div>

                  </div>

                  {/* Minecraft-like Experience Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-gray-400">
                      <span>XP 进度经验槽</span>
                      <span className="text-green-400">Level {currentQuestionIdx + 1}</span>
                    </div>
                    <div className="w-full bg-[#111] h-3.5 border-2 border-gray-800 p-0.5 rounded-sm">
                      <div 
                        className="bg-green-500 h-full transition-all duration-300"
                        style={{ width: `${((currentQuestionIdx + (quizStatus === "feedback" && isCorrect ? 1 : 0)) / quizDb[activeDifficulty].questions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* QUESTION VIEWPORT */}
                  <AnimatePresence mode="wait">
                    
                    {/* GAME PANEL */}
                    {quizStatus !== "failed" && quizStatus !== "completed" && (
                      <motion.div
                        key={currentQuestionIdx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6"
                      >
                        
                        {/* Question Text */}
                        <div className="bg-[#1b1b21] border-2 border-gray-800 p-5 rounded relative">
                          <span className="absolute -top-3 left-3 px-2 py-0.5 bg-[#4a4a55] text-[10px] font-mono text-yellow-400 rounded">
                            QUESTION {currentQuestionIdx + 1}
                          </span>
                          <p className="text-sm md:text-base text-white leading-relaxed font-semibold mt-1">
                            {quizDb[activeDifficulty].questions[currentQuestionIdx].text}
                          </p>
                        </div>

                        {/* Options list */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {quizDb[activeDifficulty].questions[currentQuestionIdx].options.map((opt) => {
                            const isSelected = selectedKey === opt.key;
                            const isThisCorrect = opt.key === quizDb[activeDifficulty].questions[currentQuestionIdx].answer;
                            
                            let optionStyle = "bg-[#27272f] border-[#444452] text-gray-300 hover:bg-[#32323c] hover:border-gray-500";
                            
                            if (quizStatus === "feedback") {
                              if (isThisCorrect) {
                                optionStyle = "bg-green-950/40 border-green-500 text-green-300";
                              } else if (isSelected) {
                                optionStyle = "bg-red-950/40 border-red-500 text-red-300";
                              } else {
                                optionStyle = "bg-[#27272f]/40 border-gray-800 text-gray-500 pointer-events-none";
                              }
                            }

                            return (
                              <button
                                key={opt.key}
                                disabled={quizStatus !== "answering"}
                                onClick={() => handleSelectAnswer(opt.key)}
                                className={`group p-4 rounded text-left border-2 font-mono text-xs md:text-sm transition-all flex items-center justify-between gap-4 active:translate-y-0.5 ${optionStyle}`}
                              >
                                <div className="flex items-center gap-3">
                                  <span className={`w-6 h-6 rounded flex items-center justify-center font-bold text-xs ${
                                    isSelected 
                                      ? "bg-amber-500 text-black" 
                                      : "bg-black/30 text-gray-400"
                                  }`}>
                                    {opt.key}
                                  </span>
                                  <span>{opt.text}</span>
                                </div>
                                <span className="text-[11px] px-2 py-0.5 bg-[#1e1e24] border border-gray-800 text-gray-400 rounded font-normal group-hover:text-yellow-400 transition-colors">
                                  {opt.item}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* FEEDBACK EXPLANATION PANEL */}
                        {quizStatus === "feedback" && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded border-2 ${
                              isCorrect 
                                ? "bg-green-950/30 border-green-600/60 text-green-300" 
                                : "bg-red-950/20 border-red-800/60 text-red-300"
                            } space-y-2`}
                          >
                            <div className="flex items-center gap-2">
                              {isCorrect ? (
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                              ) : (
                                <XCircle className="w-5 h-5 text-red-400" />
                              )}
                              <strong className="text-xs font-mono">
                                {isCorrect ? "回答正确！" : `回答错误！ (正确答案是: ${quizDb[activeDifficulty].questions[currentQuestionIdx].answer})`}
                              </strong>
                            </div>
                            <p className="text-xs leading-relaxed text-gray-300">
                              {quizDb[activeDifficulty].questions[currentQuestionIdx].explanation}
                            </p>
                            
                            <div className="pt-2 flex justify-end">
                              <button
                                onClick={handleNextQuestion}
                                className="px-4 py-1.5 bg-[#4a4a55] hover:bg-gray-700 text-white font-mono text-xs font-bold rounded border-b-2 border-gray-900 hover:text-yellow-400 transition-colors flex items-center gap-1"
                              >
                                {currentQuestionIdx + 1 < quizDb[activeDifficulty].questions.length ? "下一题" : "查看关卡结算"}
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            </div>
                          </motion.div>
                        )}

                      </motion.div>
                    )}

                    {/* SCREEN: GAME OVER / FAILED */}
                    {quizStatus === "failed" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-8 space-y-6 max-w-md mx-auto"
                      >
                        <div className="w-20 h-20 bg-red-900/30 border-4 border-red-500 rounded-full flex items-center justify-center text-4xl mx-auto shadow-lg animate-pulse">
                          💀
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-2xl font-black font-mono text-red-500">史蒂夫陷入了虚空！</h3>
                          <p className="text-xs text-gray-400 leading-relaxed">
                            五颗红心生命值已经耗尽。语文知识的矿道崩塌了，但别气馁，带上铁镐，重新开凿！
                          </p>
                        </div>
                        <div className="flex justify-center gap-4">
                          <button
                            onClick={() => startQuiz(activeDifficulty)}
                            className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs rounded border-b-4 border-red-800 flex items-center gap-2 mx-auto"
                          >
                            <RotateCcw className="w-4 h-4" />
                            再试一次
                          </button>
                          <button
                            onClick={() => setQuizStarted(false)}
                            className="px-6 py-2.5 bg-[#333] hover:bg-gray-700 text-gray-300 font-mono font-bold text-xs rounded border-b-4 border-black"
                          >
                            返回传送门
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* SCREEN: STAGE COMPLETED SUCCESS */}
                    {quizStatus === "completed" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-8 space-y-6 max-w-lg mx-auto"
                      >
                        <div className="w-20 h-20 bg-yellow-500/10 border-4 border-[#eab308] rounded-full flex items-center justify-center text-4xl mx-auto shadow-lg animate-bounce">
                          🏆
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] uppercase font-mono text-yellow-400 tracking-widest block font-bold">
                            💥 CONGRATULATIONS 💥
                          </span>
                          <h3 className="text-3xl font-black font-mono text-white">通关：{quizDb[activeDifficulty].title}!</h3>
                          <p className="text-xs text-[#a3e635] font-mono">
                            获得成就奖励：【{quizDb[activeDifficulty].badgeName}】
                          </p>
                        </div>

                        {/* Minecraft Toast Achievement block */}
                        <div className="bg-[#1b1b22] border-2 border-yellow-500 p-4 rounded text-left max-w-sm mx-auto flex items-center gap-4 shadow-xl">
                          <div className="text-3xl">{quizDb[activeDifficulty].icon}</div>
                          <div>
                            <span className="text-purple-400 text-[10px] font-mono uppercase block font-bold">解锁了新成就！</span>
                            <span className="text-sm font-bold text-white font-mono block">
                              {activeDifficulty === "simple" ? "【语文分拣矿工】" : activeDifficulty === "normal" ? "【修辞附魔大师】" : activeDifficulty === "difficult" ? "【标点铺路工匠】" : "【语文极境遗迹探索学者】"}
                            </span>
                            <span className="text-xs text-gray-400 mt-1 block">三年级语文上册PEP考点挑战 100% 达成！</span>
                          </div>
                        </div>

                        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                          <button
                            onClick={() => setQuizStarted(false)}
                            className="px-6 py-2.5 bg-[#5c8e32] hover:bg-[#7eb942] text-white font-mono font-bold text-xs rounded border-b-4 border-[#3b5c20] flex items-center gap-1.5 justify-center"
                          >
                            <Trophy className="w-4 h-4" />
                            解锁下一传送门
                          </button>
                          <button
                            onClick={() => startQuiz(activeDifficulty)}
                            className="px-6 py-2.5 bg-[#3a3a45] hover:bg-gray-700 text-gray-300 font-mono text-xs rounded border-b-4 border-black flex items-center gap-1.5 justify-center"
                          >
                            <RotateCcw className="w-4.5 h-4.5" />
                            重新打一遍
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>

                </div>
              )}

              {/* ACHIEVEMENTS BLOCK TOAST CELEBRATION SHOWN TEMPORARILY */}
              {showVictoryBanner && (
                <div className="fixed bottom-6 right-6 z-50 bg-[#251a3a] border-4 border-purple-500 p-4 rounded-lg shadow-2xl max-w-xs animate-slide-in-right">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🔥</span>
                    <div className="space-y-1">
                      <h5 className="text-xs font-mono font-bold text-purple-400">成就已达成！</h5>
                      <p className="text-sm font-bold text-white font-mono">
                        {victoryBadge}
                      </p>
                      <p className="text-[10px] text-gray-400 leading-normal">
                        你已解锁极高成就，全屏像素焰火正在空中绽放，庆祝你的胜利！
                      </p>
                      <button
                        onClick={() => setShowVictoryBanner(false)}
                        className="text-[10px] text-yellow-500 underline mt-1 block hover:text-yellow-400"
                      >
                        好的，关闭
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* VIEW TAB 3: AI STEVE ASSISTANT */}
          {activeTab === "assistant" && (
            <div id="assistant_view" className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-[#242429] border-4 border-[#3a3a44] p-5 md:p-6 rounded-lg space-y-6">
                
                {/* Header title */}
                <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
                  <div className="w-12 h-12 bg-[#2a2a30] border-2 border-[#2ebac6] rounded flex items-center justify-center text-3xl shadow-inner relative overflow-hidden">
                    🧑‍🚀
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-mono text-[#2ebac6] flex items-center gap-2">
                      Minecraft 明星语文助教：史蒂夫 (Steve)
                    </h3>
                    <p className="text-xs text-gray-400">
                      支持 `agnes-2.0-flash` 实时模型，结合沙盒世界风趣为您解构一切语文考点
                    </p>
                  </div>
                </div>

                {/* Simulated Conversation Feed */}
                <div className="bg-[#19191d] p-4 rounded border-2 border-gray-800 h-[380px] overflow-y-auto space-y-4 font-sans text-xs md:text-sm">
                  
                  {assistantLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 items-start ${
                        log.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {/* Avatar for bot */}
                      {log.role !== 'user' && (
                        <div className="w-8 h-8 bg-gradient-to-br from-[#4dedf4] to-cyan-800 rounded flex items-center justify-center font-mono font-bold text-slate-900 border text-xs flex-shrink-0">
                          助
                        </div>
                      )}

                      {/* Message body */}
                      <div
                        className={`max-w-[85%] p-3.5 rounded leading-relaxed whitespace-pre-wrap ${
                          log.role === 'user'
                            ? 'bg-[#5c8e32] text-white border-2 border-[#7eb942] rounded-br-none shadow-md font-mono'
                            : 'bg-[#27272f] text-gray-200 border-2 border-gray-800 rounded-bl-none prose prose-invert max-w-none text-xs leading-relaxed'
                        }`}
                      >
                        {log.role === 'user' ? (
                          log.text
                        ) : (
                          <div className="space-y-2 markdown-body text-gray-300">
                            {log.text}
                          </div>
                        )}
                      </div>

                      {/* Avatar for user */}
                      {log.role === 'user' && (
                        <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center font-mono font-bold text-black border border-amber-300 text-xs flex-shrink-0">
                          你
                        </div>
                      )}
                    </div>
                  ))}

                  {/* LOADING STATE */}
                  {aiLoading && (
                    <div className="flex gap-3 items-start justify-start">
                      <div className="w-8 h-8 bg-[#2ebac6] rounded flex items-center justify-center font-bold text-slate-900 text-xs animate-spin">
                        ⛏️
                      </div>
                      <div className="bg-[#27272f] text-gray-400 p-3.5 rounded border border-gray-800 text-xs flex items-center gap-3">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2ebac6] opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2ebac6]"></span>
                        </span>
                        <span>史蒂夫正手握钻石铁镐，在 `agnes-2.0-flash` 语文矿脉中为你挖取真理...</span>
                      </div>
                    </div>
                  )}

                </div>

                {/* Suggested prompts clickers */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-gray-400 block">💡 快速点击开采（经典三年级上册大热点）：</span>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => { setAiInput("用《我的世界》苦力怕来比喻拟人修辞手法！"); }}
                      className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 hover:text-white border border-gray-700 text-gray-300 text-xs rounded transition-all font-mono"
                    >
                      💥 苦力怕拟人比喻
                    </button>
                    <button
                      onClick={() => { setAiInput("生成一道由 agnes-2.0-flash 命题的超级语文附加难题并给出解析！"); }}
                      className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 hover:text-white border border-gray-700 text-gray-300 text-xs rounded transition-all font-mono"
                    >
                      👹 生成一道阅读难题
                    </button>
                    <button
                      onClick={() => { setAiInput("帮我总结三年级上册高频叠词 ABB、AABB、ABAC 宝库。"); }}
                      className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 hover:text-white border border-gray-700 text-gray-300 text-xs rounded transition-all font-mono"
                    >
                      💎 ABB/AABB 词汇盘点
                    </button>
                  </div>
                </div>

                {/* Input Submission form */}
                <form onSubmit={handleAiSubmit} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="输入任何语文疑问，或要求史蒂夫为你命题、做解析..."
                    className="flex-1 px-4 py-3 bg-[#131316] border-2 border-gray-700 focus:border-[#2ebac6] outline-none text-white font-mono text-xs md:text-sm rounded"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading}
                    className="px-5 py-3 bg-[#2ebac6] hover:bg-[#4dedf4] disabled:bg-gray-700 text-slate-950 font-mono font-bold text-xs md:text-sm rounded border-b-4 border-[#1c818a] flex items-center gap-1.5 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>询问 AI</span>
                  </button>
                </form>

              </div>

              {/* TECHNICAL INTEGRATION INFO EXPLAINER */}
              <div className="p-4 bg-gray-900/50 border border-gray-800 rounded text-xs text-gray-400 space-y-2">
                <div className="flex items-center gap-2 text-yellow-500 font-mono font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>API 密钥集成说明</span>
                </div>
                <p className="leading-relaxed">
                  本程序已在服务器端写好了专门对接 <strong className="text-white">agnes-2.0-flash</strong> 模型的代理中转接口，其请求基地址为 <code className="text-gray-200">https://apihub.agnes-ai.com/v1</code>。
                </p>
                <p className="leading-relaxed">
                  您只需在项目的根目录创建或者在已有的 <strong className="text-white">.env</strong> 文件中添加：
                </p>
                <pre className="p-2 bg-black/60 rounded text-amber-400 font-mono text-[10px] my-1">
                  {"AGNES_API_KEY=\"您的 Agnes API 密钥\""}
                </pre>
                <p className="leading-relaxed">
                  当配置了密钥后，助教史蒂夫将实时为您发起无限语文深度解析与个性化测试题生成。如果未检测到密钥，助教将优雅开启【本地备用模式】，返回已预先内置的超高精度三年级人教版语文解析，完美保障您的顺畅体验。
                </p>
              </div>

            </div>
          )}

        </div>

        {/* FOOTER SECTION */}
        <footer className="border-t border-gray-800 mt-16 pt-8 pb-12 bg-black/20 text-center text-xs text-gray-500 font-mono space-y-2">
          <p>© 2026-07 我的世界语文大图鉴. All rights reserved.</p>
          <p>
            基于 <strong className="text-green-500">人教版小学三年级上册语文大纲</strong> 制作 · 现代图鉴风科普教育系统
          </p>
          <div className="flex justify-center gap-4 text-[10px]">
            <span className="px-2 py-0.5 bg-[#25252a] rounded">ABB型词语</span>
            <span className="px-2 py-0.5 bg-[#25252a] rounded">比喻拟人</span>
            <span className="px-2 py-0.5 bg-[#25252a] rounded">直引规范</span>
            <span className="px-2 py-0.5 bg-[#25252a] rounded">阅读预测</span>
          </div>
        </footer>

      </div>
    </main>
  );
}
