import { getReels } from "@/lib/data";
import { ReelCard } from "@/components/reel-card";

export default function ReelsPage() {
  const reels = getReels();

  return (
    <div className="w-full max-w-md mx-auto h-[calc(100vh-10rem)] md:h-[calc(100vh-4rem)] rounded-lg overflow-hidden bg-black">
      <div className="h-full snap-y snap-mandatory overflow-y-auto overflow-x-hidden relative">
        {reels.map((reel) => (
          <div key={reel.id} className="w-full h-full snap-start flex-shrink-0 relative">
            <ReelCard reel={reel} />
          </div>
        ))}
      </div>
    </div>
  );
}
