# 🏎️ Lamborghini Garage

Aplicação React Native com Expo que consome uma API de dados sobre modelos Lamborghini, exibindo informações de veículos em um card interativo centralizado.

## 📋 Características

- **Consumo de API**: Busca dados de modelos Lamborghini em tempo real
- **Interface intuitiva**: Card centralizado com informações do veículo
- **Navegação**: Botões para navegação entre modelos
- **Logo dinâmico**: Exibe logo ao iniciar e troca para imagem do carro após carregar
- **Splash screen**: Tela inicial com branding da aplicação
- **Totalmente tipado**: Desenvolvido com TypeScript

## 🚀 Como Começar

### Pré-requisitos

- Node.js (v18+)
- npm ou yarn
- Expo CLI (opcional, será usado via `npm start`)

### Instalação

```bash
# Clonar o repositório
git clone <seu-repositorio>
cd lamborghini-garage

# Instalar dependências
npm install
```

### Scripts Disponíveis

```bash
# Iniciar a aplicação
npm start

# Compilar para Android
npm run android

# Compilar para iOS
npm run ios

# Compilar para Web
npm run web
```

## 📁 Estrutura do Projeto

```
lamborghini-garage/
├── src/
│   ├── apis/
│   │   └── getCar.ts              # Chamadas à API
│   ├── components/
│   │   ├── BuyButton/             # Botão de compra
│   │   ├── CardView/              # Card principal do veículo
│   │   └── Divider/               # Separador
│   ├── constants/
│   │   └── car.ts                 # Constantes de URL
│   ├── sreens/
│   │   └── GarageScreen/          # Tela principal
│   └── types/
│       └── images.d.ts            # Tipos de imagem
├── assets/                         # Recursos (logo, ícone, etc)
├── app.json                        # Configuração Expo
├── App.tsx                         # Componente raiz
└── package.json                    # Dependências
```

## 🔌 API Utilizada

A aplicação consome dados da seguinte API:

- **URL**: `https://digitalinnovationone.github.io/fake-data-api-lamborghini/api/lamborghini.json`
- **Assets**: `https://digitalinnovationone.github.io/fake-data-api-lamborghini/assets/`

### Estrutura de Dados

Cada carro possui:
- `id`: Identificador único
- `carName`: Nome do modelo
- `realiseYear`: Ano de lançamento
- `price`: Preço do veículo

## 🎨 Personalização

### Temas e Cores

As cores podem ser ajustadas em:
- [src/components/CardView/style.tsx](src/components/CardView/style.tsx) - Estilos do card
- [app.json](app.json) - Cores da splash screen

### Endpoints da API

Modifique em [src/constants/car.ts](src/constants/car.ts):
- `CAR_DATA_URL` - URL dos dados dos carros
- `CAR_ASSETS_BASE_URL` - Base para as imagens

## 📱 Plataformas Suportadas

- ✅ iOS
- ✅ Android
- ✅ Web

## 🛠️ Tecnologias

- **React Native** - Framework mobile
- **Expo** - Plataforma de desenvolvimento
- **TypeScript** - Tipagem estática
- **Axios** - Cliente HTTP
- **React Hooks** - Gerenciamento de estado

## 📦 Dependências Principais

```json
{
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo": "~54.0.33",
  "axios": "^1.14.0",
  "typescript": "~5.9.2"
}
```

## 🎯 Funcionalidades Futuras

- [ ] Adicionar mais filtros de busca
- [ ] Implementar favoritos
- [ ] Detalhes expandidos do veículo
- [ ] Compartilhamento social
- [ ] Persistência local de dados

## 📄 Licença

Este projeto foi desenvolvido como parte de um aprendizado de consumo de APIs.

## 👨‍💻 Autor

Desenvolvido como projeto de estudo em React Native com consumo de API.

---

**Última atualização**: 1 de abril de 2026
