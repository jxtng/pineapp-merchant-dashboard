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
      <div className="lg:max-w-3xl w-full my-2 lg:my-5 overflow-hidden text-center">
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
              <p className="lg:text-[24px] text-[20px] leading-[24px] lg:leading-[48px] break-words font-[400] text-text-neutral-800">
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
