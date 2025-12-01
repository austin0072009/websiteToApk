export interface AppConfig {
  appName: string;
  packageName: string;
  domains: string[];
  logo: File | null;
}

export interface GeneratedFile {
  filename: string;
  language: 'kotlin' | 'xml' | 'gradle';
  content: string;
}

export enum Step {
  CONFIG = 0,
  PREVIEW = 1,
}

export interface BuildResponse {
  files: GeneratedFile[];
  instructions: string;
}
