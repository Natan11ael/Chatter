## 🏗️ 1. Tecnologias Recomendadas
Escolhas focadas em escalabilidade, tempo real e facilidade de desenvolvimento.
- **Frontend:** Next.js 15 (React) + Tailwind CSS (Estilização).
- **Linguagem:** TypeScript (Segurança de tipos).
- **Comunicação Real-time:** Socket.io.
- **Backend:** Node.js (Express).
- **Banco de Dados:** PostgreSQL (Mensagens e Perfis) + Redis (Cache de sessões/presença).
- **Autenticação:** Auth.js (NextAuth).
- **Hospedagem:**  Vercel ou Netlify (Front-end) & Supabase (Back-end).

## 📋 2. Funcionalidades (Tier List)
🥇 Tier S: Essencial (MVP)
- [] Autenticação de usuário (Login/Cadastro ou Social).
- [] Envio e recebimento de mensagens em tempo real.
- [] Criação de salas públicas ou privadas.
- [] Indicador de status online/offline.
- [] Histórico de mensagens (armazenamento em DB).
- [] Design responsivo (Mobile First).

🥈 Tier A: Experiência do Usuário (Polimento)
- [] Indicador de "Digitando...".
- [] Notificações push no navegador.
- [] Upload de imagens e arquivos (usando Uploadthing ou S3).
- [] Reações em mensagens (Emojis).
- [] Confirmação de leitura (check azul).

🥉 Tier B: Avançado (Diferenciais)
- [] Pesquisa de mensagens no histórico.
- [] Chamadas de áudio e vídeo via WebRTC.
- [] Edição e exclusão de mensagens enviadas.
- [] Sistema de moderação (Banir/Silenciar usuários).
- [] Dark Mode / Temas customizados.

## 🛠️ 3. Roadmap de Execução
- Semana 1: Configuração do ambiente, Boilerplate Next.js + Socket.io básico.
- Semana 2: Modelagem do banco de dados e sistema de autenticação.
- Semana 3: UI de salas de chat e integração do histórico de mensagens.
- Semana 4: Implementação de Tier A (Uploads e Notificações) e Deploy inicial.

## 🔗 Recursos Úteis
- Documentação do Socket.io para entender eventos.
- Lucide React para ícones de interface.
- Shadcn/ui para componentes prontos e acessíveis.