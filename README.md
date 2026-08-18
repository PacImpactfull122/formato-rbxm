# rbxm format

Bidirectional translation between Roblox binary `rbxm`/`rbxl` files and a JSON instance tree, ready for integration into an IDE, editor, or command-line tool.

This project delivers actual conversion code, not just documentation: it reads any `rbxm` or `rbxl` file, extracts the full instance hierarchy with properties and script source codes into JSON, and performs the reverse path by packing JSON back into a binary format that Roblox Studio can open.

## what it solves

| problem | solution |
| --- | --- |
| open `rbxm` or `rbxl` in an IDE without Roblox Studio | extracts the complete instance tree to JSON |
| save a workspace in Roblox format | packs the JSON tree back into binary |
| keep scripts with special characters and code intact | explicitly converts UTF-8 without corrupting the source |
| preserve properties of parts, GUIs, enums, and colors | converts each binary type into a stable JSON representation |
| unknown classes in the editor | degrades to a folder and keeps the original class name |

## installation

```bash
npm install
npm run build

```

## CLI usage

```bash
node dist/cli.js extract input.rbxl output.json
node dist/cli.js pack input.json output.rbxm

```

An example workspace is available at `exemplo/workspace.json` containing a part, service, and script, ready to be packed and re-extracted.

```bash
node dist/cli.js pack exemplo/workspace.json exemplo/workspace.rbxm
node dist/cli.js extract exemplo/workspace.rbxm exemplo/extracted.json

```

## library usage

```ts
import { rbxmToInstances, instancesToRbxm } from 'formato-rbxm';
import { readFileSync, writeFileSync } from 'fs';

const buffer = readFileSync('place.rbxl');
const parsed = rbxmToInstances(buffer);
const instances = parsed.instances;
const roots = parsed.roots;

const output = instancesToRbxm(instances);
writeFileSync('copy.rbxm', output);

```

## json tree structure

Each instance has the format shown below. The hierarchy is expressed through parent and child IDs.

```json
{
  "id": "ws-3",
  "name": "Floor",
  "type": "Part",
  "children": [],
  "parentId": "ws-2",
  "properties": {
    "Anchored": true,
    "Size": [4, 1, 2],
    "Material": { "type": "Enum", "value": { "name": "Plastic", "value": 256 } },
    "Color3uint8": "#ff0000"
  }
}

```

Scripts include extra fields.

```json
{
  "id": "ws-5",
  "name": "Server",
  "type": "Script",
  "children": [],
  "parentId": "ws-4",
  "properties": {},
  "content": "print(\"hello world\")",
  "language": "Luau"
}

```

## type representation in json

| binary type | json representation |
| --- | --- |
| string | plain text, UTF-8 |
| bool | boolean |
| int32, float32, float64 | number |
| int64 | number converted from bigint |
| vector2, vector3 | array of numbers |
| vector3int16 | array of numbers |
| color3, color3uint8 | hex string like `#ff0000` |
| enum | object with type, name, and value |
| udim | object with type, scale, and offset |
| udim2 | object with type and both udims |
| cframe | object with type, position, and a 9-number matrix |
| sharedstring | plain text |
| ray | object with type, origin, and direction |
| faces | object with type and array of face names |
| axes | object with type and array of axis names |
| brickcolor | object with type and numeric value |
| numbersequence | object with type and keypoints of time, value, envelope |
| colorsequence | object with type and keypoints of time and hex color |
| numberrange | object with type and min/max pair |
| rect | object with type and min/max vector2 pair |
| physicalproperties | object with type and density, friction, elasticity, frictionWeight, elasticityWeight |
| font | object with type and family, weight, style, cachedFaceId |
| bytecode | object with type and base64 string |

Face names accepted in JSON and on write: Front, Bottom, Left, Back, Top, Right. Axis names: X, Y, Z. Numeric masks are also accepted when writing.

The store JSON accepts CSV formats during writing, such as `Size: "4,1,2"` or `Size: "0,200,0,120"` for `UDim2`, and the packer converts them to the correct binary type before writing.

## how the binary works internally

`rbxm` and `rbxl` use the same format; the only difference is the root. `rbxl` contains the DataModel with nested services.

The file starts with a fixed magic header followed by chunks.

```
<roblox!\x89\xFF\r\n\x1A\n>

```

Each chunk has a 4-byte type, compressed and uncompressed sizes as uint32, and the data, which can be raw or compressed using LZ4 or Zstandard.

| chunk | function |
| --- | --- |
| meta | file key-value metadata |
| sstr | shared strings with 16-byte hashes |
| inst | declares a class and all its instances with interleaved referents |
| prop | declares a property for a class and the values for each instance |
| prnt | parent-child relationship with delta-encoded arrays |
| end | end of file |

The hidden encodings that the parser needs to apply are three: interleaved bytes that alternate the order of values, zigzag on `int32` mapping negatives to positives, cumulative delta on referents, and sign bit rotation on `float32`.

## known limitations

| case | behavior |
| --- | --- |
| referent, optionalcframe, uniqueid, securitycapabilities | property discarded on read, uniqueid uses bigint that JSON cannot store |
| class outside the known list | turns into a folder with the original class name saved in `_classeRbxm` |
| datamodel as root | the library lacks a DataModel factory, so the root degrades to a folder |
| invalid UTF-8 string | falls back to raw text in Latin1 |
| part brickcolor | not serialized by the binary format itself, the library follows Roblox and drops it |

## project structure

| file | role |
| --- | --- |
| `src/workspace-rbxm.ts` | binary conversion between rbxm and JSON tree |
| `src/tipos.ts` | instance and hierarchy types |
| `src/cli.ts` | command-line interface for extraction and packing |
| `src/index.ts` | public library exports |
| `exemplo/workspace.json` | example workspace to test roundtrip |

## main dependency

The `rbxm-parser` binary parser, which handles the low-level work of reading and writing chunks, LZ4 and Zstandard compression, and Roblox class factories.

## license

MIT, see the license file for more details.
