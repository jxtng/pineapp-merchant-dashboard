import { useEffect } from "react";

type SlideShowProps = {
  slides: any[];
  currentSlide: number;
  setCurrentSlide: React.Dispatch<React.SetStateAction<number>>;
};

const SlideShow = ({
  slides,
  currentSlide,
  setCurrentSlide,
}: SlideShowProps) => {
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length, setCurrentSlide]);

  return (
    <div className="relative w-full flex flex-col items-center">
      <div className="w-[60%] my-5 overflow-hidden text-center">
        <div
          className="flex transition-transform duration-1000 "
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="w-full flex-shrink-0 inline-block"
              style={{ minWidth: "100%" }}
            >
              <p className="text-[32px] leading-[48px] break-words font-[400] text-text-black">
                {slide}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SlideShow;
