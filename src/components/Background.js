import Image from "next/image";
import background1 from "../source/background1.svg";
import background2 from "../source/background2.svg";

/**
 * Background component that displays layered background images
 * with animation and visual effects
 */
const Background = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <Image
        src={background1}
        alt="Background 1"
        width={1600}
        height={800}
        className="absolute inset-0 ml-10 object-cover mix-blend-lighten"
        priority
      />
      <Image
        src={background2}
        alt="Background 2"
        width={1600}
        height={800}
        className="absolute inset-0 object-cover mix-blend-lighten"
      />
    </div>
  );
};

export default Background;


