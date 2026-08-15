export type InstanceType =
  | 'Script' | 'LocalScript' | 'ModuleScript'
  | 'Folder' | 'Model'
  | 'Part' | 'MeshPart' | 'UnionOperation' | 'SpecialMesh'
  | 'SpawnLocation' | 'Terrain' | 'Camera'
  | 'Humanoid' | 'HumanoidRootPart' | 'Animation'
  | 'ScreenGui' | 'BillboardGui' | 'SurfaceGui'
  | 'Frame' | 'ScrollingFrame' | 'ViewportFrame'
  | 'TextLabel' | 'TextButton' | 'TextBox'
  | 'ImageLabel' | 'ImageButton'
  | 'UIListLayout' | 'UIGridLayout' | 'UICorner' | 'UIStroke' | 'UIGradient' | 'UIPadding' | 'UIScale'
  | 'NumberValue' | 'StringValue' | 'BoolValue' | 'IntValue' | 'ObjectValue' | 'Vector3Value' | 'CFrameValue'
  | 'Sound' | 'SoundGroup'
  | 'RemoteEvent' | 'RemoteFunction' | 'BindableEvent' | 'BindableFunction'
  | 'ColorCorrectionEffect' | 'BloomEffect' | 'BlurEffect' | 'SunRaysEffect' | 'DepthOfFieldEffect'
  | 'WeldConstraint' | 'HingeConstraint' | 'RopeConstraint' | 'BodyVelocity' | 'BodyPosition'
  | 'Workspace' | 'Players' | 'Lighting' | 'ReplicatedFirst' | 'ReplicatedStorage'
  | 'ServerScriptService' | 'ServerStorage' | 'StarterGui' | 'StarterPack' | 'StarterPlayer'
  | 'StarterCharacterScripts' | 'StarterPlayerScripts'
  | 'Teams' | 'SoundService' | 'TextChatService' | 'RunService'
  | 'TweenService' | 'UserInputService' | 'CollectionService' | 'DataStoreService'
  | 'HttpService' | 'PathfindingService' | 'PhysicsService'
  | 'AssetImportService' | 'ExperienceStateRecordingService' | 'InstanceFileSyncService'
  | 'UGCValidationService' | 'CoreGuiConfiguration' | 'CapturesViewConfiguration'
  | 'PlayerListConfiguration' | 'SelfViewConfiguration' | 'BaseCoreGuiConfiguration';

export interface RobloxInstance {
  id: string;
  name: string;
  type: InstanceType;
  children: string[];
  parentId: string | null;
  properties: Record<string, any>;
  content?: string;
  language?: 'Luau' | 'Propria' | 'TypeScript';
  tags?: string[];
}
