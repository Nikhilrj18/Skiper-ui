import { CardCarousel } from "@/components/ui/card-carousel";
import React from "react";

const Card = () => {
  const images = [
    { src: "/images/card1.webp", alt: "image1" },
    { src: "/images/card2.webp", alt: "image2" },
    { src: "/images/card3.webp", alt: "image3" },
  ];

  return (
    <div className="mt-15">      
          <CardCarousel images={images} />
    </div>
  );
};

export default Card;
