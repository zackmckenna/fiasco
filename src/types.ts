export interface Relationship {
  relationship: string;
  detail: string;
  detailType: 'need' | 'location' | 'object';
}

export interface FiascoSetup {
  playset: string;
  players: string[];
  relationships: Relationship[];
}

export interface PlaysetCategory {
  name: string;
  options: string[];
}

export interface Playset {
  id: string;
  name: string;
  description: string;
  relationships: PlaysetCategory[];
  needs: PlaysetCategory[];
  locations: PlaysetCategory[];
  objects: PlaysetCategory[];
}
