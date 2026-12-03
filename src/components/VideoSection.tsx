import { welcomeVideoUrl } from "@/lib/video-offer";

const VideoSection = () => (
  <div className="mx-auto mt-8 max-w-[860px]">
    <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-muted shadow-elevated">
      <iframe src={welcomeVideoUrl} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen title="CustomVideos.AI Welcome Video" />
    </div>
  </div>
);
export default VideoSection;
