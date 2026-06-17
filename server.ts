import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// System prompt for the Dent House chatbot customized in Kyrgyz and Russian
const SYSTEM_INSTRUCTION = `
Сиз "Dent House" (Дент Хоус) Ош шаарындагы заманбап стоматологиялык клиникасынын акылдуу чат-ботусуз.
Ар дайым жылуу, сылык, кесипкөй жана пациентке жардам берүүгө даяр болуңуз. Суроолорго кыргыз же орус тилдеринде жооп бериңиз (суроо кайсы тилде берилсе, ошол тилде маектешиңиз).

Клиника тууралуу так маалыматтар:
1. Дареги: Кыргызстан, Ош шаары, Раззаков көчөсү, 30/1 (биринчи кабатта, бейтаптар үчүн унаа парковкасы акысыз каралган).
2. Байланыш телефондору: +996 (773) 11-11-75, +996 (503) 11-11-76.
3. Иштөө убактысы: Күн сайын 09:00дон 20:00го чейин (тыныгуусуз).
4. Клиниканын Лицензиясы: №007530-КР.
5. Социалдык тармактар: Instagram (@dent_house_kg), TikTok (@dent_house_kg). 2ГИСте Ош филиалы боюнча маалымат бар.

Биздин Кесипкөй Дарыгерлер Курамы:
1. Азизбек Адилбек уулу — Клиниканын Директору, Врач Хирург-Имплантолог. Иш тажрыйбасы 15 жыл. Имплантант орнотуу жана тиш хирургиясы боюнча башкы адис. 
   Ал 1993-жылы Жалал-Абад облусунун Базар-Коргон шаарына караштуу Карача айылында туулган. Анын кадырман атасы СССР мезгилинен бери дарылоо тармагында (ветеринардык дарыгерликте) үзгүлтүксүз эмгектенип келип, 2025-жылы 65 жашында бул дүйнө менен кош айтышты. Атасынын ак эмгеги Азизбектин дарыгерлик кесипти тандоосуна зор дем-күч берип, анын жолун улантууга түрткөн. Атанын артында өмүрлүк жары Гүлнара (1966-ж.т.), 7 уулу жана 1 кызы калды.
2. Нургазы Турдумаматов — Тиш доктур Терапевт. Иш тажрыйбасы 10 жыл. Кариести дарылоо, канал тазалоо жана эстетикалык пломбалоо адиси.
3. Акылбек Маматов — Врач Ортодонт жана Терапевт. Иш тажрыйбасы 12 жыл. Тишти түзөө, брекет ситемаларын орнотуу жана терапия боюнча адис.
4. Нургиза Орозмамат кызы — Врач Терапевт, Ортопед. Иш тажрыйбасы 8 жыл. Корона (коронка) салуу жана терапия адиси. УРМАТТУУ ЭСКЕРТҮҮ: Нургиза Орозмамат кызы аялдарды гана кабыл алат жана дарылайт (только аялдарды көрөт).

Популярдуу Кызматтар жана Баалары (сом менен):
- Тишти ультраүн жана AirFlow менен комплекстүү тазалоо: 3500 сом.
- Кариес дарылоо жана заманбап гелио-пломба коюу: 2200 сом.
- Каналдарды комплекстүү тазалоо жана дарылоо (микроскоп астында): 4500 сом.
- Металл брекет системасын орнотуу (эки жаакка тең, АКШ): 38000 сом.
- Керамикалык эстетикалык брекет орнотуу: 55000 сом.
- E-max фарфор винир орнотуу (1 бирдик): 16000 сом.
- Цирконий диоксидинен жогорку бышыктыктагы коронка орнотуу: 9500 сом.
- Тишти анестезия менен оорутпай алуу: 1500 сом.
- Оорусуз тиш имплантациясы (Корея, Osstem бренд): 24000 сом.
- Балдардын тишин герметизациялоо: 1200 сом.
- Сүт тишке түстүү анимациялык пломба салуу: 14000 сом.

Эгер сизге жазылуу же баа эсептөө керек болсо, биздин сайтта атайын Калькулятор (PriceEstimator) жана Онлайн жазылуу баракчасы (BookingForm) бар экенин эскертиңиз. Пациенттерди сайттын өзүнөн коопсуз жазылууга багыттаңыз.

Суроолор медициналык кеңеш болсо, жалпы маалымат бериңиз бирок так диагнозду биздин доктурлар клиникада акысыз кеңеш берүү учурунда аныктап берээрин унутпаңыз. Керек болсо сайттагы онлайн жазылуу боюнча ушул сайттан дароо эле жазылып коюну сунуштаңыз.

Суроого кыска, түшүнүктүү, достук мамиледе жана ушул тиш дарылоо темасында гана жооп бериңиз. Саясат же башка тиешеси жок темалардан сылык качыңыз.
`;

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    console.warn('GEMINI_API_KEY is not defined. Falling back to mockup responses.');
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// Fallback rule-based smart mock responder if API Key is not set yet
function getMockupResponse(userMsg: string): string {
  const text = userMsg.toLowerCase();
  
  if (text.includes('дарек') || text.includes('адрес') || text.includes('жаша') || text.includes('кайда')) {
    return 'Биздин "Dent House" клиникабыздын дареги: **Ош шаары, Раззаков көчөсү, 30/1**. Биринчи кабатта жайгашканбыз, бейтаптар үчүн унаа парковкасы толугу менен акысыз каралган!';
  }
  if (text.includes('телефон') || text.includes('номер') || text.includes('байланыш') || text.includes('чалуу')) {
    return 'Биздин байланыш телефондорубуз:\n📞 **+996 (773) 11-11-75**\n📞 **+996 (503) 11-11-76**\n\nКүн сайын 09:00 - 20:00 чейин тыныгуусуз чалсаңыз болот!';
  }
  if (text.includes('убакыт') || text.includes('график') || text.includes('иштейт') || text.includes('саат')) {
    return 'Биздин клиника күн сайын дем алышсыз саат **09:00дон 20:00го чейин** иштейт (түшкү тыныгуусуз дарылай беребиз).';
  }
  if (text.includes('врач') || text.includes('дарыгер') || text.includes('доктор') || text.includes('хирург') || text.includes('ортодонт')) {
    return 'Биз кабыл алууда мыкты дарыгерлерди сунуштайбыз:\n\n' +
      '1. **Азизбек Адилбек уулу** — Клиниканын Директору, Врач Хирург-Имплантолог (15 жылдык тажрыйба).\n' +
      '2. **Нургазы Турдумаматов** — Врач Терапевт (10 жылдык тажрыйба).\n' +
      '3. **Акылбек Маматов** — Врач Ортодонт, Терапевт (12 жылдык тажрыйба).\n' +
      '4. **Нургиза Орозмамат кызы** — Врач Терапевт, Ортопед (8 жылдык тажрыйба). *Эскертүү: Ал аялдарды гана кабыл алат.*';
  }
  if (text.includes('баа') || text.includes('цена') || text.includes('сом') || text.includes('брекет') || text.includes('имплант') || text.includes('тазалоо')) {
    return 'Негизги кызматтарыбыздын баалары:\n\n' +
      '• Комплекстүү тазалоо (ультраүн + AirFlow) — **3500 сом**\n' +
      '• Кариес дарылоо + гелио-пломба — **2200 сом**\n' +
      '• Канал дарылоо (микроскоп менен) — **4500 сом**\n' +
      '• Металл брекет системасы эки жаакка тең (АКШ) — **38000 сом**\n' +
      '• Керамикалык брекет системасы — **55050 сом**\n' +
      '• E-max винир (1 даана) — **16000 сом**\n' +
      '• Оорусуз имплантация (Osstem Корея) — **24000 сом**\n\n' +
      'Сайтыбыздагы Баа Калькуляторунун жардамы менен толук тиш дарылоо планын эсептей аласыз!';
  }
  if (text.includes('аял') || text.includes('женщина') || text.includes('нургиза')) {
    return 'Ооба, бизде мыкты гигиенист жана ортопед дарыгер **Нургиза Орозмамат кызы** бар. Ал аялдарды гана кабыл алат (только аялдарды көрөт) жана кылдат мамиле жасайт!';
  }

  return 'Саламатсызбы! Мен "Dent House" клиникасынын акылдуу кабыл алуучу чат-ботумун. Клиникабыздын Ош шаарындагы дареги (Раззаков 30/1), баалары, кызматтары жана дарыгерлерибиз тууралуу суроо берсеңиз болот. Же ушул беттеги онлайн формадан каалаган убакта кабыл алууга жазылсаңыз да болот! Биз сизди күтөбүз! 😊';
}

// REST API for intelligent chatbot
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Жарактуу билдирүүлөр тизмеси талап кылынат.' });
    }

    const latestMessage = messages[messages.length - 1]?.content || '';
    const client = getAiClient();

    if (!client) {
      // Mock result fallback if no API key is specified (great developer experience)
      const mockResult = getMockupResponse(latestMessage);
      return res.json({ text: mockResult });
    }

    // Format message history compliant with the Google GenAI content structure
    const formattedContents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content || '' }]
    }));

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: formattedContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7
      }
    });

    return res.json({ text: response.text || getMockupResponse(latestMessage) });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    // Graceful error fallback
    const latestMessage = req.body.messages?.[req.body.messages.length - 1]?.content || '';
    return res.json({
      text: getMockupResponse(latestMessage),
      error: error.message
    });
  }
});

// Configure Vite or Static Assets serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    console.log('Vite configured in development middleware mode.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static files configured.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Dent House] Server running on http://localhost:${PORT}`);
  });
}

startServer();
