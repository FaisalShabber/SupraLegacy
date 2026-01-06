
export interface SupraSpec {
  label: string;
  value: string;
}

export interface GenerationConfig {
  color: string;
  environment: string;
  angle: string;
}

export interface GeneratedImage {
  url: string;
  timestamp: number;
}
