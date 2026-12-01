import type { Lesson } from "../../types";
import { bi, c, grammar, line, listen, listenPrompt, match, mc, v } from "./helpers";

export const day01: Lesson = {
  day: 1,
  slug: "greetings",
  title: bi("နှုတ်ဆက်ခြင်း အခြေခံ", "Greetings & Essentials"),
  subtitle: bi("ပထမဆုံး ပြောတတ်ရမည့် စကားလုံးများ", "Your first essential phrases"),
  icon: "Hand",
  estimatedMinutes: 15,
  objective: bi(
    "နှုတ်ဆက်ခြင်း၊ ကျေးဇူးတင်ခြင်း၊ တောင်းပန်ခြင်းနှင့် နှုတ်ဆက်ထွက်ခွာခြင်းကို ယဉ်ကျေးစွာ ပြောတတ်လာမည်။",
    "Greet, thank, apologize, and say goodbye politely in Mandarin.",
  ),
  vocabulary: [
    v("d01-v01", "你好", "nǐ hǎo", "မင်္ဂလာပါ", "နီဟောင်", "hello", "greeting"),
    v("d01-v02", "您好", "nín hǎo", "မင်္ဂလာပါ (ယဉ်ကျေးစွာ)", "နင်းဟောင်", "hello (polite)", "greeting"),
    v("d01-v03", "谢谢", "xièxie", "ကျေးဇူးတင်ပါတယ်", "ရှဲ့ရှဲ့", "thank you", "phrase"),
    v("d01-v04", "再见", "zàijiàn", "နှုတ်ဆက်ပါတယ် / ပြန်တော့မယ်", "ဇိုင်းကျဲန်", "goodbye", "phrase"),
    v("d01-v05", "对不起", "duìbuqǐ", "တောင်းပန်ပါတယ်", "ဒွေးဘူချီ", "sorry", "phrase"),
    v("d01-v06", "没关系", "méi guānxi", "ကိစ္စမရှိပါဘူး", "မေ့ကွမ်းရှီ", "it's okay", "phrase"),
    v("d01-v07", "早上好", "zǎoshang hǎo", "မနက်ခင်း မင်္ဂလာပါ", "ဇောင်ရှောင် ဟောင်", "good morning", "greeting"),
    v("d01-v08", "晚安", "wǎn'ān", "ကောင်းသောညပါ", "ဝမ်းအန်", "good night", "greeting"),
    v("d01-v09", "请问", "qǐngwèn", "တစ်ခုမေးပါရစေ", "ချင်းဝိန်း", "excuse me (may I ask)", "phrase"),
    v("d01-v10", "不客气", "bú kèqi", "ရပါတယ် / နေပါ", "ဘူခေါ့ချီ", "you're welcome", "phrase"),
  ],
  grammar: [
    grammar(
      "နှုတ်ဆက်စကား 你好",
      "The greeting 你好",
      "你好 (nǐ hǎo) သည် မင်္ဂလာပါဟု အဓိပ္ပာယ်ရသည်။ လူကြီးသူမများနှင့် ယဉ်ကျေးစွာပြောလိုလျှင် 您好 (nín hǎo) ကို သုံးပါ။ နောက်စကားလုံးတစ်ခု ဆက်ပြောလိုလျှင် 你好 ပြီးနောက် နာမည် သို့မဟုတ် စကားစုကို ဆက်ထည့်နိုင်သည်။",
      "你好 (nǐ hǎo) means hello. Use 您好 (nín hǎo) to greet elders or in formal situations. You can follow 你好 with a name or another phrase.",
      "你好 + [name / phrase]",
      [
        { hanzi: "你好，小明！", pinyin: "Nǐ hǎo, Xiǎomíng!", my: "မင်္ဂလာပါ ရှောင်မင်း!", en: "Hello, Xiaoming!" },
        { hanzi: "您好，老师！", pinyin: "Nín hǎo, lǎoshī!", my: "မင်္ဂလာပါ ဆရာမ!", en: "Hello, teacher!" },
      ],
    ),
  ],
  dialogue: {
    title: bi("ပထမဆုံး တွေ့ဆုံခြင်း", "Meeting for the first time"),
    setting: bi("ကျောင်းဝင်းထဲတွင် နှစ်ဦး စတွေ့ခြင်း", "Two people meet on campus"),
    lines: [
      line("မေ", "Mei", "你好！", "Nǐ hǎo!", "မင်္ဂလာပါ!", "Hello!"),
      line("အောင်", "Aung", "你好！我叫昂。", "Nǐ hǎo! Wǒ jiào Āng.", "မင်္ဂလာပါ! ကျွန်တော် အောင် ပါ။", "Hello! My name is Aung."),
      line("မေ", "Mei", "很高兴认识你。", "Hěn gāoxìng rènshi nǐ.", "တွေ့ရတာ ဝမ်းသာပါတယ်။", "Nice to meet you."),
      line("အောင်", "Aung", "我也很高兴。", "Wǒ yě hěn gāoxìng.", "ကျွန်တော်လည်း ဝမ်းသာပါတယ်။", "Nice to meet you too."),
      line("မေ", "Mei", "请问，你是学生吗？", "Qǐngwèn, nǐ shì xuéshēng ma?", "တစ်ခုမေးပါရစေ၊ မင်းက ကျောင်းသားလား?", "May I ask, are you a student?"),
      line("အောင်", "Aung", "是，我是学生。谢谢！", "Shì, wǒ shì xuéshēng. Xièxie!", "ဟုတ်တယ်၊ ကျွန်တော် ကျောင်းသားပါ။ ကျေးဇူးတင်ပါတယ်!", "Yes, I am a student. Thank you!"),
      line("မေ", "Mei", "不客气。再见！", "Bú kèqi. Zàijiàn!", "ရပါတယ်။ နှုတ်ဆက်ပါတယ်!", "You're welcome. Goodbye!"),
    ],
  },
  flashcards: ["d01-v01", "d01-v02", "d01-v03", "d01-v04", "d01-v05", "d01-v06", "d01-v07", "d01-v08", "d01-v09", "d01-v10"],
  quiz: [
    mc(
      "d01-q1",
      bi("“你好” ဆိုတာ ဘာအဓိပ္ပာယ်လဲ?", "What does 你好 mean?"),
      [c("a", "နှုတ်ဆက်ပါတယ် · Goodbye"), c("b", "မင်္ဂလာပါ · Hello"), c("c", "ကျေးဇူးတင်ပါတယ် · Thank you"), c("d", "တောင်းပန်ပါတယ် · Sorry")],
      "b",
      bi("你好 (nǐ hǎo) = မင်္ဂလာပါ။", "你好 (nǐ hǎo) means hello."),
    ),
    mc(
      "d01-q2",
      bi("“ကျေးဇူးတင်ပါတယ်” ကို ဘယ်လိုပြောလဲ?", "How do you say thank you?"),
      [c("a", "对不起 · sorry"), c("b", "再见 · goodbye"), c("c", "谢谢 · thank you"), c("d", "你好 · hello")],
      "c",
      bi("谢谢 (xièxie) = ကျေးဇူးတင်ပါတယ်။", "谢谢 (xièxie) means thank you."),
    ),
    listen(
      "d01-q3",
      "再见",
      listenPrompt,
      [c("a", "မင်္ဂလာပါ · Hello"), c("b", "ကျေးဇူးတင်ပါတယ် · Thank you"), c("c", "နှုတ်ဆက်ပါတယ် · Goodbye"), c("d", "ကောင်းသောညပါ · Good night")],
      "c",
      bi("再见 (zàijiàn) = နှုတ်ဆက်ပါတယ်။", "再见 (zàijiàn) means goodbye."),
    ),
    match(
      "d01-q4",
      bi("“没关系” နှင့် အနီးစပ်ဆုံး အဓိပ္ပာယ်က ဘယ်ဟာလဲ?", "Which is closest in meaning to 没关系?"),
      [c("a", "ကိစ္စမရှိပါဘူး · It's okay"), c("b", "တစ်ခုမေးပါရစေ · Excuse me"), c("c", "မနက်ခင်း မင်္ဂလာပါ · Good morning"), c("d", "ရပါတယ် · You're welcome")],
      "a",
      bi("没关系 (méi guānxi) = ကိစ္စမရှိပါဘူး။", "没关系 (méi guānxi) means it's okay."),
    ),
    mc(
      "d01-q5",
      bi("“မင်္ဂလာပါ” ကို ယဉ်ကျေးစွာ ပြောလိုလျှင် ဘယ်ဟာသုံးလဲ?", "Which is the polite form of hello?"),
      [c("a", "你好 · nǐ hǎo"), c("b", "您好 · nín hǎo"), c("c", "晚安 · wǎn'ān"), c("d", "早上好 · zǎoshang hǎo")],
      "b",
      bi("您好 (nín hǎo) သည် ပို၍ ယဉ်ကျေးသော မင်္ဂလာပါ ဖြစ်သည်။", "您好 (nín hǎo) is the polite form of hello."),
    ),
  ],
};
