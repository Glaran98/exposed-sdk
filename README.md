# 🌐 Exposed SDK  

> 🔒 **Verificação de identidade inteligente, modular e sem fricção**  
> Coleta passiva de dados + análise comportamental + engine de regras → tudo pronto para combater fraudes.  

---

## ✨ O que é o Exposed SDK?
O **Exposed SDK** é um kit de ferramentas antifraude que roda tanto no **Frontend** quanto no **Backend**, coletando sinais do dispositivo, eventos de interação e até captura facial (opcional), gerando um **score de confiança (0-100)** para apoiar decisões automáticas ou manuais.

---

## 🧩 Como funciona?
1. **📱 Frontend**  
   - Captura fingerprints (UA, canvas, WebGL, áudio, plugins etc.)  
   - Observa interações do usuário (movimento, cliques, duração, padrões)  
   - Opcional: captura facial sob consentimento  

2. **⚙️ Backend**  
   - Recebe dados e aplica regras configuráveis via JSON  
   - Gera score → **allow**, **review** ou **deny**  
   - Oferece métricas de sessão e logs estruturados  

3. **🧠 Engine de Regras + Scoring**  
   - 40% Regras  
   - 25% Comportamento  
   - 20% Fingerprint  
   - 10% Facial  
   - 5% Qualidade de dados  

---

## 🚀 Instalação rápida
```bash
# NPM
npm install exposed-sdk

# ou via CDN
<script src="https://cdn.exposed.com/sdk/exposed-sdk.js"></script>
```

🔗 Releases: [GitHub Releases](https://github.com/exposed/exposed-sdk/releases)

---

## ⚡ Exemplo de uso

### Frontend
```javascript
import { initSDK } from 'exposed-sdk';

const sdk = await initSDK({
  apiUrl: 'https://api.exposed.com',
  apiKey: 'minha-chave',
  enableFacialCapture: false,
  enableBehavioralTracking: true
});

const result = await sdk.verifyIdentity();
console.log(result.score, result.decision);
```

### Backend
```javascript
const { ExposedServer } = require('exposed-sdk');

const server = new ExposedServer({
  port: 3000,
  apiKey: 'minha-chave',
  rulesPath: './config/rules.json'
});

await server.start();
```

---

## 🎛️ Configuração mínima
```env
PORT=3000
NODE_ENV=development
EXPOSED_API_URL=http://localhost:3000
EXPOSED_API_KEY=sua-chave-api
```

---

## 📊 Monitoramento
- ✅ Healthcheck → `/health`  
- 📈 Score médio por período  
- 📝 Logs estruturados: API, regras, erros, performance  

---

## 🐳 Docker
```bash
docker build -t exposed-sdk .
docker run -p 3000:3000 -e EXPOSED_API_KEY=minha-chave exposed-sdk
```

---

## 🛣️ Roadmap
- [ ] WebAssembly para performance máxima  
- [ ] Integração com DBs nativos  
- [ ] SDK Python  
- [ ] Dashboard web interativo  

---

## 🤝 Como contribuir?
1. Faça o fork  
2. Crie uma branch (`feature/minha-ideia`)  
3. Commit → Push → Pull Request 🚀  

---

📄 **Licença MIT**  
📬 Suporte: [support@exposed.com](mailto:support@exposed.com)  
🌍 Comunidade: [Discord Exposed](https://discord.gg/exposed)  
