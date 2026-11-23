// ==========================================
// VISÃO360 · Processo principal do Electron
// ==========================================
// Este arquivo roda em Node.js (fora do Chromium),
// por isso as requisições feitas aqui NÃO passam
// pela política de CORS do navegador — CORS é uma
// regra imposta pelo motor do navegador ao JavaScript
// de uma página, e este processo não é uma página.

const { app, BrowserWindow, ipcMain, session } = require('electron');
const path = require('path');
const fs = require('fs');
const https = require('https');
const http = require('http');

const ARQUIVO_CONFIG = () => path.join(app.getPath('userData'), 'config.json');

function criarJanela() {
  const janela = new BrowserWindow({
    width: 1200,
    height: 860,
    minWidth: 720,
    minHeight: 600,
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  janela.loadFile(path.join(__dirname, 'src', 'index.html'));
}

// ==========================================
// CONFIGURAÇÃO DE APIs — salva em disco, na pasta
// de dados do usuário (não dentro do próprio app,
// então sobrevive a atualizações e reinstalações).
// Windows: %APPDATA%/VISÃO360 Assistente/config.json
// ==========================================
ipcMain.handle('config-get', async () => {
  try {
    const conteudo = fs.readFileSync(ARQUIVO_CONFIG(), 'utf-8');
    return JSON.parse(conteudo);
  } catch (erro) {
    return null; // ainda não configurado
  }
});

ipcMain.handle('config-set', async (_evento, config) => {
  try {
    fs.writeFileSync(ARQUIVO_CONFIG(), JSON.stringify(config, null, 2), 'utf-8');
    return true;
  } catch (erro) {
    console.error('Erro ao salvar configuração:', erro);
    return false;
  }
});

// ==========================================
// PROXY HTTP — chamado pelo front-end via preload.js
// Faz a requisição HTTPS real usando o Node.js e
// devolve status + corpo da resposta para a página.
// ==========================================
ipcMain.handle('http-request', async (_evento, urlStr, opcoes = {}) => {
  return new Promise((resolve) => {
    let alvo;
    try {
      alvo = new URL(urlStr);
    } catch (erro) {
      resolve({ status: 0, body: `URL inválida: ${erro.message}` });
      return;
    }

    const cliente = alvo.protocol === 'http:' ? http : https;
    const corpo = opcoes.body ? String(opcoes.body) : undefined;
    const headers = Object.assign({}, opcoes.headers || {});
    if (corpo) headers['Content-Length'] = Buffer.byteLength(corpo);

    const requisicao = cliente.request(
      {
        hostname: alvo.hostname,
        path: alvo.pathname + alvo.search,
        method: opcoes.method || 'GET',
        headers,
        timeout: 20000
      },
      (resposta) => {
        let dados = '';
        resposta.on('data', (pedaco) => { dados += pedaco; });
        resposta.on('end', () => {
          resolve({ status: resposta.statusCode, body: dados });
        });
      }
    );

    requisicao.on('timeout', () => {
      requisicao.destroy();
      resolve({ status: 0, body: 'Tempo de conexão esgotado.' });
    });

    requisicao.on('error', (erro) => {
      resolve({ status: 0, body: `Erro de rede: ${erro.message}` });
    });

    if (corpo) requisicao.write(corpo);
    requisicao.end();
  });
});

app.whenReady().then(() => {
  session.defaultSession.webRequest.onHeadersReceived((detalhes, callback) => {
    callback({
      responseHeaders: Object.assign({}, detalhes.responseHeaders, {
        'Content-Security-Policy': [
          "default-src 'self'; " +
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
          "font-src https://fonts.gstatic.com; " +
          "script-src 'self' 'unsafe-inline'; " +
          "img-src 'self' data:; " +
          "connect-src 'self';"
        ]
      })
    });
  });

  criarJanela();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
