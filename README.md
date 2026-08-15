# formato rbxm

traducao bidirecional entre o binario rbxm e rbxl do roblox e uma arvore json de instancias, pronta para integrar em ide, editor ou ferramenta de linha de comando.

o projeto entrega o codigo real de conversao, nao apenas documentacao: le qualquer arquivo rbxm ou rbxl, extrai a hierarquia de instancias com propriedades e source de scripts para json, e faz o caminho inverso empacotando json de volta em binario que o roblox studio abre.

## o que resolve

| problema | solucao |
|----------|---------|
| abrir rbxm ou rbxl em uma ide sem o roblox studio | extrai a arvore completa de instancias para json |
| salvar um workspace em formato roblox | empacota a arvore json de volta em binario |
| manter scripts com acentos e codigo intactos | converte utf8 de forma explicita, sem corromper source |
| preservar propriedades de parts, guis, enums e cores | converte cada tipo binario para uma representacao json estavel |
| classes desconhecidas no editor | degrada para folder e guarda o nome original da classe |

## instalacao

```bash
npm install
npm run build
```

## uso como cli

```bash
node dist/cli.js extrair entrada.rbxl saida.json
node dist/cli.js empacotar entrada.json saida.rbxm
```

existe um workspace de exemplo em `exemplo/workspace.json` com part, service e script, pronto para empacotar e reextrair.

```bash
node dist/cli.js empacotar exemplo/workspace.json exemplo/workspace.rbxm
node dist/cli.js extrair exemplo/workspace.rbxm exemplo/extraido.json
```

## uso como biblioteca

```ts
import { rbxmParaInstancias, instanciasParaRbxm } from 'formato-rbxm';

const buffer = readFileSync('lugar.rbxl');
const parseado = rbxmParaInstancias(buffer);
const instancias = parseado.instancias;
const raizes = parseado.raizes;

const saida = instanciasParaRbxm(instancias);
writeFileSync('copia.rbxm', saida);
```

## estrutura da arvore json

cada instancia tem o formato abaixo, a hierarquia e expressa por ids de pai e filhos.

```json
{
  "id": "ws-3",
  "name": "Chao",
  "type": "Part",
  "children": [],
  "parentId": "ws-2",
  "properties": {
    "Anchored": true,
    "Size": [4, 1, 2],
    "Material": { "type": "Enum", "value": { "nome": "Plastic", "valor": 256 } },
    "Color3uint8": "#ff0000"
  }
}
```

scripts trazem campos extras.

```json
{
  "id": "ws-5",
  "name": "Servidor",
  "type": "Script",
  "children": [],
  "parentId": "ws-4",
  "properties": {},
  "content": "print(\"ola mundo\")",
  "language": "Luau"
}
```

## representacao dos tipos no json

| tipo binario | representacao json |
|--------------|--------------------|
| string | texto puro, utf8 |
| bool | booleano |
| int32 e float32 e float64 | numero |
| int64 | numero convertido de bigint |
| vector2 e vector3 | array de numeros |
| color3 e color3uint8 | hex como `#ff0000` |
| enum | objeto com type, nome e valor |
| udim | objeto com type e scale e offset |
| udim2 | objeto com type e os dois udim |
| cframe | objeto com type, posicao e matriz de 9 numeros |
| sharedstring | texto puro |

o json do store aceita formatos csv na escrita, como `Size: "4,1,2"` ou `Size: "0,200,0,120"` para udim2, e o empacotador converte para o tipo binario correto antes de gravar.

## como o binario funciona por dentro

rbxm e rbxl usam o mesmo formato, a diferenca e apenas a raiz, rbxl traz o datamodel com os services aninhados.

o arquivo comeca com um magic header fixo seguido de chunks.

```
<roblox!\x89\xFF\r\n\x1A\n>
```

cada chunk tem tipo de 4 bytes, tamanho comprimido e descomprimido em uint32, e os dados, que podem vir crus ou comprimidos com lz4 ou zstandard.

| chunk | funcao |
|-------|--------|
| meta | metadados chave valor do arquivo |
| sstr | strings compartilhadas com hash de 16 bytes |
| inst | declara uma classe e todas as suas instancias com referents interleaved |
| prop | declara uma propriedade para uma classe e os valores de cada instancia |
| prnt | relacionamento de parentesco com arrays delta codificados |
| end | fim do arquivo |

as codificacoes escondidas que o parser precisa aplicar sao tres: bytes interleaved que alternam a ordem dos valores, zigzag em int32 que mapeia negativos para positivos, delta acumulativo nos referents, e rotacao do bit de sinal em float32.

## limitacoes conhecidas

| caso | comportamento |
|------|---------------|
| tipos raros como ray, faces, numbersequence, colorsequence, font, bytecode | propriedade descartada na leitura |
| classe fora da lista conhecida | vira folder com o nome original da classe guardado em `_classeRbxm` |
| datamodel como raiz | a lib nao tem factory de datamodel, a raiz degrada para folder |
| string invalida em utf8 | volta ao texto cru em latin1 |

## estrutura do projeto

| arquivo | papel |
|---------|-------|
| src/workspace-rbxm.ts | conversao binaria entre rbxm e arvore json |
| src/tipos.ts | tipos de instancia e hierarquia |
| src/cli.ts | linha de comando de extrair e empacotar |
| src/index.ts | exportacao publica da biblioteca |
| exemplo/workspace.json | workspace de exemplo para testar roundtrip |

## dependencia principal

o parser binario rbxm-parser, que faz o trabalho de baixo nivel de ler e escrever os chunks, a compressao lz4 e zstandard, e as factories de classe do roblox.

## licenca

mit, veja o arquivo de licenca para mais detalhes.
