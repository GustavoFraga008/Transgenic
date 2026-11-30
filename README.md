# Transgenic — Transporte e Logística Náutica

Aplicação web desenvolvida em **React**, **TypeScript** e **Vite** para apresentação de serviços de transporte rodoviário e logística de embarcações (lanchas, veleiros e barcos de grande porte), com solicitação de cotação via **WhatsApp** e **formulário por e-mail (Web3Forms)**.

## Tecnologias Utilizadas

- **React** + **TypeScript**
- **Vite** (com suporte a HMR)
- **React Router** (`react-router-dom`) para navegação entre páginas
- **Tailwind CSS** para estilização e layout responsivo
- **Lucide React** para ícones
- **Web3Forms** para envio de solicitações de cotação por e-mail
- **Oxlint** para lint do código

## Estrutura do Projeto

- `public/`: Arquivos estáticos acessíveis diretamente pela URL (ex.: fotos das embarcações `barco1.jpg` a `barco4.jpg` e logotipo).
- `src/components/`: Componentes reutilizáveis da interface, como `Navbar.tsx`, `Footer.tsx`, `BoatCarousel.tsx` e botões/ações compartilhadas (ex.: WhatsApp).
- `src/pages/`: Páginas das rotas da aplicação:
  - `HomePage.tsx`: Carrossel de embarcações, apresentação dos serviços, frota e chamada para cotação.
  - `QuemSomosPage.tsx`: História, diferenciais operacionais e canais de contato.
  - `EmailFormPage.tsx`: Formulário completo de cotação náutica integrado ao Web3Forms com feedback de envio e tratamento de erros.
- `src/App.tsx` e `src/main.tsx`: Configuração das rotas, estrutura global da aplicação e ponto de entrada.

## Como Executar o Projeto

1. Instale as dependências:
   ```bash
   pnpm install