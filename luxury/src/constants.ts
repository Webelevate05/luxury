import { Dress } from './types';

export const DRESSES: Dress[] = [
  {
    id: '1',
    name: 'Silk Evening Gown',
    price: 2400,
    category: 'Evening',
    description: 'A floor-length silk gown with a delicate drape and an open back, perfect for gala events.',
    imagePrompt: 'A high-end luxury silk evening gown in deep emerald green, minimalist Prada style, studio lighting, elegant drape, 8k resolution',
    reviews: [
      { id: 'r1', author: 'Sophia L.', rating: 5, comment: 'Absolutely stunning. The fabric feels like a second skin.', date: '2024-01-15' },
      { id: 'r2', author: 'Isabella M.', rating: 4, comment: 'Beautiful fit, though slightly longer than expected.', date: '2024-02-10' }
    ]
  },
  {
    id: '2',
    name: 'Minimalist Cocktail Dress',
    price: 1850,
    category: 'Cocktail',
    description: 'A sharp, architectural cocktail dress in midnight black, featuring clean lines and a structured silhouette.',
    imagePrompt: 'A minimalist black luxury cocktail dress, architectural silhouette, Prada aesthetic, high-end fashion photography, clean background',
    reviews: [
      { id: 'r3', author: 'Emma W.', rating: 5, comment: 'The perfect little black dress. So sophisticated.', date: '2024-02-20' }
    ]
  },
  {
    id: '3',
    name: 'Satin Slip Dress',
    price: 1200,
    category: 'Daywear',
    description: 'An effortless champagne-colored satin slip dress that transitions perfectly from day to night.',
    imagePrompt: 'A champagne satin slip dress, luxury fashion, minimalist Prada style, soft natural lighting, elegant and simple',
    reviews: []
  },
  {
    id: '4',
    name: 'Velvet Gala Gown',
    price: 3200,
    category: 'Evening',
    description: 'Rich burgundy velvet gown with a subtle train and structured shoulders.',
    imagePrompt: 'A burgundy velvet luxury gala gown, structured shoulders, Prada style, dramatic lighting, high fashion',
    reviews: [
      { id: 'r4', author: 'Charlotte K.', rating: 5, comment: 'Wore this to a premiere and felt like royalty.', date: '2024-03-05' }
    ]
  },
  {
    id: '5',
    name: 'Tweed Shift Dress',
    price: 1550,
    category: 'Daywear',
    description: 'A modern take on the classic tweed dress, with metallic accents and a tailored fit.',
    imagePrompt: 'A luxury tweed shift dress with metallic accents, modern Prada aesthetic, clean lines, high-end fashion',
    reviews: []
  },
  {
    id: '6',
    name: 'Organza Party Dress',
    price: 2100,
    category: 'Cocktail',
    description: 'Sheer organza layers create a ethereal silhouette in this soft blush party dress.',
    imagePrompt: 'A blush organza luxury party dress, ethereal layers, Prada style, soft lighting, delicate silhouette',
    reviews: []
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    text: "L'ÉLÉGANCE has redefined my wardrobe. The attention to detail and the quality of the fabrics are unparalleled.",
    author: "Alexandra V.",
    role: "Fashion Editor"
  },
  {
    id: 't2',
    text: "Every piece I've ordered feels like it was made specifically for me. The minimalist aesthetic is exactly what I was looking for.",
    author: "Elena R.",
    role: "Creative Director"
  }
];
