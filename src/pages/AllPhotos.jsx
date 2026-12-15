import { Link } from "react-router-dom";
import img01 from "../assets/img01.jpeg";
import img02 from "../assets/img02.jpeg";
import img03 from "../assets/img03.jpeg";
import img04 from "../assets/img04.jpeg";
import img05 from "../assets/img05.jpeg";
import img06 from "../assets/img06.jpeg";
import img07 from "../assets/img007.jpeg";
import img08 from "../assets/img08.jpeg";
import img09 from "../assets/img09.jpeg";
import img10 from "../assets/img10.jpeg";
import img11 from "../assets/img11.jpeg";
import img12 from "../assets/img12.jpeg";
import img13 from "../assets/img13.jpeg";
import img14 from "../assets/img14.jpeg";
import img15 from "../assets/img15.jpeg";
import img16 from "../assets/img16.jpeg";
import img17 from "../assets/img17.jpeg";

const photos = [
  { src: img01, alt: "Photo 1" },
  { src: img02, alt: "Photo 2" },
  { src: img03, alt: "Photo 3" },
  { src: img04, alt: "Photo 4" },
  { src: img05, alt: "Photo 5" },
  { src: img06, alt: "Photo 6" },
  { src: img07, alt: "Photo 7" },
  { src: img08, alt: "Photo 8" },
  { src: img09, alt: "Photo 9" },
  { src: img10, alt: "Photo 10" },
  { src: img11, alt: "Photo 11" },
  { src: img12, alt: "Photo 12" },
  { src: img13, alt: "Photo 13" },
  { src: img14, alt: "Photo 14" },
  { src: img15, alt: "Photo 15" },
  { src: img16, alt: "Photo 16" },
  { src: img17, alt: "Photo 17" },
];

export default function AllPhotos() {
  return (
    <div className="min-h-screen flex flex-col bg-[#efe4d2]">
      <main className="flex-1 flex flex-col items-center py-20 px-6">
        <div className="text-center sm:mb-12 mb-8">
          <p className="font-body text-xs tracking-wideish uppercase text-[#7a8b64] font-medium mb-4 mt-3">
            ✦ Gallery ✦
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-[#4a3226]">
            Full Photo <span className="italic shimmer-text">Album</span>
          </h1>

          <div className="flex items-center justify-center gap-4 sm:mt-8 mt-4">
            <span className="w-14 h-px bg-[#7a8b64]" />
            <span
              className="w-3 h-3 bg-[#f2c9a9] rotate-45"
              style={{ animation: "spinSlow 8s linear infinite" }}
            />
            <span className="w-14 h-px bg-[#7a8b64]" />
          </div>
        </div>

        <div className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((p, i) => (
            <figure
              key={i}
              data-aos="fade-right"
              data-aos-duration="1600"
              data-aos-delay={(i % 3) * 200}
              className="rounded-lg overflow-hidden"
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-64 object-cover rounded-lg border border-[#f2c9a9]/60"
              />
            </figure>
          ))}
        </div>

        <div className="mt-12">
          <Link
            to="/photobook"
            className="px-6 py-3 font-body text-sm tracking-wideish uppercase border border-[#4a3226]/30 text-[#4a3226] hover:bg-[#f2c9a9]/40 hover:border-[#f2c9a9] transition-colors duration-200"
          >
            Back
          </Link>
        </div>
      </main>
    </div>
  );
}
