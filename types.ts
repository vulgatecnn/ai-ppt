export interface SlideData {
  title: string;
  subtitle?: string;
  contentPoints: string[];
  visualDescription: string; // Used to prompt a placeholder image or describe the scene
  yearRange?: string;
  speakerNotes: string;
}

export interface PresentationData {
  topic: string;
  slides: SlideData[];
}

export enum AppState {
  IDLE = 'IDLE',
  GENERATING = 'GENERATING',
  VIEWING = 'VIEWING',
  ERROR = 'ERROR'
}