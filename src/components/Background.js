import Image from 'next/image';
import background1 from '../source/background1.svg';
import background2 from '../source/background2.svg';
import echoVid from '../source/examples/echovid.mp4';

const Background = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full blur-md opacity-50">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={echoVid} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Fade out overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      </div>


    </div>
  );
};

export default Background;


