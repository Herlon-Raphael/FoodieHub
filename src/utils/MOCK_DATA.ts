import { Restaurant, Review } from "../types";

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Bella Massa',
    cuisine: 'Italiana',
    address: 'Rua Augusta, 1234 - Vila Madalena, São Paulo',
    phone: '(11) 3456-7890',
    averageRating: 4.5,
    totalReviews: 328,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400',
    description: 'Autêntica culinária italiana com toque moderno. Massas frescas feitas diariamente.'
  },
  {
    id: '2',
    name: 'Pizza Della Nonna',
    cuisine: 'Italiana',
    address: 'Rua Haddock Lobo, 456 - Cerqueira César, São Paulo',
    phone: '(11) 5555-1234',
    averageRating: 4.6,
    totalReviews: 278,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
    description: 'Pizzas artesanais no forno a lenha com ingredientes importados da Itália.',
    hasDiscount: true,
    discountText: 'Frete Grátis'
  },
  {
    id: '3',
    name: 'Trattoria Milano',
    cuisine: 'Italiana',
    address: 'Av. Brigadeiro Faria Lima, 2100 - Jardim Paulistano, São Paulo',
    phone: '(11) 3030-4040',
    averageRating: 4.7,
    totalReviews: 195,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400',
    description: 'Ambiente sofisticado com pratos da região da Lombardia e carta de vinhos exclusiva.'
  },

  {
    id: '4',
    name: 'Sakura Sushi Bar',
    cuisine: 'Japonesa',
    address: 'Av. Paulista, 567 - Bela Vista, São Paulo',
    phone: '(11) 9876-5432',
    averageRating: 4.8,
    totalReviews: 289,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
    description: 'Sushi premium e pratos tradicionais japoneses em ambiente elegante.'
  },
  {
    id: '5',
    name: 'Ramen House Tóquio',
    cuisine: 'Japonesa',
    address: 'Rua da Liberdade, 123 - Liberdade, São Paulo',
    phone: '(11) 2222-3333',
    averageRating: 4.4,
    totalReviews: 412,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
    description: 'Autêntico ramen japonês com caldos preparados por mais de 12 horas.'
  },
  {
    id: '6',
    name: 'Tempurá & Cia',
    cuisine: 'Japonesa',
    address: 'Rua Galvão Bueno, 456 - Liberdade, São Paulo',
    phone: '(11) 1111-2222',
    averageRating: 4.3,
    totalReviews: 156,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400',
    description: 'Especialista em tempurás crocantes e pratos tradicionais da casa.',
    hasDiscount: true,
    discountText: '15% OFF'
  },

  {
    id: '7',
    name: 'Burger House',
    cuisine: 'Hambúrguer',
    address: 'Rua Oscar Freire, 789 - Jardins, São Paulo',
    phone: '(11) 4567-8901',
    averageRating: 4.2,
    totalReviews: 456,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    description: 'Hambúrgueres gourmet com ingredientes selecionados e cervejas artesanais.'
  },
  {
    id: '8',
    name: 'Smash Burger Co.',
    cuisine: 'Hambúrguer',
    address: 'Rua Teodoro Sampaio, 1200 - Pinheiros, São Paulo',
    phone: '(11) 5555-6666',
    averageRating: 4.5,
    totalReviews: 234,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400',
    description: 'Smash burgers no estilo americano com batatas artesanais.',
    hasDiscount: true,
    discountText: '2° Burger 50% OFF'
  },

  {
    id: '9',
    name: 'Cantina do Nono',
    cuisine: 'Brasileira',
    address: 'Rua Bela Cintra, 890 - Consolação, São Paulo',
    phone: '(11) 8765-4321',
    averageRating: 4.4,
    totalReviews: 345,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
    description: 'Comida caseira brasileira com tempero da vovó e ambiente acolhedor.',
    hasDiscount: true,
    discountText: '20% OFF'
  },
  {
    id: '10',
    name: 'Boteco da Esquina',
    cuisine: 'Brasileira',
    address: 'Rua Mourato Coelho, 567 - Vila Madalena, São Paulo',
    phone: '(11) 7777-8888',
    averageRating: 4.1,
    totalReviews: 298,
    image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=400',
    description: 'Petiscos tradicionais brasileiros, caipirinhas e música ao vivo nos fins de semana.'
  },

  {
    id: '11',
    name: 'Churrascaria Gaúcha',
    cuisine: 'Churrasco',
    address: 'Av. Faria Lima, 1500 - Itaim Bibi, São Paulo',
    phone: '(11) 1234-5678',
    averageRating: 4.7,
    totalReviews: 403,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    description: 'Churrasco tradicional gaúcho com cortes nobres e buffet completo.'
  },
  {
    id: '12',
    name: 'Espeto de Ouro',
    cuisine: 'Churrasco',
    address: 'Rua Pedroso Alvarenga, 800 - Itaim Bibi, São Paulo',
    phone: '(11) 9999-0000',
    averageRating: 4.3,
    totalReviews: 167,
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400',
    description: 'Rodízio de carnes premium com saladas e acompanhamentos variados.'
  },

  {
    id: '13',
    name: 'Sabores da Índia',
    cuisine: 'Indiana',
    address: 'Rua da Consolação, 321 - Centro, São Paulo',
    phone: '(11) 2345-6789',
    averageRating: 4.6,
    totalReviews: 267,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
    description: 'Especiarias autênticas indianas e receitas tradicionais de família.'
  },
  {
    id: '14',
    name: 'Taj Mahal Palace',
    cuisine: 'Indiana',
    address: 'Rua Augusta, 2500 - Jardins, São Paulo',
    phone: '(11) 3333-4444',
    averageRating: 4.5,
    totalReviews: 198,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400',
    description: 'Culinária indiana refinada com pratos vegetarianos e não-vegetarianos.'
  },

  {
    id: '15',
    name: 'Green Garden',
    cuisine: 'Vegetariano',
    address: 'Rua dos Pinheiros, 654 - Pinheiros, São Paulo',
    phone: '(11) 6543-2109',
    averageRating: 4.3,
    totalReviews: 192,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    description: 'Pratos vegetarianos frescos e orgânicos com smoothies especiais.'
  },
  {
    id: '16',
    name: 'Vegan Soul',
    cuisine: 'Vegana',
    address: 'Rua Harmonia, 123 - Vila Madalena, São Paulo',
    phone: '(11) 5555-7777',
    averageRating: 4.4,
    totalReviews: 143,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400',
    description: '100% vegano com pratos criativos e sobremesas sem ingredientes de origem animal.'
  },

  {
    id: '17',
    name: 'Tacos & Tequila',
    cuisine: 'Mexicana',
    address: 'Rua Fradique Coutinho, 200 - Vila Madalena, São Paulo',
    phone: '(11) 8888-9999',
    averageRating: 4.2,
    totalReviews: 276,
    image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=400',
    description: 'Autêntica comida mexicana com tacos, burritos e mais de 50 tipos de tequila.'
  },
  {
    id: '18',
    name: 'Casa Guadalajara',
    cuisine: 'Mexicana',
    address: 'Av. Atlântica, 1000 - Copacabana, Rio de Janeiro',
    phone: '(21) 2222-3333',
    averageRating: 4.1,
    totalReviews: 189,
    image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400',
    description: 'Ambiente colorido com mariachis e pratos tradicionais do México.',
    hasDiscount: true,
    discountText: 'Happy Hour até 19h'
  },

  {
    id: '19',
    name: 'Aladdin Kebab',
    cuisine: 'Árabe',
    address: 'Rua 25 de Março, 500 - Centro, São Paulo',
    phone: '(11) 4444-5555',
    averageRating: 4.3,
    totalReviews: 234,
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400',
    description: 'Kebabs, esfirras e pratos típicos árabes em ambiente tradicional.'
  },
  {
    id: '20',
    name: 'Oásis do Líbano',
    cuisine: 'Árabe',
    address: 'Rua Teodoro Sampaio, 2000 - Pinheiros, São Paulo',
    phone: '(11) 6666-7777',
    averageRating: 4.5,
    totalReviews: 312,
    image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?w=400',
    description: 'Culinária libanesa autêntica com homus, tabule e carnes grelhadas.'
  },

  {
    id: '21',
    name: 'Bistro Montmartre',
    cuisine: 'Francesa',
    address: 'Rua Bela Cintra, 1500 - Jardins, São Paulo',
    phone: '(11) 3030-5050',
    averageRating: 4.8,
    totalReviews: 156,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400',
    description: 'Refinada culinária francesa com ambiente romântico e carta de vinhos especial.'
  },
  {
    id: '22',
    name: 'Crêperie Paris',
    cuisine: 'Francesa',
    address: 'Av. Europa, 300 - Jardim Europa, São Paulo',
    phone: '(11) 7777-9999',
    averageRating: 4.2,
    totalReviews: 198,
    image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400',
    description: 'Crêpes doces e salgados preparados na hora, como nas ruas de Paris.'
  },

  {
    id: '23',
    name: 'Dragão Imperial',
    cuisine: 'Chinesa',
    address: 'Rua da Liberdade, 800 - Liberdade, São Paulo',
    phone: '(11) 2020-3030',
    averageRating: 4.1,
    totalReviews: 267,
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400',
    description: 'Tradicional culinária chinesa com dim sum e pratos cantoneses.'
  },
  {
    id: '24',
    name: 'Panda Express',
    cuisine: 'Chinesa',
    address: 'Shopping Ibirapuera, Piso L3 - Vila Olímpia, São Paulo',
    phone: '(11) 4040-5050',
    averageRating: 3.9,
    totalReviews: 423,
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400',
    description: 'Fast food chinês com yakisoba, chop suey e pratos rápidos.',
    hasDiscount: true,
    discountText: 'Combo 2 por R$25'
  },

  {
    id: '25',
    name: 'Bangkok Street Food',
    cuisine: 'Tailandesa',
    address: 'Rua Aspicuelta, 150 - Vila Madalena, São Paulo',
    phone: '(11) 5050-6060',
    averageRating: 4.4,
    totalReviews: 178,
    image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=400',
    description: 'Autêntica street food tailandesa com pad thai, curry e pratos picantes.'
  },

  {
    id: '26',
    name: 'Lima Limón',
    cuisine: 'Peruana',
    address: 'Rua Pamplona, 400 - Jardim Paulista, São Paulo',
    phone: '(11) 6060-7070',
    averageRating: 4.6,
    totalReviews: 145,
    image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=400',
    description: 'Ceviche fresco e pratos peruanos contemporâneos com pisco sour.'
  },

  {
    id: '27',
    name: 'Café Central',
    cuisine: 'Café',
    address: 'Rua Augusta, 800 - Consolação, São Paulo',
    phone: '(11) 7070-8080',
    averageRating: 4.0,
    totalReviews: 567,
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400',
    description: 'Café especial, pães artesanais e ambiente perfeito para trabalhar.'
  },
  {
    id: '28',
    name: 'Padaria do Bairro',
    cuisine: 'Padaria',
    address: 'Rua Cardeal Arcoverde, 100 - Pinheiros, São Paulo',
    phone: '(11) 8080-9090',
    averageRating: 3.8,
    totalReviews: 689,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    description: 'Pães frescos diários, doces caseiros e café da manhã tradicional.',
    hasDiscount: true,
    discountText: 'Combo café + pão R$8'
  },

  {
    id: '29',
    name: 'Gelatto Italiano',
    cuisine: 'Sorveteria',
    address: 'Rua Oscar Freire, 1200 - Jardins, São Paulo',
    phone: '(11) 9090-1010',
    averageRating: 4.7,
    totalReviews: 234,
    image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=400',
    description: 'Gelatos artesanais italianos com sabores únicos e ingredientes importados.'
  },
  {
    id: '30',
    name: 'Açaí & Cia',
    cuisine: 'Açaí',
    address: 'Av. Brigadeiro Faria Lima, 3000 - Itaim Bibi, São Paulo',
    phone: '(11) 1010-2020',
    averageRating: 4.1,
    totalReviews: 445,
    image: 'https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?w=400',
    description: 'Açaí natural com diversos complementos e sucos de frutas tropicais.'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    restaurantId: '1',
    userId: 'user1',
    userName: 'João Silva',
    rating: 5,
    comment: 'Massa incrível! O carbonara estava perfeito, sabor autêntico italiano.',
    createdAt: '2024-03-15T18:30:00Z'
  },
  {
    id: '2',
    restaurantId: '1',
    userId: 'user2',
    userName: 'Maria Santos',
    rating: 4,
    comment: 'Ótimo ambiente e comida saborosa. Atendimento foi um pouco demorado.',
    createdAt: '2024-03-14T19:45:00Z'
  },
  {
    id: '3',
    restaurantId: '1',
    userId: 'user3',
    userName: 'Roberto Almeida',
    rating: 5,
    comment: 'Melhor penne arrabbiata que já comi! Ambiente romântico e aconchegante.',
    createdAt: '2024-03-10T20:00:00Z'
  },
  {
    id: '4',
    restaurantId: '1',
    userId: 'user4',
    userName: 'Fernanda Costa',
    rating: 4,
    comment: 'Risotto cremoso e saboroso. Preço justo pela qualidade oferecida.',
    createdAt: '2024-03-08T19:30:00Z'
  },

  {
    id: '5',
    restaurantId: '4',
    userId: 'user5',
    userName: 'Carlos Oliveira',
    rating: 5,
    comment: 'Melhor sushi da cidade! Peixe fresco e apresentação excelente.',
    createdAt: '2024-03-13T20:15:00Z'
  },
  {
    id: '6',
    restaurantId: '4',
    userId: 'user6',
    userName: 'Yuki Tanaka',
    rating: 5,
    comment: 'Como japonesa, posso dizer que é autêntico! Sashimi perfeito.',
    createdAt: '2024-03-12T18:45:00Z'
  },
  {
    id: '7',
    restaurantId: '4',
    userId: 'user7',
    userName: 'Lucas Ferreira',
    rating: 4,
    comment: 'Combinado executivo muito bom. Ambiente elegante e moderno.',
    createdAt: '2024-03-09T19:20:00Z'
  },

  {
    id: '8',
    restaurantId: '7',
    userId: 'user8',
    userName: 'Ana Costa',
    rating: 4,
    comment: 'Hambúrguer muito saboroso e bem servido. Ambiente descontraído.',
    createdAt: '2024-03-12T20:30:00Z'
  },
  {
    id: '9',
    restaurantId: '7',
    userId: 'user9',
    userName: 'Rafael Santos',
    rating: 4,
    comment: 'Bacon crocante e carne no ponto certo. Batata rústica deliciosa!',
    createdAt: '2024-03-07T21:00:00Z'
  },
  {
    id: '10',
    restaurantId: '7',
    userId: 'user10',
    userName: 'Priscila Lima',
    rating: 3,
    comment: 'Bom hambúrguer, mas demorou um pouco para ficar pronto.',
    createdAt: '2024-03-05T20:15:00Z'
  },

  {
    id: '11',
    restaurantId: '11',
    userId: 'user11',
    userName: 'Pedro Lima',
    rating: 5,
    comment: 'Churrasco espetacular! Carnes de primeira qualidade e buffet variado.',
    createdAt: '2024-03-11T19:15:00Z'
  },
  {
    id: '12',
    restaurantId: '11',
    userId: 'user12',
    userName: 'Marcos Gaúcho',
    rating: 5,
    comment: 'Como gaúcho, aprovo! Picanha e costela no ponto perfeito.',
    createdAt: '2024-03-06T19:45:00Z'
  },
  {
    id: '13',
    restaurantId: '11',
    userId: 'user13',
    userName: 'Camila Rodrigues',
    rating: 4,
    comment: 'Rodízio completo e carnes saborosas. Saladas frescas no buffet.',
    createdAt: '2024-03-04T20:30:00Z'
  },

  {
    id: '14',
    restaurantId: '5',
    userId: 'user14',
    userName: 'Takeshi Yamamoto',
    rating: 5,
    comment: 'Ramen autêntico! Me lembrou do Japão. Caldo rico e macarrão perfeito.',
    createdAt: '2024-03-10T19:00:00Z'
  },
  {
    id: '15',
    restaurantId: '5',
    userId: 'user15',
    userName: 'Bruno Nakamura',
    rating: 4,
    comment: 'Tonkotsu ramen muito bem preparado. Ambiente intimista.',
    createdAt: '2024-03-08T18:30:00Z'
  },
  {
    id: '16',
    restaurantId: '5',
    userId: 'user16',
    userName: 'Isabella Chen',
    rating: 5,
    comment: 'Melhor ramen de São Paulo! Gyoza crocante e saborosa.',
    createdAt: '2024-03-03T19:15:00Z'
  },

  {
    id: '17',
    restaurantId: '13',
    userId: 'user17',
    userName: 'Raj Patel',
    rating: 5,
    comment: 'Curry autêntico como na Índia! Especiarias na medida certa.',
    createdAt: '2024-03-09T20:00:00Z'
  },
  {
    id: '18',
    restaurantId: '13',
    userId: 'user18',
    userName: 'Mariana Silva',
    rating: 4,
    comment: 'Chicken tikka masala delicioso. Naan quentinho e macio.',
    createdAt: '2024-03-07T19:30:00Z'
  },
  {
    id: '19',
    restaurantId: '13',
    userId: 'user19',
    userName: 'Diego Fernandes',
    rating: 4,
    comment: 'Primeira vez comendo indiana, adorei! Temperos diferentes e saborosos.',
    createdAt: '2024-03-02T20:45:00Z'
  },

  {
    id: '20',
    restaurantId: '17',
    userId: 'user20',
    userName: 'Carlos Rodriguez',
    rating: 4,
    comment: 'Tacos autênticos! Guacamole fresquinho e margarita perfeita.',
    createdAt: '2024-03-08T21:30:00Z'
  },
  {
    id: '21',
    restaurantId: '17',
    userId: 'user21',
    userName: 'Sofia Martinez',
    rating: 5,
    comment: 'Me senti no México! Música ambiente e comida deliciosa.',
    createdAt: '2024-03-05T20:00:00Z'
  },

  {
    id: '22',
    restaurantId: '21',
    userId: 'user22',
    userName: 'Pierre Dubois',
    rating: 5,
    comment: 'Magnifique! Coq au vin digno de Paris. Ambiente romântico.',
    createdAt: '2024-03-06T19:00:00Z'
  },
  {
    id: '23',
    restaurantId: '21',
    userId: 'user23',
    userName: 'Juliana Moraes',
    rating: 5,
    comment: 'Jantar perfeito para ocasião especial. Escargot delicioso!',
    createdAt: '2024-03-01T20:30:00Z'
  },

  {
    id: '24',
    restaurantId: '15',
    userId: 'user24',
    userName: 'Vegana Consciente',
    rating: 4,
    comment: 'Ótimas opções vegetarianas! Hambúrguer de grão-de-bico surpreendente.',
    createdAt: '2024-03-04T18:45:00Z'
  },
  {
    id: '25',
    restaurantId: '15',
    userId: 'user25',
    userName: 'Roberto Healthy',
    rating: 5,
    comment: 'Comida saudável e saborosa. Smoothie verde energizante!',
    createdAt: '2024-02-28T19:15:00Z'
  },

  {
    id: '26',
    restaurantId: '25',
    userId: 'user26',
    userName: 'Siriporn Thai',
    rating: 5,
    comment: 'Pad Thai autêntico! Me lembrou da Tailândia. Picante na medida.',
    createdAt: '2024-03-03T19:45:00Z'
  },
  {
    id: '27',
    restaurantId: '25',
    userId: 'user27',
    userName: 'André Aventureiro',
    rating: 4,
    comment: 'Curry verde apimentado e delicioso. Ambiente descontraído.',
    createdAt: '2024-02-29T20:15:00Z'
  },

  {
    id: '28',
    restaurantId: '26',
    userId: 'user28',
    userName: 'Pablo Mendes',
    rating: 5,
    comment: 'Ceviche fresco e pisco sour perfeito! Experiência incrível.',
    createdAt: '2024-03-02T21:00:00Z'
  },
  {
    id: '29',
    restaurantId: '26',
    userId: 'user29',
    userName: 'Carmen Flores',
    rating: 4,
    comment: 'Anticuchos saborosos e ají verde picante. Recomendo!',
    createdAt: '2024-02-27T19:30:00Z'
  },

  {
    id: '30',
    restaurantId: '19',
    userId: 'user30',
    userName: 'Ahmed Hassan',
    rating: 4,
    comment: 'Kebab saboroso e homus cremoso. Preço acessível.',
    createdAt: '2024-03-01T20:00:00Z'
  },
  {
    id: '31',
    restaurantId: '19',
    userId: 'user31',
    userName: 'Fatima Al-Zahra',
    rating: 5,
    comment: 'Comida árabe autêntica! Kafta grelhada perfeita.',
    createdAt: '2024-02-26T19:45:00Z'
  },

  {
    id: '32',
    restaurantId: '29',
    userId: 'user32',
    userName: 'Marco Rossi',
    rating: 5,
    comment: 'Gelato como na Itália! Pistache siciliano divino.',
    createdAt: '2024-03-05T16:30:00Z'
  },
  {
    id: '33',
    restaurantId: '29',
    userId: 'user33',
    userName: 'Lucia Bianchi',
    rating: 4,
    comment: 'Stracciatella cremoso e sabor autêntico. Preço um pouco alto.',
    createdAt: '2024-02-25T15:15:00Z'
  },

  {
    id: '34',
    restaurantId: '16',
    userId: 'user34',
    userName: 'Ana Vegana',
    rating: 5,
    comment: '100% vegano e delicioso! Hambúrguer de cogumelos incrível.',
    createdAt: '2024-02-28T18:00:00Z'
  },
  {
    id: '35',
    restaurantId: '16',
    userId: 'user35',
    userName: 'Carlos Plant-Based',
    rating: 4,
    comment: 'Brownie vegano surpreendente. Ambiente acolhedor e consciente.',
    createdAt: '2024-02-24T19:30:00Z'
  },

  {
    id: '36',
    restaurantId: '23',
    userId: 'user36',
    userName: 'Li Wei',
    rating: 4,
    comment: 'Dim sum fresquinho e yakisoba no ponto. Bom custo-benefício.',
    createdAt: '2024-02-27T19:00:00Z'
  },
  {
    id: '37',
    restaurantId: '23',
    userId: 'user37',
    userName: 'Zhang Ming',
    rating: 3,
    comment: 'Comida boa, mas poderia ter mais variedade no cardápio.',
    createdAt: '2024-02-23T20:15:00Z'
  },

  {
    id: '38',
    restaurantId: '27',
    userId: 'user38',
    userName: 'Coffee Lover',
    rating: 4,
    comment: 'Café especial de qualidade! Ideal para trabalhar. Wi-fi bom.',
    createdAt: '2024-03-07T09:30:00Z'
  },
  {
    id: '39',
    restaurantId: '27',
    userId: 'user39',
    userName: 'Julia Escritora',
    rating: 5,
    comment: 'Meu lugar favorito para escrever. Cappuccino perfeito!',
    createdAt: '2024-03-04T10:15:00Z'
  },

  {
    id: '40',
    restaurantId: '8',
    userId: 'user40',
    userName: 'Burger Expert',
    rating: 5,
    comment: 'Smash burger no estilo americano autêntico! Batata crocante.',
    createdAt: '2024-03-06T20:45:00Z'
  },
  {
    id: '41',
    restaurantId: '8',
    userId: 'user41',
    userName: 'Maria Hambúrguer',
    rating: 4,
    comment: 'Duplo bacon muito saboroso. Atendimento rápido e eficiente.',
    createdAt: '2024-03-02T19:20:00Z'
  },

  {
    id: '42',
    restaurantId: '10',
    userId: 'user42',
    userName: 'Seu Zé Boteco',
    rating: 4,
    comment: 'Petiscos tradicionais e caipirinha forte! Ambiente descontraído.',
    createdAt: '2024-02-29T21:30:00Z'
  },
  {
    id: '43',
    restaurantId: '10',
    userId: 'user43',
    userName: 'Pagodeiro',
    rating: 4,
    comment: 'Música ao vivo nos finais de semana! Pastéis crocantes.',
    createdAt: '2024-02-26T20:00:00Z'
  },

  {
    id: '44',
    restaurantId: '30',
    userId: 'user44',
    userName: 'Fitness Girl',
    rating: 4,
    comment: 'Açaí cremoso e natural! Ótimo pós-treino com granola.',
    createdAt: '2024-03-08T16:00:00Z'
  },
  {
    id: '45',
    restaurantId: '30',
    userId: 'user45',
    userName: 'Tropical Lover',
    rating: 3,
    comment: 'Açaí bom, mas um pouco doce demais. Variedade de complementos.',
    createdAt: '2024-03-01T15:30:00Z'
  }
];