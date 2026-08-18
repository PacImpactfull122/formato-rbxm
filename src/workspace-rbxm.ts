import {
  RobloxFile,
  ClassMap,
  CoreInstance,
  Vector3,
  Vector2,
  UDim,
  Color3,
  CFrame,
  UDim2,
  EnumItem,
  SharedString,
  Ray,
  Faces,
  Axes,
  NumberSequence,
  NumberSequenceKeypoint,
  ColorSequence,
  ColorSequenceKeypoint,
  NumberRange,
  Rect,
  PhysicalProperties,
  RBXMFont,
} from 'rbxm-parser';
import * as rbxmParser from 'rbxm-parser';
import type { RobloxInstance, InstanceType } from './tipos.js';

const CLASSES_VALIDAS: ReadonlySet<string> = new Set([
  'Script', 'LocalScript', 'ModuleScript',
  'Folder', 'Model',
  'Part', 'MeshPart', 'UnionOperation', 'SpecialMesh',
  'SpawnLocation', 'Terrain', 'Camera',
  'Humanoid', 'HumanoidRootPart', 'Animation',
  'ScreenGui', 'BillboardGui', 'SurfaceGui',
  'Frame', 'ScrollingFrame', 'ViewportFrame',
  'TextLabel', 'TextButton', 'TextBox',
  'ImageLabel', 'ImageButton',
  'UIListLayout', 'UIGridLayout', 'UICorner', 'UIStroke', 'UIGradient', 'UIPadding', 'UIScale',
  'NumberValue', 'StringValue', 'BoolValue', 'IntValue', 'ObjectValue', 'Vector3Value', 'CFrameValue',
  'RayValue', 'BrickColorValue',
  'Sound', 'SoundGroup',
  'RemoteEvent', 'RemoteFunction', 'BindableEvent', 'BindableFunction',
  'ColorCorrectionEffect', 'BloomEffect', 'BlurEffect', 'SunRaysEffect', 'DepthOfFieldEffect',
  'WeldConstraint', 'HingeConstraint', 'RopeConstraint', 'BodyVelocity', 'BodyPosition',
  'ParticleEmitter', 'SurfaceSelection', 'Handles', 'ArcHandles',
  'Workspace', 'Players', 'Lighting', 'ReplicatedFirst', 'ReplicatedStorage',
  'DataModel',
  'ServerScriptService', 'ServerStorage', 'StarterGui', 'StarterPack', 'StarterPlayer',
  'StarterCharacterScripts', 'StarterPlayerScripts',
  'Teams', 'SoundService', 'TextChatService', 'RunService',
  'TweenService', 'UserInputService', 'CollectionService', 'DataStoreService',
  'HttpService', 'PathfindingService', 'PhysicsService',
  'AssetImportService', 'ExperienceStateRecordingService', 'InstanceFileSyncService',
  'UGCValidationService', 'CoreGuiConfiguration', 'CapturesViewConfiguration',
  'PlayerListConfiguration', 'SelfViewConfiguration', 'BaseCoreGuiConfiguration',
]);

const TIPOS_SCRIPT: ReadonlySet<string> = new Set(['Script', 'LocalScript', 'ModuleScript']);

const PROPS_CURADAS: ReadonlyArray<readonly [string, string]> = [
  ['Anchored', 'Anchored'],
  ['CanCollide', 'CanCollide'],
  ['CanQuery', 'CanQuery'],
  ['CanTouch', 'CanTouch'],
  ['CastShadow', 'CastShadow'],
  ['Locked', 'Locked'],
  ['Massless', 'Massless'],
  ['Reflectance', 'Reflectance'],
  ['Transparency', 'Transparency'],
  ['Size', 'Size'],
  ['CFrame', 'CFrame'],
  ['Material', 'Material'],
  ['Color', 'Color3uint8'],
  ['BrickColor', 'BrickColor'],
  ['Shape', 'Shape'],
  ['PartType', 'PartType'],
  ['Velocity', 'Velocity'],
  ['RotVelocity', 'RotVelocity'],
  ['PivotOffset', 'PivotOffset'],
  ['CollisionGroup', 'CollisionGroup'],
  ['Visible', 'Visible'],
  ['Active', 'Active'],
  ['BackgroundColor3', 'BackgroundColor3'],
  ['BackgroundTransparency', 'BackgroundTransparency'],
  ['BorderSizePixel', 'BorderSizePixel'],
  ['BorderColor3', 'BorderColor3'],
  ['ZIndex', 'ZIndex'],
  ['Rotation', 'Rotation'],
  ['Text', 'Text'],
  ['TextColor3', 'TextColor3'],
  ['TextSize', 'TextSize'],
  ['Font', 'Font'],
  ['TextWrapped', 'TextWrapped'],
  ['TextScaled', 'TextScaled'],
  ['TextXAlignment', 'TextXAlignment'],
  ['TextYAlignment', 'TextYAlignment'],
  ['TextStrokeTransparency', 'TextStrokeTransparency'],
  ['TextStrokeColor3', 'TextStrokeColor3'],
  ['LayoutOrder', 'LayoutOrder'],
  ['SortOrder', 'SortOrder'],
  ['VerticalAlignment', 'VerticalAlignment'],
  ['HorizontalAlignment', 'HorizontalAlignment'],
  ['Padding', 'Padding'],
  ['CornerRadius', 'CornerRadius'],
  ['Image', 'Image'],
  ['ImageColor3', 'ImageColor3'],
  ['ImageRectOffset', 'ImageRectOffset'],
  ['ImageRectSize', 'ImageRectSize'],
  ['ScaleType', 'ScaleType'],
  ['SliceCenter', 'SliceCenter'],
  ['PlaybackSpeed', 'PlaybackSpeed'],
  ['Volume', 'Volume'],
  ['SoundId', 'SoundId'],
  ['Looped', 'Looped'],
  ['PlayOnRemove', 'PlayOnRemove'],
  ['Duration', 'Duration'],
  ['Neutral', 'Neutral'],
  ['Brightness', 'Brightness'],
  ['Ambient', 'Ambient'],
  ['ClockTime', 'ClockTime'],
  ['GlobalShadows', 'GlobalShadows'],
  ['OutdoorAmbient', 'OutdoorAmbient'],
  ['EnvironmentDiffuseScale', 'EnvironmentDiffuseScale'],
  ['EnvironmentSpecularScale', 'EnvironmentSpecularScale'],
  ['Gravity', 'Gravity'],
  ['FilteringEnabled', 'FilteringEnabled'],
  ['FieldOfView', 'FieldOfView'],
  ['WalkSpeed', 'WalkSpeed'],
  ['JumpPower', 'JumpPower'],
  ['Health', 'Health'],
  ['MaxHealth', 'MaxHealth'],
  ['RigType', 'RigType'],
  ['Archivable', 'Archivable'],
  ['Enabled', 'Enabled'],
  ['MeshId', 'MeshId'],
  ['TextureId', 'TextureId'],
  ['Texture', 'Texture'],
  ['Scale', 'Scale'],
  ['Offset', 'Offset'],
  ['Value', 'Value'],
];

// ! writer da lib exige bigint para int64, json guarda number
const CHAVES_INT64: ReadonlySet<string> = new Set(['SourceAssetId', 'HistoryId']);

const CHAVES_ENUM: ReadonlySet<string> = new Set([
  'Material',
  'Shape',
  'PartType',
  'SortOrder',
  'ScaleType',
  'TextXAlignment',
  'TextYAlignment',
  'Font',
  'RigType',
  'VerticalAlignment',
  'HorizontalAlignment',
]);

function ehChaveInterna(chave: string): boolean {
  return chave.startsWith('_');
}

function paraBytesUtf8(texto: string): string {
  return Buffer.from(texto, 'utf8').toString('latin1');
}

function deBytesUtf8(texto: string): string {
  const convertido = Buffer.from(texto, 'latin1').toString('utf8');
  if (convertido.includes('\ufffd')) return texto;
  return convertido;
}

const ALIASES_PROPS: ReadonlyMap<string, string> = new Map([
  ['size', 'Size'],
  ['shape', 'Shape'],
  ['archivable', 'Archivable'],
]);

const TIPOS_TRADUZIDOS: ReadonlySet<number> = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 18,
  20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 32,
]);

// * nomes estaveis para as faces e eixos, bits conforme o formato binario
const NOMES_FACES: ReadonlyArray<readonly [number, string]> = [
  [1, 'Front'], [2, 'Bottom'], [4, 'Left'], [8, 'Back'], [16, 'Top'], [32, 'Right'],
];

const NOMES_EIXOS: ReadonlyArray<readonly [number, string]> = [
  [1, 'X'], [2, 'Y'], [4, 'Z'],
];

function facesParaBits(valor: unknown): number {
  let mascara = 0;
  if (!Array.isArray(valor)) return mascara;
  for (const item of valor) {
    if (typeof item === 'number') {
      mascara |= item;
      continue;
    }
    if (typeof item === 'string') {
      const par = NOMES_FACES.find(([bit, nome]) => nome === item);
      if (par) mascara |= par[0];
    }
  }
  return mascara;
}

function eixosParaBits(valor: unknown): number {
  let mascara = 0;
  if (!Array.isArray(valor)) return mascara;
  for (const item of valor) {
    if (typeof item === 'number') {
      mascara |= item;
      continue;
    }
    if (typeof item === 'string') {
      const par = NOMES_EIXOS.find(([bit, nome]) => nome === item);
      if (par) mascara |= par[0];
    }
  }
  return mascara;
}

function valorParaVector3(valor: unknown): Vector3 | null {
  if (valor instanceof Vector3) return valor;
  if (Array.isArray(valor) && valor.length === 3 && valor.every((n) => typeof n === 'number')) {
    return new Vector3(valor[0], valor[1], valor[2]);
  }
  if (typeof valor === 'string') {
    const nums = valor.split(/[,;\s]+/).map((n) => parseFloat(n.trim())).filter((n) => !Number.isNaN(n));
    if (nums.length === 3) return new Vector3(nums[0], nums[1], nums[2]);
    if (nums.length >= 6) return new Vector3(nums[0], nums[1], nums[2]);
  }
  if (valor && typeof valor === 'object') {
    const obj = valor as Record<string, unknown>;
    const tipo = (obj as { type?: string }).type;
    if (tipo === 'Vector3' && typeof obj.value === 'object' && obj.value) {
      return valorParaVector3(obj.value);
    }
    if (
      typeof obj.X === 'number' &&
      typeof obj.Y === 'number' &&
      typeof obj.Z === 'number'
    ) {
      return new Vector3(obj.X, obj.Y, obj.Z);
    }
    if (
      typeof obj.x === 'number' &&
      typeof obj.y === 'number' &&
      typeof obj.z === 'number'
    ) {
      return new Vector3(obj.x, obj.y, obj.z);
    }
  }
  return null;
}

function valorParaColor3(valor: unknown): Color3 | null {
  if (valor instanceof Color3) return valor;
  if (typeof valor === 'string' && /^#[0-9a-fA-F]{6}$/.test(valor)) {
    const r = parseInt(valor.slice(1, 3), 16);
    const g = parseInt(valor.slice(3, 5), 16);
    const b = parseInt(valor.slice(5, 7), 16);
    return new Color3(r / 255, g / 255, b / 255);
  }
  if (typeof valor === 'string') {
    const nums = valor.split(/[,;\s]+/).map((n) => parseFloat(n.trim())).filter((n) => !Number.isNaN(n));
    if (nums.length === 3) return new Color3(nums[0] / 255, nums[1] / 255, nums[2] / 255);
  }
  if (Array.isArray(valor) && valor.length === 3 && valor.every((n) => typeof n === 'number')) {
    return new Color3(valor[0] / 255, valor[1] / 255, valor[2] / 255);
  }
  if (valor && typeof valor === 'object') {
    const obj = valor as Record<string, unknown>;
    const tipo = (obj as { type?: string }).type;
    if (tipo === 'Color3' && typeof obj.value === 'object' && obj.value) {
      return valorParaColor3(obj.value);
    }
    if (
      typeof obj.R === 'number' &&
      typeof obj.G === 'number' &&
      typeof obj.B === 'number'
    ) {
      return new Color3(obj.R, obj.G, obj.B);
    }
    if (
      typeof obj.r === 'number' &&
      typeof obj.g === 'number' &&
      typeof obj.b === 'number'
    ) {
      return new Color3(obj.r, obj.g, obj.b);
    }
  }
  return null;
}

function valorParaCframe(valor: unknown): CFrame | null {
  if (valor instanceof CFrame) return valor;
  if (valor && typeof valor === 'object' && (valor as { type?: string }).type === 'CFrame') {
    const bruto = (valor as { value?: unknown }).value;
    if (bruto && typeof bruto === 'object') {
      const b = bruto as { posicao?: unknown; matriz?: unknown; position?: unknown };
      const posicao = valorParaVector3(b.posicao ?? b.position);
      const matriz = Array.isArray(b.matriz) && b.matriz.length === 9 ? b.matriz : null;
      if (posicao) return new CFrame(posicao, matriz ?? [0, 0, 0, 1, 0, 0, 0, 1, 0]);
    }
  }
  if (
    valor &&
    typeof valor === 'object' &&
    typeof (valor as Record<string, unknown>).Position === 'object' &&
    typeof (valor as Record<string, unknown>).Position !== null
  ) {
    const obj = valor as { Position?: unknown; Orientation?: unknown; orientation?: unknown };
    const posicao = valorParaVector3(obj.Position);
    const orient = obj.Orientation ?? obj.orientation;
    const orientacao = Array.isArray(orient) ? orient : [0, 0, 0];
    if (posicao) return new CFrame(posicao, orientacao);
  }
  return null;
}

function valorParaUdim2(valor: unknown): UDim2 | null {
  if (valor instanceof UDim2) return valor;
  if (typeof valor === 'string') {
    const nums = valor.split(/[,;\s]+/).map((n) => parseFloat(n.trim())).filter((n) => !Number.isNaN(n));
    if (nums.length >= 4) {
      return new UDim2(
        new UDim(nums[0], nums[1]),
        new UDim(nums[2], nums[3]),
      );
    }
  }
  if (valor && typeof valor === 'object') {
    const obj = valor as Record<string, unknown>;
    if ((obj as { type?: string }).type === 'UDim2') {
      const bruto = (obj as { value?: unknown }).value;
      if (bruto && typeof bruto === 'object') {
        const b = bruto as { X?: unknown; Y?: unknown };
        const x = b.X as { Scale?: number; Offset?: number } | undefined;
        const y = b.Y as { Scale?: number; Offset?: number } | undefined;
        if (x && y) {
          return new UDim2(new UDim(x.Scale ?? 0, x.Offset ?? 0), new UDim(y.Scale ?? 0, y.Offset ?? 0));
        }
      }
    }
  }
  return null;
}

function valorParaEnum(valor: unknown, chave: string): EnumItem | null {
  if (valor instanceof EnumItem) return valor;
  if (typeof valor === 'string') {
    const classeEnum = (rbxmParser as unknown as Record<string, unknown>)[chave] as
      | { [nome: string]: unknown }
      | undefined;
    if (classeEnum) {
      const item = classeEnum[valor] as EnumItem | undefined;
      if (item instanceof EnumItem) return item;
    }
    return null;
  }
  if (valor && typeof valor === 'object') {
    const obj = valor as { value?: unknown };
    if ((obj as { type?: string }).type === 'Enum' && obj.value && typeof obj.value === 'object') {
      const item = obj.value as { valor?: number; value?: number };
      const numero = typeof item.valor === 'number' ? item.valor : typeof item.value === 'number' ? item.value : null;
      if (numero !== null) return EnumItem.MakeUnknownEnum(numero);
    }
  }
  return null;
}

const CLASSES_GUI: ReadonlySet<string> = new Set([
  'ScreenGui', 'BillboardGui', 'SurfaceGui',
  'Frame', 'ScrollingFrame', 'TextLabel', 'TextButton', 'TextBox',
  'ImageLabel', 'ImageButton', 'ViewportFrame',
  'UIListLayout', 'UIGridLayout', 'UICorner', 'UIStroke', 'UIGradient', 'UIPadding', 'UIScale',
]);

const CHAVES_COR: ReadonlySet<string> = new Set([
  'BackgroundColor3', 'TextColor3', 'TextStrokeColor3', 'BorderColor3', 'ImageColor3',
  'Color', 'Ambient', 'OutdoorAmbient', 'ScrollBarImageColor3',
]);

const CHAVES_UDIM2: ReadonlySet<string> = new Set([
  'Size', 'Position', 'CanvasSize', 'CellSize', 'CellPadding',
  'Padding', 'CornerRadius', 'SliceCenter',
]);

function escreverPropriedade(inst: CoreInstance, chave: string, valor: unknown): void {
  const base = inst as unknown as Record<string, unknown>;
  // * setprop generico necessario para tipos sem setter dedicado na lib
  const instSet = inst as unknown as { SetProp: (nome: string, tipo: number, valor: unknown) => void };
  let alvo = chave;
  if (chave === 'Color' && (inst as { IsAUnsafe?: (c: string) => boolean }).IsAUnsafe?.('BasePart')) {
    alvo = 'Color3uint8';
  }
  const ehGui = CLASSES_GUI.has(inst.ClassName);
  const ehBasePart = (inst as { IsAUnsafe?: (c: string) => boolean }).IsAUnsafe?.('BasePart');
  try {
    if (valor instanceof Vector2 || (Array.isArray(valor) && valor.length === 2 && valor.every((n) => typeof n === 'number'))) {
      const v2 = Array.isArray(valor) ? new Vector2(valor[0], valor[1]) : valor;
      base[alvo] = v2;
      return;
    }
    if (valor instanceof Vector3 || Array.isArray(valor)) {
      const v3 = valorParaVector3(valor);
      if (v3) base[alvo] = v3;
      return;
    }
    if (typeof valor === 'string') {
      if (CHAVES_ENUM.has(chave)) {
        const e = valorParaEnum(valor, chave);
        if (e) {
          base[alvo] = e;
          return;
        }
      }
      if (ehGui && CHAVES_UDIM2.has(chave)) {
        const u = valorParaUdim2(valor);
        if (u) {
          base[alvo] = u;
          return;
        }
      }
      if (CHAVES_COR.has(chave) && !ehBasePart) {
        const c3 = valorParaColor3(valor);
        if (c3) {
          base[alvo] = c3;
          return;
        }
      }
      const v3 = valorParaVector3(valor);
      if (v3) {
        base[alvo] = v3;
        return;
      }
      const u = valorParaUdim2(valor);
      if (u && CHAVES_UDIM2.has(chave)) {
        base[alvo] = u;
        return;
      }
    }
    if (valor && typeof valor === 'object') {
      const tipo = (valor as { type?: string }).type;
      if (tipo === 'Vector3') {
        const v3 = valorParaVector3(valor);
        if (v3) base[alvo] = v3;
        return;
      }
      if (tipo === 'Color3') {
        const c3 = valorParaColor3(valor);
        if (c3) base[alvo] = c3;
        return;
      }
      if (tipo === 'CFrame') {
        const cf = valorParaCframe(valor);
        if (cf) base[alvo] = cf;
        return;
      }
      if (tipo === 'UDim2') {
        const u = valorParaUdim2(valor);
        if (u) base[alvo] = u;
        return;
      }
      if (tipo === 'UDim' && typeof (valor as { value?: { Scale?: number; Offset?: number } }).value?.Scale === 'number') {
        const v = (valor as { value: { Scale: number; Offset: number } }).value;
        base[alvo] = new UDim(v.Scale, v.Offset);
        return;
      }
      if (tipo === 'Enum') {
        const e = valorParaEnum(valor, chave);
        if (e) base[alvo] = e;
        return;
      }
      if (tipo === 'Ray') {
        const bruto = (valor as { value?: { origin?: unknown; direction?: unknown } }).value;
        const origem = valorParaVector3(bruto?.origin);
        const direcao = valorParaVector3(bruto?.direction);
        if (origem && direcao) {
          // * setprop generico porque nem toda classe tem setter para o tipo
          instSet.SetProp(alvo, 8, new Ray(origem, direcao));
          return;
        }
      }
      if (tipo === 'Faces') {
        const bruto = (valor as { value?: unknown }).value;
        const bits = facesParaBits(bruto);
        const faces = NOMES_FACES.filter(([bit]) => (bits & bit) > 0).map(([bit]) => bit);
        instSet.SetProp(alvo, 9, new Faces(...faces));
        return;
      }
      if (tipo === 'Axes') {
        const bruto = (valor as { value?: unknown }).value;
        const bits = eixosParaBits(bruto);
        const eixos = NOMES_EIXOS.filter(([bit]) => (bits & bit) > 0).map(([bit]) => bit);
        instSet.SetProp(alvo, 10, new Axes(...eixos));
        return;
      }
      if (tipo === 'NumberSequence') {
        const bruto = (valor as { value?: unknown }).value;
        if (Array.isArray(bruto)) {
          const pontos = bruto
            .filter((p): p is { time: number; value: number; envelope: number } =>
              typeof p === 'object' && p !== null &&
              typeof (p as { time?: unknown }).time === 'number' &&
              typeof (p as { value?: unknown }).value === 'number' &&
              typeof (p as { envelope?: unknown }).envelope === 'number')
            .map((p) => new NumberSequenceKeypoint(p.time, p.value, p.envelope));
          if (pontos.length > 0) {
            instSet.SetProp(alvo, 21, new NumberSequence(...pontos));
            return;
          }
        }
      }
      if (tipo === 'ColorSequence') {
        const bruto = (valor as { value?: unknown }).value;
        if (Array.isArray(bruto)) {
          const pontos = bruto
            .filter((p): p is { time: number; color: unknown } =>
              typeof p === 'object' && p !== null && typeof (p as { time?: unknown }).time === 'number')
            .map((p) => {
              const cor = valorParaColor3(p.color);
              return cor ? new ColorSequenceKeypoint(p.time, cor) : null;
            })
            .filter((p): p is ColorSequenceKeypoint => p !== null);
          if (pontos.length > 0) {
            instSet.SetProp(alvo, 22, new ColorSequence(...pontos));
            return;
          }
        }
      }
      if (tipo === 'NumberRange') {
        const bruto = (valor as { value?: unknown }).value;
        if (Array.isArray(bruto) && bruto.length === 2 &&
            typeof bruto[0] === 'number' && typeof bruto[1] === 'number') {
          instSet.SetProp(alvo, 23, new NumberRange(bruto[0], bruto[1]));
          return;
        }
      }
      if (tipo === 'Rect') {
        const bruto = (valor as { value?: unknown }).value;
        if (Array.isArray(bruto) && bruto.length === 2 &&
            Array.isArray(bruto[0]) && bruto[0].length === 2 &&
            Array.isArray(bruto[1]) && bruto[1].length === 2) {
          const [x1, y1] = bruto[0] as [number, number];
          const [x2, y2] = bruto[1] as [number, number];
          instSet.SetProp(alvo, 24, new Rect(new Vector2(x1, y1), new Vector2(x2, y2)));
          return;
        }
      }
      if (tipo === 'PhysicalProperties') {
        const bruto = (valor as { value?: Record<string, number> }).value;
        if (bruto && typeof bruto === 'object') {
          const campos = ['density', 'friction', 'elasticity', 'frictionWeight', 'elasticityWeight'];
          if (campos.every((c) => typeof bruto[c] === 'number')) {
            instSet.SetProp(alvo, 25, new PhysicalProperties(
              bruto.density, bruto.friction, bruto.elasticity,
              bruto.frictionWeight, bruto.elasticityWeight,
            ));
            return;
          }
        }
      }
      if (tipo === 'Font') {
        const bruto = (valor as { value?: Record<string, unknown> }).value;
        if (bruto && typeof bruto === 'object' && typeof bruto.family === 'string' &&
            typeof bruto.weight === 'number' && typeof bruto.style === 'number') {
          const face = typeof bruto.cachedFaceId === 'string' ? bruto.cachedFaceId : undefined;
          instSet.SetProp(alvo, 32, new RBXMFont(bruto.family, bruto.weight, bruto.style, face));
          return;
        }
      }
      if (tipo === 'BrickColor' && typeof (valor as { value?: unknown }).value === 'number') {
        instSet.SetProp(alvo, 11, (valor as { value: number }).value);
        return;
      }
      if (tipo === 'Bytecode' && typeof (valor as { value?: unknown }).value === 'string') {
        instSet.SetProp(alvo, 29, Buffer.from((valor as { value: string }).value, 'base64').toString('latin1'));
        return;
      }
      if (Array.isArray(valor) && valor.length === 3 && valor.every((n) => typeof n === 'number')) {
        const v3 = valorParaVector3(valor);
        if (v3) base[alvo] = v3;
        return;
      }
      const c3 = valorParaColor3(valor);
      if (c3) {
        base[alvo] = c3;
        return;
      }
    }
    if (typeof valor === 'string' && /^#[0-9a-fA-F]{6}$/.test(valor)) {
      const c3 = valorParaColor3(valor);
      if (c3) {
        base[alvo] = c3;
        return;
      }
    }
    if (typeof valor === 'number' && CHAVES_ENUM.has(chave)) {
      base[alvo] = EnumItem.MakeUnknownEnum(valor);
      return;
    }
    if (typeof valor === 'number' && CHAVES_INT64.has(chave)) {
      // ! writer da lib exige bigint para int64, json guarda number
      base[alvo] = BigInt(valor);
      return;
    }
    base[alvo] = typeof valor === 'string' ? paraBytesUtf8(valor) : valor;
  } catch {
    return;
  }
}

const factoryPorClasse = new ClassMap();

export interface WorkspaceParseado {
  instancias: Record<string, RobloxInstance>;
  raizes: string[];
}

export function instanciasParaRbxm(instancias: Record<string, RobloxInstance>): Buffer {
  const arquivo = new RobloxFile();

  const instanciaParaNucleo = (inst: RobloxInstance): CoreInstance => {
    const classe = typeof inst.properties?._classeRbxm === 'string'
      ? inst.properties._classeRbxm
      : inst.type;
    const factory = factoryPorClasse.getFactory(classe);
    const nucleo = factory ? factory() : new ClassMap().getFactory('Folder')!();
    nucleo.Name = paraBytesUtf8(inst.name);

    if (TIPOS_SCRIPT.has(inst.type) && typeof inst.content === 'string') {
      try {
        (nucleo as unknown as { Source?: string }).Source = paraBytesUtf8(inst.content);
      } catch {
      }
    }

    if (inst.properties && typeof inst.properties === 'object') {
      for (const [chave, valor] of Object.entries(inst.properties)) {
        if (ehChaveInterna(chave)) continue;
        if (valor === null || valor === undefined) continue;
        escreverPropriedade(nucleo, chave, valor);
      }
    }
    return nucleo;
  };

  const montar = (inst: RobloxInstance): CoreInstance => {
    const nucleo = instanciaParaNucleo(inst);
    for (const filhoId of inst.children) {
      const filho = instancias[filhoId];
      if (!filho) continue;
      const nucleoFilho = montar(filho);
      nucleoFilho.Parent = nucleo;
    }
    return nucleo;
  };

  const raizes = Object.values(instancias).filter((i) => !i.parentId);
  for (const raiz of raizes) {
    arquivo.AddRoot(montar(raiz));
  }

  return arquivo.WriteToBuffer();
}

function color3ParaHex(cor: Color3): string {
  const r = Math.round(Color3.FloatToUint8(cor.R)).toString(16).padStart(2, '0');
  const g = Math.round(Color3.FloatToUint8(cor.G)).toString(16).padStart(2, '0');
  const b = Math.round(Color3.FloatToUint8(cor.B)).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

function valorLidoParaStore(valor: unknown, tipo: number): unknown {
  if (tipo === 11 && typeof valor === 'number') {
    return { type: 'BrickColor', value: valor };
  }
  if (tipo === 29 && typeof valor === 'string') {
    // * bytecode e binario, base64 preserva os bytes no json
    return { type: 'Bytecode', value: Buffer.from(valor, 'latin1').toString('base64') };
  }
  if (typeof valor === 'bigint') return Number(valor);
  if (valor instanceof Ray) {
    return {
      type: 'Ray',
      value: {
        origin: [valor.Origin.X, valor.Origin.Y, valor.Origin.Z],
        direction: [valor.Direction.X, valor.Direction.Y, valor.Direction.Z],
      },
    };
  }
  if (valor instanceof Faces) {
    const nomes = valor.Faces.map((face) => {
      const par = NOMES_FACES.find(([bit]) => bit === face);
      return par ? par[1] : String(face);
    });
    return { type: 'Faces', value: nomes };
  }
  if (valor instanceof Axes) {
    const nomes = valor.Axes.map((eixo) => {
      const par = NOMES_EIXOS.find(([bit]) => bit === eixo);
      return par ? par[1] : String(eixo);
    });
    return { type: 'Axes', value: nomes };
  }
  if (valor instanceof NumberSequence) {
    return {
      type: 'NumberSequence',
      value: valor.Keypoints.map((ponto) => ({
        time: ponto.Time,
        value: ponto.Value,
        envelope: ponto.Envelope,
      })),
    };
  }
  if (valor instanceof ColorSequence) {
    return {
      type: 'ColorSequence',
      value: valor.Keypoints.map((ponto) => ({
        time: ponto.Time,
        color: color3ParaHex(ponto.Color),
      })),
    };
  }
  if (valor instanceof NumberRange) {
    return { type: 'NumberRange', value: [valor.Min, valor.Max] };
  }
  if (valor instanceof Rect) {
    return {
      type: 'Rect',
      value: [
        [valor.Min.X, valor.Min.Y],
        [valor.Max.X, valor.Max.Y],
      ],
    };
  }
  if (valor instanceof PhysicalProperties) {
    return {
      type: 'PhysicalProperties',
      value: {
        density: valor.Density,
        friction: valor.Friction,
        elasticity: valor.Elasticity,
        frictionWeight: valor.FrictionWeight,
        elasticityWeight: valor.ElasticityWeight,
      },
    };
  }
  if (valor instanceof RBXMFont) {
    return {
      type: 'Font',
      value: {
        family: valor.Family,
        weight: valor.Weight,
        style: valor.Style,
        cachedFaceId: valor.CachedFaceId ?? null,
      },
    };
  }
  if (valor instanceof Vector3) return [valor.X, valor.Y, valor.Z];
  if (valor instanceof Vector2) return [valor.X, valor.Y];
  if (valor instanceof UDim) {
    return {
      type: 'UDim',
      value: { Scale: valor.Scale, Offset: valor.Offset },
    };
  }
  if (valor instanceof SharedString) return deBytesUtf8(valor.Value);
  if (valor instanceof CFrame) {
    return {
      type: 'CFrame',
      value: {
        posicao: [valor.Position.X, valor.Position.Y, valor.Position.Z],
        matriz: Array.isArray(valor.Orientation) ? [...valor.Orientation] : [0, 0, 0, 1, 0, 0, 0, 1, 0],
      },
    };
  }
  if (valor instanceof UDim2) {
    return {
      type: 'UDim2',
      value: {
        X: { Scale: valor.X.Scale, Offset: valor.X.Offset },
        Y: { Scale: valor.Y.Scale, Offset: valor.Y.Offset },
      },
    };
  }
  if (valor instanceof EnumItem) {
    return { type: 'Enum', value: { nome: valor.Name, valor: valor.Value } };
  }
  if (valor instanceof Color3) {
    return color3ParaHex(valor);
  }
  return valor;
}

function lerPropriedades(nucleo: CoreInstance): Record<string, unknown> {
  const resultado: Record<string, unknown> = {};
  const mapa = (nucleo as unknown as { _props?: Map<string, { type: number; value: unknown }> })._props;
  if (!mapa) return resultado;
for (const [chave, prop] of mapa) {
        if (chave === 'Name') continue;
        // * source de script vai para content, bytecode e excecao e tratado como propriedade
        if (chave === 'Source' && prop.type !== 29) continue;
        if (!TIPOS_TRADUZIDOS.has(prop.type)) continue;
    try {
      const bruto = typeof prop.value === 'string' ? deBytesUtf8(prop.value) : prop.value;
      const valor = valorLidoParaStore(bruto, prop.type);
      if (valor === undefined) continue;
      if (typeof valor === 'object' && valor !== null && !Array.isArray(valor) && !('type' in valor)) continue;
      resultado[ALIASES_PROPS.get(chave) ?? chave] = valor;
    } catch {
      continue;
    }
  }
  return resultado;
}

function obterSourceBruto(nucleo: CoreInstance): string | undefined {
  const prop = (nucleo as unknown as { _props?: Map<string, { type: number; value: unknown }> })._props?.get('Source');
  const bruto = prop?.value;
  if (typeof bruto === 'string') return deBytesUtf8(bruto);
  if (bruto instanceof SharedString) return deBytesUtf8(bruto.Value);
  return undefined;
}

export function rbxmParaInstancias(buffer: Buffer): WorkspaceParseado {
  const arquivo = RobloxFile.ReadFromBuffer(buffer);
  if (!arquivo) {
    throw new Error('falha ao parsear arquivo rbxm');
  }

  const instancias: Record<string, RobloxInstance> = {};
  const raizes: string[] = [];
  let sequencia = 0;

  const registrar = (nucleo: CoreInstance): string => {
    sequencia += 1;
    const id = `ws-${sequencia}`;
    const className = nucleo.ClassName;
    const type = CLASSES_VALIDAS.has(className) ? (className as InstanceType) : 'Folder';
    const properties = lerPropriedades(nucleo);
    if (type === 'Folder' && className !== 'Folder') {
      properties._classeRbxm = className;
    }
    const inst: RobloxInstance = {
      id,
      name: deBytesUtf8(nucleo.Name),
      type,
      children: [],
      parentId: null,
      properties,
    };
    if (TIPOS_SCRIPT.has(className)) {
      // * bytecode nao e texto, fica na propriedade e nao no content
      const mapaProps = (nucleo as unknown as { _props?: Map<string, { type: number; value: unknown }> })._props;
      const propSource = mapaProps?.get('Source');
      if (propSource?.type !== 29) {
        const source = (nucleo as unknown as { Source?: string }).Source ?? obterSourceBruto(nucleo);
        if (typeof source === 'string') {
          inst.content = deBytesUtf8(source);
          inst.language = 'Luau';
        }
      }
    }
    instancias[id] = inst;

    for (const filho of nucleo.Children) {
      const idFilho = registrar(filho);
      instancias[idFilho].parentId = id;
      inst.children.push(idFilho);
    }
    return id;
  };

  for (const raiz of arquivo.Roots) {
    raizes.push(registrar(raiz));
  }
  return { instancias, raizes };
}
