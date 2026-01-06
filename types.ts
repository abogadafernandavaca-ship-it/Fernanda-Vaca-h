
export type TaskStatus = 'pending' | 'done';

export interface Task {
  id: number;
  name: string;
  type: string;
  status: TaskStatus;
  url: string;
  description: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AIResponse {
  text: string;
  sources?: GroundingSource[];
}
