# FoodieHub 🍽️

**Sua mesa, sua escolha! ✨**

Um aplicativo React Native moderno e inteligente para descobrir, avaliar e explorar restaurantes incríveis. Construído com TypeScript, Expo e recursos para recomendações personalizadas.

## ✨ Funcionalidades Principais

### 🎯 Experiência Personalizada
- **Recomendações com IA**: Sistema inteligente que aprende com suas preferências e sugere restaurantes baseado no seu perfil gastronômico
- **Tela de Carregamento Animada**: Splash screen divertida com comidas "voando" e o nome chiclete do app

### 🍽️ Exploração de Restaurantes
- **Browse Inteligente**: Lista de restaurantes com nomes, tipos de culinária e avaliações médias
- **Categorias Horizontais**: Navegação por tipos de culinária (Italiana, Japonesa, Brasileira, etc.)
- **Pesquisas Populares**: Sugestões baseadas em tendências e preferências dos usuários
- **Filtros Avançados**: Filtre por culinária, avaliação, preço e distância

### 📖 Detalhes e Avaliações
- **Informações Completas**: Visualize detalhes dos restaurantes com avaliações existentes
- **Sistema de Reviews**: Escreva e envie avaliações com classificação de 1-5 estrelas
- **Análise de Sentimentos**: Comentários categorizados automaticamente

### 🔍 Busca e Descoberta
- **Busca Inteligente**: Encontre restaurantes por nome ou culinária
- **Resultados em Tempo Real**: Sugestões instantâneas durante a digitação
- **Buscas rápidas**: Acesso rápido às principais categorias

### 📞 Conectividade
- **Chamadas Diretas**: Ligue para restaurantes diretamente do app
- **Pull-to-Refresh**: Atualize dados com gesto simples
- **Loading States**: Feedback visual durante carregamento de dados

## 🛠 Stack Tecnológico

### Core Technologies
- **React Native** com **TypeScript** - Framework mobile multiplataforma
- **Expo** - Plataforma de desenvolvimento e build
- **React Context API** - Gerenciamento de estado para temas
- **React Hooks Customizados** - Lógica de negócio reutilizável

### Arquitetura e Padrões
- **Component-Based Architecture** - Componentes reutilizáveis e modulares
- **Service Layer Pattern** - Separação clara entre UI e lógica de dados
- **Custom Hooks Pattern** - Encapsulamento de lógica complexa
- **Mock API Services** - Simulação realista de APIs para desenvolvimento

### Recursos Avançados
- **Sistema de IA para Recomendações** - Algoritmos de análise de perfil simplificado
- **Animações Fluidas** - Usando Animated API do React Native
- **Persistência de Preferências** - Armazenamento local de configurações do usuário

## 📁 Estrutura do Projeto

```
src/
├── components/              # Componentes UI reutilizáveis
│   ├── DarkModeToggle.tsx  # Toggle para modo escuro/claro
│   ├── ErrorMessage.tsx    # Exibição de erros
│   ├── FilterModal.tsx     # Modal de filtros avançados
│   ├── LoadingSpinner.tsx  # Indicador de carregamento
│   ├── RestaurantCard.tsx  # Card de restaurante
│   └── ReviewCard.tsx      # Card de avaliação
├── contexts/               # Contextos React
│   └── ThemeContext.tsx   # Gerenciamento de tema global
├── hooks/                 # Hooks customizados
│   └── useRestaurants.ts  # Hook para dados de restaurantes
├── screens/              # Telas do aplicativo
│   ├── HomeScreen.tsx           # Tela inicial com recomendações
│   ├── RestaurantDetailsScreen.tsx # Detalhes do restaurante
│   ├── SearchScreen.tsx         # Tela de busca avançada
│   ├── SplashScreen.tsx         # Tela de carregamento animada
│   └── WriteReviewScreen.tsx    # Formulário de avaliação
├── services/             # Camada de serviços
│   ├── aiService.ts      # Sistema de IA para recomendações
│   ├── categoryService.ts # Gerenciamento de categorias
│   └── restaurantService.ts # API de restaurantes
├── types/               # Definições TypeScript
│   └── index.ts        # Tipos e interfaces
└── utils/              # Funções utilitárias
    └── helpers.ts      # Helpers gerais
```

## Getting Started

### Prerequisites

- Node.js 
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for Mac) or Android Studio/emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant-review
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - For iOS: Press `i` in the terminal or scan QR code with Expo Go app
   - For Android: Press `a` in the terminal or scan QR code with Expo Go app
   - For Web: Press `w` in the terminal

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start and run on Android
- `npm run ios` - Start and run on iOS
- `npm run web` - Start and run on web

## 🧭 Fluxo de Navegação

### 🚀 Splash Screen
- **Animação de Entrada**: Comidas voando ao redor do logo "FoodieHub"
- **Carregamento de 3s**: Tempo para inicializar serviços e dados
- **Transição Suave**: Animação fluida para a tela principal

### 🏠 Home Screen - Hub Principal
- **Saudação Personalizada**: Recepção amigável ao usuário
- **Recomendações Mágicas**: Sugestões baseadas em IA com badges explicativos
- **Pesquisas Populares**: Scroll horizontal com categorias em alta
- **Explore por Categoria**: Grid horizontal de tipos de culinária
- **Restaurantes Próximos**: Lista principal com filtros avançados

### 🔍 Search Screen - Busca Inteligente
- **Busca em Tempo Real**: Resultados instantâneos conforme digitação
- **Filtros Dinâmicos**: Por culinária, avaliação e preferências
- **Histórico Inteligente**: Sugestões baseadas em buscas anteriores
- **Resultados Categorizados**: Organizados por relevância

### 🍽️ Restaurant Details - Experiência Completa
- **Informações Detalhadas**: Foto, descrição, horários, contato
- **Avaliações Organizadas**: Reviews com análise de sentimentos
- **Chamada Direta**: Botão para ligar diretamente
- **Ação Rápida**: Botão para escrever nova avaliação

### ✍️ Write Review - Avaliação Intuitiva
- **Interface Amigável**: Formulário limpo e intuitivo
- **Rating Visual**: Sistema de estrelas interativo
- **Comentários Estruturados**: Campo de texto com sugestões
- **Feedback Imediato**: Confirmação visual do envio

## 🧠 Sistema de IA e Gerenciamento de Dados

### 🤖 AI Service - Recomendações Inteligentes
- **Análise de Preferências**: Rastreia interações do usuário com restaurantes
- **Sistema de Pontuação**: Algoritmo que considera histórico, avaliações e categorias
- **Aprendizado Contínuo**: Melhora as sugestões conforme uso do app

### 📊 Category Service - Organização Inteligente
- **Categorias Principais**: Italiana, Japonesa, Brasileira, Fast Food, Vegetariana, etc.
- **Mapeamento Dinâmico**: Associação automática de restaurantes às categorias

### 🏪 Restaurant Service - API Mock Realista
- **Dados Simulados**: Base robusta com restaurantes diversos gerados através de AI
- **Reviews Autênticas**: Avaliações realistas com diferentes perfis de usuários gerados através de AI
- **Delays Realistas**: Simulação de latência de rede para testes
- **CRUD Completo**: Operações de Create, Read, Update para reviews


## 🏗 Arquitetura de Componentes

### 🎣 Custom Hooks Avançados
- **`useRestaurants`** - Gerencia estado completo da lista de restaurantes com filtros
- **`useRestaurantFilters`** - Hook especializado para filtros e ordenação


### 🧩 Componentes Reutilizáveis
- **`RestaurantCard`** - Card responsivo com rating visual e imagem
- **`ReviewCard`** - Exibição elegante de avaliações
- **`LoadingSpinner`** - Indicador de carregamento com mensagens contextuais
- **`ErrorMessage`** - Tratamento de erros com ações de retry
- **`FilterModal`** - Modal completo com filtros múltiplos
- **`SplashScreen`** - Tela de carregamento com animações complexas

### 🛠 Serviços Especializados
- **`AIRecommendationService`** - Sistema de IA para sugestões personalizadas
- **`CategoryService`** - Gerenciamento inteligente de categorias
- **`RestaurantService`** - API mock com operações CRUD completas

### 🔧 Funções Utilitárias
- **Cálculos de Rating** - Médias e distribuição de estrelas
- **Geração de Estrelas** - Componentes visuais de avaliação
- **Animação Helpers** - Funções para transições suaves

## 🎨 Abordagem de Design

### 📱 Design Responsivo
- **Touch-Friendly**: Botões e elementos com área mínima de 44px
- **Safe Areas**: Respeitando notches e elementos do sistema

### 🎭 Tipografia
- **Legibilidade**: Alto contraste e tamanhos adequados

### 🎬 Animações
- **Transições Suaves**: 200-400ms para mudanças de estado
- **Easing Natural**: Curvas de animação orgânicas
- **Micro-interações**: Feedback tátil em toques e ações
- **Performance**: Uso de `useNativeDriver` quando possível

