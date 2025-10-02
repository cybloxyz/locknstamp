import "./bentobox.css";
import { motion, easeOut } from "framer-motion";

export default function Boxes() {
  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1 grid-cols-1 lg:gap-24 md:gap-16 sm:gap-8 gap-2 lg:p-4 md:p-4 sm:p-2 p-1 lg:mt-64 md:mt-56 sm:mt-48 mt-24 lg:mx-8 md:mx-8 sm:mx-4 mx-2">
        <motion.button
          className="border-0 outline-none focus:outline-none bg-transparent"
          initial={{x:-200, opacity:0}}
          animate={{x:0, opacity:1}}
          exit={{y:200, opacity:0}}
          transition={{duration: 0.6, ease: easeOut}}>
        <div className="color lg:h-[400px] lg:w-[450px] md:h-[300px] md:w-[350px] sm:h-[200px] sm:w-[250px] h-48 w-64 flex items-center justify-center rounded-3xl hoverr lg:text-4xl md:text-4xl sm:text-2xl text-2xl">Box 1</div>
        </motion.button>
        <motion.button 
          initial={{y:200, opacity:0}}
          animate={{y:0, opacity:2}}
          exit={{y:-200, opacity:0}}
          transition={{duration: 0.6, ease: easeOut}}
          className="border-0 outline-none focus:outline-none bg-transparent">
        <div className="color lg:h-[400px] lg:w-[450px] md:h-[300px] md:w-[350px] sm:h-[200px] sm:w-[250px] h-48 w-64 flex items-center justify-center rounded-3xl hoverr lg:text-4xl md:text-4xl sm:text-2xl text-2xl">Box 2</div>
        </motion.button>
        <motion.button
          initial={{x:200, opacity:0}}
          animate={{x:0, opacity:1}}
          exit={{x:-200, opacity:0}}
          transition={{duration: 0.6, ease: easeOut}}
          className="border-0 outline-none focus:outline-none bg-transparent">
        <div className="color lg:h-[400px] lg:w-[450px] md:h-[300px] md:w-[350px] sm:h-[200px] sm:w-[250px] h-48 w-64 flex items-center justify-center rounded-3xl hoverr lg:text-4xl md:text-4xl sm:text-2xl text-2xl">Box 3</div>
        </motion.button>
    </div>
  );
}
