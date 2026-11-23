# VISÃO360 Desktop

Aplicativo gratuito e de código aberto que ajuda qualquer pessoa a **verificar links suspeitos** e a **tirar dúvidas sobre segurança digital**, direto no computador. Faz parte do projeto **VISÃO360**, da CiberlabBrasil, voltado a levar cultura de segurança da informação ao usuário comum.

## O que ele faz

- 🔒 **Verifica links suspeitos** no VirusTotal e mostra o resultado com cores: vermelho (malicioso), amarelo (suspeito) e verde (sem indícios).
- 🔍 **Responde dúvidas de segurança** (phishing, golpes, senhas, malware e boas práticas) em poucas linhas e em linguagem simples, usando a IA que você escolher: Google Gemini, OpenAI ou Anthropic.
- 🕒 **Guarda o histórico da sessão** e permite baixar todas as perguntas e respostas em um arquivo de texto.
- 🌙 **Tema claro e escuro**, atalho **Enter** nos campos e layout adaptável.

Um guia ilustrado das funcionalidades está em [`docs/guia.html`](docs/guia.html) (abra no navegador depois de baixar o repositório).

## Instalação (Windows 64 bits)

1. Abra a aba **[Releases](../../releases)** deste repositório.
2. Baixe o `VISAO360_Desktop_Setup.exe` da versão mais recente.
3. Confira a integridade (veja abaixo) e execute o instalador.

> O instalador ainda **não é assinado digitalmente**. Na primeira execução o Windows pode mostrar o aviso "O Windows protegeu o computador" (SmartScreen). Isso é esperado para software novo sem certificado. Por isso publicamos o hash SHA-256 de cada versão, para você conferir que o arquivo é o original.

### Conferindo a integridade

No PowerShell, na pasta do download:

```powershell
Get-FileHash .\VISAO360_Desktop_Setup.exe -Algorithm SHA256
```

O resultado deve ser idêntico ao SHA-256 informado nas notas da versão.

## Configurando suas chaves (obrigatório)

**O aplicativo não traz nenhuma chave de API.** Cada pessoa usa as próprias, gratuitas ou pagas, conforme o provedor.

1. Abra o aplicativo e clique em **⚙️ Configurar APIs** (canto superior direito).
2. Cole a chave do **VirusTotal**: <https://www.virustotal.com/gui/my-apikey>
3. Escolha a IA e cole a chave correspondente:
   - Google Gemini: <https://aistudio.google.com/apikey>
   - OpenAI: <https://platform.openai.com/api-keys>
   - Anthropic: <https://console.anthropic.com/settings/keys>
4. Clique em **Salvar**.

Sem a chave do VirusTotal, a verificação de links usa apenas uma checagem simples local. Sem a chave de IA, as perguntas ficam indisponíveis.

## Privacidade

- As chaves são salvas **somente no seu computador**, em um arquivo de configuração na pasta de dados do aplicativo (dentro de `%APPDATA%`). Elas não passam por nenhum servidor do projeto, porque **não existe servidor do projeto**.
- O aplicativo só se comunica com os serviços que você configurou: VirusTotal e o provedor de IA escolhido.
- Os links e as perguntas que você digita são enviados a esses serviços para obter a resposta. Não cole dados sensíveis.
- O visual carrega as fontes do Google Fonts. Não há telemetria nem análise de uso.

## Limites importantes

- A IA **não substitui análise humana**. Casos críticos devem ser encaminhados à equipe de TI.
- Um link sem indícios no VirusTotal não é garantia absoluta de segurança, principalmente se for muito recente.
- A análise automática de **e-mails** ainda não existe. Ao colar um e-mail, o app apenas exibe um aviso de cautela.
- Contas gratuitas das APIs têm limite de uso.

## Rodando a partir do código-fonte

Requisitos: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
git clone https://github.com/SEU-USUARIO/visao360-desktop.git
cd visao360-desktop
npm install
npm start
```

### Gerando o instalador

```bash
npm run dist
```

O instalador é criado na pasta `dist/`. Em Linux ou macOS, gerar o `.exe` com ícone exige o Wine instalado. No Windows não é necessário.

## Estrutura

```
main.js        Processo principal do Electron: consultas de rede e arquivo de configuração
preload.js     Ponte segura entre o processo principal e a interface
src/index.html Interface e lógica do aplicativo
build/         Ícones do instalador e da janela
docs/          Guia de funcionalidades e detalhes de uso
```

## Contribuindo

Sugestões e correções são bem-vindas. Abra uma **Issue** descrevendo o problema ou a ideia. Para vulnerabilidades, siga o [SECURITY.md](SECURITY.md) e **não** publique detalhes em uma Issue aberta.

## Licença

O código é distribuído sob a licença MIT, veja [LICENSE](LICENSE). O nome e o logotipo **VISÃO360** e **CiberlabBrasil** são identidade visual dos autores e não estão cobertos pela licença do código.

---

**Produced by [CiberlabBrasil](https://ciberlabbrasil.com.br)**
