import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { instanciasParaRbxm, rbxmParaInstancias } from './workspace-rbxm.js';

const COMANDOS = ['extrair', 'empacotar'] as const;
type Comando = (typeof COMANDOS)[number];

function uso(): void {
  console.log('uso: formato-rbxm extrair <entrada.rbxm|rbxl> <saida.json>');
  console.log('uso: formato-rbxm empacotar <entrada.json> <saida.rbxm>');
  process.exit(1);
}

function ehComando(valor: string): valor is Comando {
  return (COMANDOS as readonly string[]).includes(valor);
}

function extrair(entrada: string, saida: string): void {
  const buffer = readFileSync(resolve(entrada));
  const parseado = rbxmParaInstancias(buffer);
  const json = {
    formato: entrada.toLowerCase().endsWith('.rbxl') ? 'rbxl' : 'rbxm',
    raizes: parseado.raizes,
    instancias: parseado.instancias,
  };
  writeFileSync(resolve(saida), JSON.stringify(json, null, 2));
  const total = Object.keys(parseado.instancias).length;
  console.log(`extraidas ${total} instancias para ${saida}`);
}

function empacotar(entrada: string, saida: string): void {
  const texto = readFileSync(resolve(entrada), 'utf8');
  const json = JSON.parse(texto) as { instancias: Record<string, never> };
  if (!json.instancias || typeof json.instancias !== 'object') {
    console.error('json invalido, falta o campo instancias');
    process.exit(1);
  }
  const buffer = instanciasParaRbxm(json.instancias);
  writeFileSync(resolve(saida), buffer);
  const total = Object.keys(json.instancias).length;
  console.log(`empacotadas ${total} instancias em ${saida} com ${buffer.length} bytes`);
}

const comando = process.argv[2];
const entrada = process.argv[3];
const saida = process.argv[4];

if (!comando || !ehComando(comando) || !entrada || !saida) {
  uso();
}

if (comando === 'extrair') {
  extrair(entrada, saida);
} else {
  empacotar(entrada, saida);
}
