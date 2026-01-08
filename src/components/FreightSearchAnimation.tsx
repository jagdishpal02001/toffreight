import { motion } from "framer-motion"
import Image from "next/image"

const FreightSearchAnimation = () => {
  return (
    <div className="relative h-64 w-full bg-gradient-to-b from-sky-200 to-blue-400 rounded-lg overflow-hidden">
      {/* Ocean */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-blue-500"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

     {/* Cargo Ship */}
<motion.div
  className="absolute bottom-1/4 mt-4"
  animate={{
    x: ["-20%", "1800%"], // Moves from left to right
    y: ["-20%", "-10%"], // Moves from left to right
  }}
  transition={{
    x: { duration:15, repeat: Infinity, repeatType: "restart", ease: "linear" },
    y: { duration:7, repeat: Infinity, repeatType: "restart", ease: "linear" },
  }}
>
  <Image
    src="https://cdn-icons-png.flaticon.com/128/870/870107.png"
    alt="Cargo Ship"
    width={64}
    height={64}
  />
</motion.div>


      {/* Airplane */}
      <motion.div
        className="absolute top-1/4"
        animate={{
          x: ["-20%", "1800%"],
          y: [0, 30, 0],
        }}
        transition={{
          x: { duration: 15, repeat: Number.POSITIVE_INFINITY, repeatType: "loop" },
          y: { duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" },
        }}
      >
        <Image src="https://cdn-icons-png.flaticon.com/512/3125/3125713.png" alt="Airplane" width={48} height={48} />
      </motion.div>

     

      {/* Progress Line */}
      <motion.div
        className="absolute bottom-4 left-4 right-4 h-2 bg-blue-200 rounded-full overflow-hidden"
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      >
        <motion.div
          className="h-full bg-blue-600"
          animate={{
            x: ["-100%", "0%"],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </motion.div>

      {/* Search Text */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 text-center text-xl font-bold text-white"
        animate={{
          opacity: [1, 0.7, 1],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        Finding the best freight options...
      </motion.div>
    </div>
  )
}

export default FreightSearchAnimation

