'use strict';

const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PARTICIPATIONS_FILE = path.join(DATA_DIR, 'participacoes.json');
const PORT = Number.parseInt(process.env.PORT || '3000', 10);
const MAX_BODY_BYTES = 1024 * 1024;

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

let writeQueue = Promise.resolve();

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function sendJson(response, statusCode, payload) {
  const body = JSON.stringify(payload);
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  response.end(body);
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    let size = 0;
    let settled = false;

    request.setEncoding('utf8');
    request.on('data', chunk => {
      if (settled) return;
      size += Buffer.byteLength(chunk);
      if (size > MAX_BODY_BYTES) {
        settled = true;
        request.resume();
        reject(new HttpError(413, 'O formulário enviado é muito grande.'));
        return;
      }
      body += chunk;
    });
    request.on('end', () => {
      if (!settled) {
        settled = true;
        resolve(body);
      }
    });
    request.on('error', error => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    });
  });
}

const DIAS_PREFERIDOS = new Set(['sexta', 'sabado', 'domingo', 'todos']);

function validateParticipation(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new HttpError(400, 'Os dados da participação são inválidos.');
  }

  const nome = typeof payload.nome === 'string' ? payload.nome.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const telefone = typeof payload.telefone === 'string' ? payload.telefone.trim() : '';
  const dia = typeof payload.dia === 'string' ? payload.dia.trim().toLowerCase() : '';

  if (nome.length < 2 || nome.length > 120) {
    throw new HttpError(400, 'Informe um nome válido.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, 'Informe um e-mail válido.');
  }
  if (telefone.length < 8 || telefone.length > 30 || !/\d/.test(telefone)) {
    throw new HttpError(400, 'Informe um telefone válido.');
  }
  if (!DIAS_PREFERIDOS.has(dia)) {
    throw new HttpError(400, 'Informe o dia de preferência.');
  }

  return {nome, email, telefone, dia};
}

async function appendParticipation(participation) {
  const operation = writeQueue.then(async () => {
    await fsp.mkdir(DATA_DIR, {recursive: true});
    let participations = [];

    try {
      const current = await fsp.readFile(PARTICIPATIONS_FILE, 'utf8');
      if (current.trim()) {
        participations = JSON.parse(current);
      }
      if (!Array.isArray(participations)) {
        throw new Error('O arquivo de participações precisa conter um array JSON.');
      }
    } catch (error) {
      if (error.code === 'ENOENT') {
        participations = [];
      } else {
        throw error;
      }
    }

    const savedParticipation = {
      id: crypto.randomUUID(),
      ...participation,
      createdAt: new Date().toISOString()
    };
    participations.push(savedParticipation);

    const temporaryFile = `${PARTICIPATIONS_FILE}.${process.pid}.${savedParticipation.id}.tmp`;
    await fsp.writeFile(temporaryFile, `${JSON.stringify(participations, null, 2)}\n`, 'utf8');
    await fsp.rename(temporaryFile, PARTICIPATIONS_FILE);
    return savedParticipation;
  });

  writeQueue = operation.catch(() => undefined);
  return operation;
}

async function handleApi(request, response, requestUrl) {
  if (request.method === 'GET' && requestUrl.pathname === '/api/health') {
    sendJson(response, 200, {status: 'ok'});
    return;
  }

  if (request.method === 'POST' && requestUrl.pathname === '/api/participacoes') {
    const contentType = (request.headers['content-type'] || '').split(';', 1)[0].trim();
    if (contentType !== 'application/json') {
      throw new HttpError(415, 'O formulário deve ser enviado em JSON.');
    }

    let payload;
    try {
      payload = JSON.parse(await readRequestBody(request));
    } catch (error) {
      if (error instanceof HttpError) throw error;
      throw new HttpError(400, 'O JSON enviado é inválido.');
    }

    const participation = await appendParticipation(validateParticipation(payload));
    sendJson(response, 201, {
      message: 'Participação registrada com sucesso.',
      participacao: participation
    });
    return;
  }

  sendJson(response, 404, {message: 'Rota da API não encontrada.'});
}

async function serveStatic(request, response, requestUrl) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    sendJson(response, 405, {message: 'Método não permitido.'});
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(requestUrl.pathname);
  } catch {
    throw new HttpError(400, 'O caminho solicitado é inválido.');
  }

  const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
  const filePath = path.resolve(ROOT_DIR, relativePath);
  const rootPrefix = `${ROOT_DIR}${path.sep}`;
  if (filePath !== ROOT_DIR && !filePath.startsWith(rootPrefix)) {
    throw new HttpError(403, 'Acesso ao caminho solicitado não permitido.');
  }

  let fileStats;
  try {
    fileStats = await fsp.stat(filePath);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new HttpError(404, 'Arquivo não encontrado.');
    }
    throw error;
  }
  if (!fileStats.isFile()) {
    throw new HttpError(404, 'Arquivo não encontrado.');
  }

  const contentType = MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
  response.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': fileStats.size
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  fs.createReadStream(filePath).pipe(response);
}

async function handleRequest(request, response) {
  const requestUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
  if (requestUrl.pathname.startsWith('/api/')) {
    await handleApi(request, response, requestUrl);
    return;
  }
  await serveStatic(request, response, requestUrl);
}

const server = http.createServer((request, response) => {
  handleRequest(request, response).catch(error => {
    const statusCode = error instanceof HttpError ? error.statusCode : 500;
    if (statusCode >= 500) {
      console.error(error);
    }
    if (!response.headersSent) {
      sendJson(response, statusCode, {
        message: statusCode >= 500 ? 'Erro interno ao processar a solicitação.' : error.message
      });
    } else {
      response.destroy();
    }
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Festival Gastronômico Piauiense disponível em http://127.0.0.1:${PORT}`);
});
