// scripts/test.mjs
// End-to-end test for VideoService and CommentService
// Run with: node --env-file=.env scripts/test.mjs
import { CommentService } from '../dist/services/comments.js';
import { VideoService } from '../dist/services/video.js';

const TEST_VIDEO_ID = 'dQw4w9WgXcQ'; // Rick Astley – known public video

async function run() {
  console.log('--- Testing VideoService.getVideo ---');
  const videoService = new VideoService();
  const video = await videoService.getVideo({ videoId: TEST_VIDEO_ID });
  console.log('Title:', video?.snippet?.title);
  console.log('URL:', video?.url);

  console.log('\n--- Testing CommentService.getVideoComments ---');
  const commentService = new CommentService();
  const result = await commentService.getVideoComments({ videoId: TEST_VIDEO_ID, maxResults: 3 });
  if (result.error) {
    console.error('Error:', result.error);
    process.exit(1);
  }
  const comments = result.items || [];
  console.log(`Fetched ${comments.length} comment(s):`);
  for (const item of comments) {
    const text = item.snippet?.topLevelComment?.snippet?.textDisplay;
    console.log(' -', text?.slice(0, 80));
  }
  console.log('\nAll tests passed.');
}

run().catch(err => { console.error(err); process.exit(1); });
