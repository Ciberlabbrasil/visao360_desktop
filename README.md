# VISÃO360 Desktop

Aplicativo para Windows que ajuda a **verificar links suspeitos** e a **tirar dúvidas sobre segurança digital**. Faz parte do projeto **VISÃO360**, da CiberlabBrasil.

## Funcionalidades

- Verificação de links no VirusTotal, com resultado em cores: malicioso, suspeito ou sem indícios.
- Checagem local simples quando a consulta ao VirusTotal não é possível.
- Perguntas sobre segurança digital respondidas por IA: Google Gemini, OpenAI ou Anthropic.
- Histórico da sessão, com download das respostas em `.txt`.
- Tema claro e escuro.

## Tecnologias

Electron, JavaScript, HTML, CSS, API do VirusTotal e APIs de IA.

## Segurança e privacidade

- O instalador não traz chaves de API: cada pessoa usa as próprias.
- As chaves ficam somente no computador do usuário, em um arquivo de configuração **sem criptografia**.
- A janela do Electron usa `contextIsolation`, `sandbox`, `nodeIntegration` desativado e Content Security Policy.
- Links e perguntas são enviados aos serviços configurados. Não cole dados sensíveis.

## Instalação (Windows 64 bits)

1. Baixe o [`VISAO360_Desktop_Setup.exe`](release/VISAO360_Desktop_Setup.exe) (use o botão **Download raw file**).
2. Confira a integridade no PowerShell:

   ```powershell
   Get-FileHash .\VISAO360_Desktop_Setup.exe -Algorithm SHA256
   ```

   Resultado esperado:

   ```
   b093a6cc83e26684aaea166b2e82495347ec76fb011f4f90ea0187446f704f16
   ```

3. Execute o instalador. Ele ainda **não é assinado digitalmente**, por isso o Windows pode exibir um aviso do SmartScreen.
4. No aplicativo, clique em **Configurar APIs** e informe sua chave do [VirusTotal](https://www.virustotal.com/gui/my-apikey) e a da IA escolhida.

## Executando pelo código-fonte

Requer [Node.js](https://nodejs.org/) 18 ou superior.

```bash
git clone https://github.com/Ciberlabbrasil/visao360_desktop.git
cd visao360_desktop/visao360_desktop_ghit
npm install
npm start
```

## Limites

- A IA não substitui análise humana.
- Um link sem indícios no VirusTotal não é garantia de segurança.
- A análise automática de e-mails ainda não foi implementada.

## Mais informações

- [Documentação do código](visao360_desktop_ghit/README.md)
- [Histórico de versões](visao360_desktop_ghit/CHANGELOG.md)
- [Política de segurança](visao360_desktop_ghit/SECURITY.md)
- [Licença MIT](visao360_desktop_ghit/LICENSE)

## Autor

Wilson Monteiro Silva · [CiberlabBrasil](https://ciberlabbrasil.com.br)
