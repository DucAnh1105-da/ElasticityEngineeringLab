export type VideoLanguage = 'vi' | 'en';

export type VideoRole = 'primary' | 'supplementary';

export type VerificationStatus =
  | 'transcript+metadata'
  | 'metadata+chapters';

export type CoverageStatus = 'Complete' | 'Partial' | 'Insufficient';

export type VideoAvailability = 'available' | 'unavailable' | 'private' | 'restricted';

export interface TimestampMarker {
  startSeconds: number;
  endSeconds?: number;
  label: string;
  /** Only true when independently checked against transcript/source. */
  verified: boolean;
}

export interface Video {
  /** Stable internal ID; currently the YouTube video ID. */
  id: string;
  /** One or more lesson IDs. One record can serve multiple lessons. */
  lessonIds: string[];
  lessonTitles: string[];
  title: string;
  youtubeUrl: string;
  youtubeId: string;
  instructor: string;
  institution: string;
  language: VideoLanguage;
  durationSeconds: number;
  durationText: string;
  score: number;
  classification: 'Priority selection' | 'Approved';
  role: VideoRole;
  topics: string[];
  verificationStatus: VerificationStatus;
  transcriptReviewed: boolean;
  availability: VideoAvailability;
  coverageByLesson: Partial<Record<string, CoverageStatus>>;
  limitations: string;
  academicNotes: string;
  /** Empty unless independently verified. Never fabricate timestamps. */
  timestamps: TimestampMarker[];
}