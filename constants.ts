
import { InstagramPost, Campaign, Template, TemplateType, AnalyticsData, StoriesAutomation, InstagramAccount, InstagramStory, ScheduledPost } from './types';

export const MOCK_POSTS: InstagramPost[] = Array.from({ length: 18 }, (_, i) => ({
  id: `1789569566800${i}`,
  mediaUrl: `https://picsum.photos/id/${10 + i}/300/300`,
  caption: `Esta é a legenda do post de exemplo número ${i + 1}. Falando sobre as novidades da semana e como aproveitar ao máximo. #novidades #marketingdigital`,
}));

export const MOCK_ACTIVE_STORIES: InstagramStory[] = [
  { id: 's1', mediaUrl: 'https://picsum.photos/id/101/200/355', expiresAt: '22 horas restantes' },
  { id: 's2', mediaUrl: 'https://picsum.photos/id/102/200/355', expiresAt: '15 horas restantes' },
  { id: 's3', mediaUrl: 'https://picsum.photos/id/103/200/355', expiresAt: '8 horas restantes' },
  { id: 's4', mediaUrl: 'https://picsum.photos/id/104/200/355', expiresAt: '2 horas restantes' },
];

export const MOCK_TEMPLATES: Template[] = [
  { id: 't1', name: 'DM Padrão - Link', type: TemplateType.INITIAL_DM, content: 'Olá! Vi seu comentário e te chamei aqui para enviar o link especial que prometi. ✨' },
  { id: 't2', name: 'Resposta Comentário - Genérico', type: TemplateType.COMMENT, content: 'Que bom que gostou! Te chamei na DM com mais informações. 😉' },
  { id: 't3', name: 'DM Final - Agradecimento', type: TemplateType.FINAL_DM, content: 'Prontinho! O link é este: [SEU LINK AQUI]. Qualquer dúvida, estou à disposição!' },
  { id: 't4', name: 'DM Stories - Menção', type: TemplateType.INITIAL_DM, content: 'Eba! Adorei a menção! Muito obrigado por compartilhar. 🚀' },
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 'c1',
    name: 'Campanha de Lançamento #1',
    postId: MOCK_POSTS[0].id,
    postCaption: MOCK_POSTS[0].caption,
    postImageUrl: MOCK_POSTS[0].mediaUrl,
    comments: 1204,
    dms: 987,
    linkClicks: 754,
    isActive: true,
    rules: [
      { id: 'r1', keyword: 'QUERO', commentResponseTemplateId: 't2', initialDmTemplateId: 't1', finalDmTemplateId: 't3' },
      { id: 'r2', keyword: 'LINK', commentResponseTemplateId: 't2', initialDmTemplateId: 't1', finalDmTemplateId: 't3' },
    ],
  },
  {
    id: 'c2',
    name: 'Divulgação E-book Gratuito',
    postId: MOCK_POSTS[2].id,
    postCaption: MOCK_POSTS[2].caption,
    postImageUrl: MOCK_POSTS[2].mediaUrl,
    comments: 876,
    dms: 654,
    linkClicks: 512,
    isActive: false,
    rules: [
      { id: 'r3', keyword: 'EBOOK', commentResponseTemplateId: 't2', initialDmTemplateId: 't1', finalDmTemplateId: 't3' },
    ],
  },
];

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
tomorrow.setHours(9, 30, 0, 0);

const dayAfterTomorrow = new Date();
dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 2);
dayAfterTomorrow.setHours(18, 0, 0, 0);


export const MOCK_SCHEDULED_POSTS: ScheduledPost[] = [
    {
        id: 'sch1',
        mediaUrl: 'https://picsum.photos/id/30/300/300',
        caption: 'Grande anúncio amanhã! Fiquem ligados. #lançamento #novidade',
        scheduledAt: tomorrow.toISOString(),
    },
    {
        id: 'sch2',
        mediaUrl: 'https://picsum.photos/id/31/300/300',
        caption: 'Uma dica rápida para inspirar sua tarde de trabalho. #produtividade #dicas',
        scheduledAt: dayAfterTomorrow.toISOString(),
    }
];


export const MOCK_ANALYTICS: AnalyticsData = {
  kpis: [
    { title: 'Interações Automatizadas (Mês)', value: '13,450', change: '+15.2%', changeType: 'increase' },
    { title: 'Post com Melhor Performance', value: 'Lançamento #1', change: '1.2k comentários', changeType: 'increase' },
    { title: 'Palavra-Chave Mais Acionada', value: 'QUERO', change: '7.8k vezes', changeType: 'increase' },
    { title: 'Taxa de Conversão Média', value: '78%', change: '-2.1%', changeType: 'decrease' },
  ],
  performanceChart: [
    { name: 'Semana 1', comentarios: 1200, dms: 900 },
    { name: 'Semana 2', comentarios: 2300, dms: 1800 },
    { name: 'Semana 3', comentarios: 1800, dms: 1500 },
    { name: 'Semana 4', comentarios: 3200, dms: 2800 },
    { name: 'Semana 5', comentarios: 2500, dms: 2200 },
    { name: 'Semana 6', comentarios: 4100, dms: 3500 },
  ],
};

export const MOCK_STORIES_AUTOMATION: StoriesAutomation = {
  mentions: {
    enabled: true,
    message: 'Eba! Adorei a menção! Muito obrigado por compartilhar. 🚀 Fico feliz que esteja acompanhando o conteúdo!',
  },
  replies: {
    enabled: true,
    rules: [
      {
        id: 'rule1',
        type: 'story',
        storyId: MOCK_ACTIVE_STORIES[1].id,
        storyMediaUrl: MOCK_ACTIVE_STORIES[1].mediaUrl,
        keywords: 'PROMO, QUERO',
        message: 'Oi! Vi que você respondeu nosso story sobre a promoção. Aqui está seu cupom: PROMO15'
      },
      {
        id: 'rule2',
        type: 'global',
        keywords: 'ajuda, suporte, dúvida',
        message: 'Obrigado por responder ao nosso Story! Recebemos sua dúvida e nossa equipe de suporte entrará em contato em breve.'
      }
    ]
  },
};

export const MOCK_INSTAGRAM_ACCOUNT: InstagramAccount = {
  username: '@automacao.pro',
  profilePic: 'https://i.pravatar.cc/150?u=instagram'
};
