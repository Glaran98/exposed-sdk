# ⚡ Quick Start - Exposed SDK

Bem-vindo ao **Exposed SDK** 👋 — siga estes passos rápidos para rodar em minutos!

---

## 🚀 1. Instalação
```bash
cd exposed-sdk
npm install
```

---

## ⚙️ 2. Configuração
```bash
cp env.example .env
# Edite o arquivo .env com suas chaves e variáveis
```

Exemplo de `.env`:
```env
PORT=3000
EXPOSED_API_KEY=minha-chave
EXPOSED_API_URL=http://localhost:3000
```

---

## 🖥️ 3. Rodar o Backend
```bash
npm run dev:backend
```
➡️ Servidor disponível em: [http://localhost:3000](http://localhost:3000)

---

## 🌐 4. Rodar o Exemplo Frontend
```bash
# Em outro terminal
npm run example:vanilla
```
➡️ Acesse: [http://localhost:8080](http://localhost:8080)

---

## 🔎 5. Testar Integração
1. Abra o navegador em **http://localhost:8080**
2. Clique em **Inicializar SDK**
3. Clique em **Verificar Identidade**
4. ✅ Veja o resultado com score e decisão em tempo real

---

## 🧪 6. Testes Automatizados
```bash
npm test
```

---

## 📦 7. Build de Produção
```bash
npm run build
```

---

## 🐳 8. Usar com Docker
```bash
npm run docker:dev
```

---

🎉 **Pronto!** O **Exposed SDK** já está funcionando. Para detalhes avançados, consulte o [README.md](./README.md).
