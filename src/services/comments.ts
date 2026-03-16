import { google, youtube_v3 } from 'googleapis';
import type { VideoCommentsParams } from '../types.js';

/**
 * Service for retrieving YouTube video comments
 */
export class CommentService {
  private youtube: youtube_v3.Youtube | null = null;
  private initialized = false;

  private initialize(): void {
    if (this.initialized) return;
    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey) throw new Error('YOUTUBE_API_KEY environment variable is not set.');
    this.youtube = google.youtube({ version: 'v3', auth: apiKey });
    this.initialized = true;
  }

  async getVideoComments({ videoId, maxResults = 20, order = 'relevance', pageToken }: VideoCommentsParams): Promise<unknown> {
    try {
      this.initialize();
      const params: youtube_v3.Params$Resource$Commentthreads$List = {
        part: ['snippet'],
        videoId,
        maxResults,
        order,
      };
      if (pageToken) params.pageToken = pageToken;
      const response = await this.youtube!.commentThreads.list(params);
      return response.data;
    } catch (error) {
      return { error: `Failed to get comments: ${error instanceof Error ? error.message : String(error)}` };
    }
  }
}
