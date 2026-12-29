import { describe, expect, it } from 'vitest';
import { LESSONS } from './index';
import {
  VIDEOS,
  getCoverageForLesson,
  getPrimaryVideo,
  getVideosForLesson,
  validateVideo,
  validateVideos,
} from './videos';

const validLessonIds = LESSONS.map((lesson) => lesson.id);

describe('lecture video data', () => {
  it('has the selected catalogue with unique records', () => {
    expect(VIDEOS).toHaveLength(28);
    expect(new Set(VIDEOS.map((video) => video.id)).size).toBe(28);
    expect(new Set(VIDEOS.map((video) => video.youtubeId)).size).toBe(28);
  });

  it('has 12 primary and 16 supplementary unique records, with 29 lesson associations', () => {
    expect(VIDEOS.filter((video) => video.role === 'primary')).toHaveLength(12);
    expect(VIDEOS.filter((video) => video.role === 'supplementary')).toHaveLength(16);
    expect(VIDEOS.reduce((total, video) => total + video.lessonIds.length, 0)).toBe(29);
  });

  it('maps every video to a valid lesson and every lesson has coverage', () => {
    const valid = new Set(validLessonIds);
    for (const video of VIDEOS) {
      for (const lessonId of video.lessonIds) expect(valid.has(lessonId)).toBe(true);
    }
    for (const lesson of LESSONS) {
      expect(getVideosForLesson(lesson.id).length).toBeGreaterThan(0);
      if (lesson.id !== 'ch8-2') expect(getPrimaryVideo(lesson.id)).toBeDefined();
      expect(['Complete', 'Partial', 'Insufficient']).toContain(getCoverageForLesson(lesson.id));
    }
  });

  it('preserves partial/insufficient coverage and Chapter 8 warnings', () => {
    expect(getCoverageForLesson('ch4-2')).toBe('Partial');
    expect(getCoverageForLesson('ch6-2')).toBe('Partial');
    expect(getCoverageForLesson('ch8-1')).toBe('Partial');
    expect(getCoverageForLesson('ch8-2')).toBe('Insufficient');
    expect(getVideosForLesson('ch8-2').every((video) => video.role === 'supplementary')).toBe(true);
  });

  it('contains no fabricated timestamps', () => {
    expect(VIDEOS.every((video) => video.timestamps.length === 0)).toBe(true);
    expect(VIDEOS.every((video) => video.transcriptReviewed)).toBe(true);
  });

  it('passes automated validation for the integrated catalogue', () => {
    expect(validateVideos(VIDEOS, validLessonIds)).toEqual([]);
  });

  it('rejects invalid lesson references, duplicate IDs, and unverified timestamps', () => {
    const broken = structuredClone(VIDEOS[0]);
    broken.lessonIds = ['not-a-lesson'];
    broken.coverageByLesson = { 'not-a-lesson': 'Complete' };
    expect(validateVideo(broken, validLessonIds).length).toBeGreaterThan(0);

    const duplicate = structuredClone(VIDEOS[0]);
    duplicate.id = 'DUPLICATE';
    expect(validateVideos([VIDEOS[0], duplicate], validLessonIds).some((error) => error.includes('duplicate'))).toBe(true);

    const unverified = structuredClone(VIDEOS[0]);
    unverified.timestamps = [{ startSeconds: 0, label: 'sai', verified: false }];
    expect(validateVideo(unverified, validLessonIds).some((error) => error.includes('verified'))).toBe(true);
  });

  it('supports metadata-only and unavailable states without claiming playback', () => {
    const metadataOnly = structuredClone(VIDEOS[0]);
    metadataOnly.verificationStatus = 'metadata+chapters';
    metadataOnly.transcriptReviewed = false;
    expect(validateVideo(metadataOnly, validLessonIds)).toEqual([]);

    const unavailable = structuredClone(VIDEOS[0]);
    unavailable.availability = 'unavailable';
    expect(validateVideo(unavailable, validLessonIds)).toEqual([]);
  });

  it('returns an empty list for a lesson without selected videos', () => {
    expect(getVideosForLesson('lesson-khong-co-video')).toEqual([]);
  });
});