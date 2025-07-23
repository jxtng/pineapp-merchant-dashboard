import { FC } from "react";
type SlideIndicatorProps = {
  currentSlide: number;
  totalSlides: number;
};
const SlideIndicator: FC<SlideIndicatorProps> = ({
  currentSlide,
  totalSlides,
}) => {
  return (
    <div className="flex justify-center mt-4">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <div
          key={index}
          className={`mx-1 h-3  ${
            currentSlide === index ? "w-6" : "w-3"
          } rounded-full ${index === currentSlide ? "bg-primary" : "bg-gray-400"}`}
        />
      ))}
    </div>
  );
};

export default SlideIndicator;
