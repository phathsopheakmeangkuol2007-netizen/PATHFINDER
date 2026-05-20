export interface TopicNode {
  id: string;
  title: string;
}

export interface Career {
  id: string;
  title: string;
  count: string;
  icon: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  salary: string;
  category: 'Software Engineer' | 'Cloud Computing' | 'Networking' | 'Cyber Security' | 'Database' | 'Design' | 'Engineering';
  topics: TopicNode[];
  roadmapShUrl?: string;
}

export interface User {
  email: string;
  name: string;
}

export interface UserProgress {
  completedNodes: string[]; // roadmapId-nodeId
}
