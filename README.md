# Web Drive IO - Mobile Test Automation

Projeto de automação mobile com JavaScript, WebdriverIO, Appium, Mocha, Chai e Allure, usando o aplicativo native-demo-app.

## Escopo Entregue

1. 10 cenários de teste cobrindo:
- Login e cadastro
- Navegação entre telas
- Preenchimento de formulário
- Verificação de mensagens e validações

2. Page Object Model implementado:
- BasePage
- LoginPage
- HomePage
- FormPage

3. Data-driven (opcional) implementado com JSON:
- test/fixtures/testdata.json
- test/helpers/testDataHelper.js

4. Execução por ambiente:
- Android: wdio.conf.android.js
- iOS: wdio.conf.ios.js
- BrowserStack (opcional): wdio.conf.browserstack.js

5. Evidências e relatórios:
- Captura de screenshot automática em falhas
- Screenshots manuais em pontos estratégicos
- Allure com resultados em reports/allure-results

6. CI/CD:
- Pipeline GitLab em .gitlab-ci.yml

## Estrutura Atual

web-drive-io/
- apps/
  - android/
    - native-demo-app.apk
- reports/
  - screenshots/
  - allure-results/
- test/
  - fixtures/
    - testdata.json
  - helpers/
    - testDataHelper.js
  - pageobjects/
    - BasePage.js
    - LoginPage.js
    - HomePage.js
    - FormPage.js
  - specs/
    - app.e2e.js
- .env.example
- .gitlab-ci.yml
- package.json
- wdio.conf.base.js
- wdio.conf.android.js
- wdio.conf.ios.js
- wdio.conf.browserstack.js
- README.md

## Pré-requisitos

- Node.js 18+
- Appium instalado
- Android SDK configurado
- Emulador Android ou dispositivo real
- Xcode para execução iOS (quando aplicável)

## Instalação

1. Instale as dependências:

   npm install

2. Instale os drivers do Appium:

   appium driver install uiautomator2
   appium driver install xcuitest

3. Inicie o Appium:

   appium --port 4723 --session-override

## Execução

- Android:

  npm run test:android

- iOS:

  npm run test:ios

- Relatório Allure (Windows, recomendado):

  npm run allure:report:win

- Relatório Allure (geral):

  npm run allure:report

## Rodar teste específico + Allure (Windows)

Fluxo recomendado para executar um cenário filtrado e abrir o relatório:

1. Rodar teste específico por texto do cenário:

   npx wdio run wdio.conf.android.js --spec ./test/specs/app.e2e.js --mochaOpts.grep "login valido"

2. Abrir relatório Allure com autoajuste de Java no Windows:

   npm run allure:report:win

## BrowserStack (Opcional)

Defina as variáveis de ambiente e rode com o arquivo de configuração específico:

- BROWSERSTACK_USERNAME
- BROWSERSTACK_ACCESS_KEY

Exemplo:

  npx wdio run wdio.conf.browserstack.js

## Evidências

- Screenshots de falha e de checkpoints funcionais em reports/screenshots
- Resultado detalhado no Allure em reports/allure-results

## CI/CD

Arquivo .gitlab-ci.yml preparado para:
- Instalação de dependências
- Execução dos testes
- Publicação de artefatos e relatório

## 🐛 Troubleshooting

### Porta 4723 em uso
```bash
# Listar processos na porta
lsof -i :4723

# Matar processo
kill -9 <PID>
```

### Emulador não conecta
```bash
# Listar dispositivos/emuladores
adb devices          # Android
xcrun simctl list    # iOS
```

### Appium não inicia
```bash
# Reinstalar drivers
appium driver uninstall uiautomator2
appium driver install uiautomator2

appium driver uninstall xcuitest
appium driver install xcuitest
```

### Erro de JAVA_HOME no Allure (Windows)
```powershell
npm run allure:report:win
```

Se preferir usar o comando padrao, configure o Java na sessao atual antes:
```powershell
$jdkDir='C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot'
$env:JAVA_HOME=$jdkDir
$env:Path="$jdkDir\bin;$env:Path"
npm run allure:report
```

## 📚 Tecnologias Utilizadas

- **WebdriverIO** - Framework de automação
- **Appium** - Automação mobile
- **Mocha** - Gerenciador de testes
- **Chai** - Biblioteca de assertions
- **Allure Report** - Geração de relatórios
- **GitLab CI/CD** - Pipeline de automação
- **JavaScript (ES6+)** - Linguagem

## 📖 Estrutura de Assertions

```javascript
import { expect } from '@wdio/globals';

// Verificar se elemento é exibido
expect(await page.isDisplayed(selector)).toBe(true);

// Verificar texto
expect(text).toContain('expected text');

// Verificar existência
expect(await page.isExisting(selector)).toBe(true);

// Comparações customizadas
expect(value).toBeTruthy();
expect(error).toBeDefined();
```

## 🤝 Contribuindo

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Autor

QA Automation Team

## 📞 Suporte

Para issues, abra uma issue no repositório ou entre em contato com a equipe de QA.

---

**Última atualização**: Junho 2026
