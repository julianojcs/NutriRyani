# Ryani Antonio - Nutricionista

Sistema completo para consultório de nutrição com calculadora dietética, gestão de pacientes e integração com Calendly.

## Funcionalidades

- **Página Pública**: Site institucional com informações sobre a nutricionista
- **Autenticação**: Login com Google OAuth e credenciais
- **Painel Admin**: Gestão completa de pacientes, agendamentos e planos alimentares
- **Calculadora Dietética**: Base de dados TACO com 602 alimentos brasileiros
- **Integração Calendly**: Sincronização automática de agendamentos
- **Portal do Paciente**: Visualização da dieta com substituições temporárias

## Tecnologias

- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS v4
- MongoDB (native driver)
- NextAuth v5 (beta)

## Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env` e configure:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/nutri

# NextAuth
NEXTAUTH_SECRET=sua-chave-secreta
NEXTAUTH_URL=http://localhost:3000
AUTH_SECRET=sua-chave-secreta

# Google OAuth (opcional)
AUTH_GOOGLE_ID=seu-google-client-id
AUTH_GOOGLE_SECRET=seu-google-client-secret

# Calendly
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/seu-usuario
CALENDLY_API_KEY=sua-api-key-do-calendly
```

### 3. Popular banco de dados

```bash
# Criar usuário admin
npx tsx scripts/create-admin.ts

# Importar alimentos TACO
npx tsx scripts/seed-foods.ts
```

### 4. Executar

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Integração Calendly

### Webhook Automático

Configure o webhook no painel do Calendly:

1. Acesse [Calendly Integrations](https://calendly.com/integrations/api_webhooks)
2. Crie um novo webhook apontando para: `https://seu-dominio.com/api/calendly/webhook`
3. Selecione os eventos: `invitee.created` e `invitee.canceled`

### Sincronização Manual

Clique em "Sincronizar Calendly" no painel de agendamentos para importar eventos manualmente.

## Acesso Admin

- Email: admin@ryaninutri.com
- Senha: admin123

## Portal do Paciente

Pacientes logados podem:
- Visualizar seu plano alimentar em `/minha-dieta`
- Fazer substituições temporárias de alimentos
- Ver comparativo nutricional (original vs modificado)

As substituições são apenas para referência e não são salvas.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
