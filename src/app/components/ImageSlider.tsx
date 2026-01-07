"use client";

import Image from "next/image";
import { useState } from "react";

export default function ImageSlider({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);

  return (
    <div>
      <Image src={images[index]} alt="" width={500} height={400} />
      <div className="flex gap-2 mt-3">
        {images.map((img, i) => (
          <button key={i} onClick={() => setIndex(i)}>
            <Image src={img} alt="" width={80} height={60} />
          </button>
        ))}
      </div>
    </div>
  );
}
