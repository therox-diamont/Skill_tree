export type DomainId =
  | 'core'
  | 'web-ui'
  | 'systems-os'
  | 'data-ai'
  | 'security-crypto'
  | 'cloud-distributed'
  | 'algorithms-theory'
  | 'graphics-media'
  | 'embedded-iot'
  | 'engineering-tools';

export type SkillTier =
  | 'origin'
  | 'gateway'
  | 'pillar'
  | 'core'
  | 'notable'
  | 'specialization'
  | 'mastery'
  | 'apex'
  | 'satellite';

export type SkillStatus =
  | 'unexplored'
  | 'learning'
  | 'prevalidated'
  | 'proficient'
  | 'proven';

export type ProofType = 'github-repo' | 'github-pr' | 'live-demo' | 'article' | 'certificate';

export type ChallengeDifficulty = 'starter' | 'builder' | 'hardcore';

export interface SkillChallenge {
  id: string;
  difficulty: ChallengeDifficulty;
  title: string;
  prompt: string;
  criteria: string[];
  estimatedHours: string;
}

export interface ProofVerification {
  status: 'verified' | 'unverified' | 'not-found';
  canonicalRepo?: string;
  language?: string | null;
  stars?: number;
  isPublic?: boolean;
  ownerMatch?: boolean;
  pushedAt?: string;
  checkedAt: string;
}

export interface ProofItem {
  id: string;
  title: string;
  url: string;
  type: ProofType;
  summary: string;
  tags: string[];
  challengeId?: string;
  verification?: ProofVerification;
  addedAt: string;
}

export interface DomainConfig {
  id: Exclude<DomainId, 'core'>;
  name: string;
  shortName: string;
  tagline: string;
  color: string;
  glowColor: string;
  dimColor: string;
  /** Center angle in degrees (canvas convention: -90 is top, 0 is right, 90 is bottom, 180 is left) */
  angleDeg: number;
}

export interface SatelliteSeed {
  id: string;
  name: string;
  kind: 'tool' | 'subskill';
  description: string;
  tags?: string[];
}

export interface SkillSeed {
  id: string;
  name: string;
  shortName?: string;
  description: string;
  competencies: string[];
  tags: string[];
  tools?: string[];
  challenges?: SkillChallenge[];
}

export interface BranchSeed {
  id: string;
  name: string;
  pillar: SkillSeed;
  foundations: [SkillSeed, SkillSeed];
  notable: SkillSeed;
  specializations: [SkillSeed, SkillSeed, SkillSeed];
  mastery: [SkillSeed, SkillSeed, SkillSeed];
  apex: SkillSeed;
}

export interface DomainSeed {
  domainId: Exclude<DomainId, 'core'>;
  gateway: SkillSeed;
  branches: [BranchSeed, BranchSeed, BranchSeed];
}

export interface SkillNode {
  id: string;
  name: string;
  shortName: string;
  domainId: DomainId;
  branchId?: string;
  branchName?: string;
  tier: SkillTier;
  satelliteKind?: 'tool' | 'subskill';
  parentId?: string;
  description: string;
  competencies: string[];
  tools: string[];
  challenges: SkillChallenge[];
  tags: string[];
  prerequisites: string[];
  /** World coordinates in the Atlas plane (center is 0,0) */
  x: number;
  y: number;
  /** Polar coordinates for radial helpers */
  radius: number;
  angleRad: number;
  /** Base node visual radius in world units */
  nodeRadius: number;
}

export interface SkillEdge {
  id: string;
  from: string;
  to: string;
  domainId: DomainId;
  kind: 'primary' | 'ring' | 'synergy' | 'satellite';
}

export interface SkillQuizAttempt {
  passed: boolean;
  score: number;
  total: number;
  passThreshold: number;
  repoFullName?: string;
  projectQuestionsCount?: number;
  completedAt: string;
}

export interface UserSkillProgress {
  status: SkillStatus;
  notes?: string;
  proofs: ProofItem[];
  /** Tracks checked acceptance criteria per challengeId, e.g. { "ch-1": [0, 2] } */
  completedCriteria?: Record<string, number[]>;
  /** Latest skill verification quiz result (from repo + concept verification) */
  quizResult?: SkillQuizAttempt;
}

export interface UserProfile {
  displayName: string;
  githubUsername: string;
  headline: string;
  bio: string;
  onboardingDismissed?: boolean;
  skills: Record<string, UserSkillProgress>;
}
