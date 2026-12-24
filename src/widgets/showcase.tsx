import { MediaGallery } from "@/components/media-gallery";
import { makes } from "@/content/site";

export function Showcase() {
  return (
    <section id="make" className="section overflow-x-clip">
      <div className="wrap">
        <MediaGallery><h2 className="heading">What could you make this week?</h2></MediaGallery>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {makes.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold">{group.title}</h3>
              <p className="mt-2 text-muted">{group.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
