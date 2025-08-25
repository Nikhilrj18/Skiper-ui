import AnimatedNumberRandom from '@/components/ui/animated-number-random'
import { RefreshCcw } from 'lucide-react'
import React, { useState } from 'react'

const Number = () => {



  const numbers = [124.23, 41.75, 2125.95]
  const diffs = [0.0564, -0.114, 0.0029]
 
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <div>
 <AnimatedNumberRandom value={numbers[currentIndex]} diff={diffs[currentIndex]} />
       <button
        onClick={() =>
          setCurrentIndex((currentIndex + 1) % numbers.length)
        }
        className="duration-[.16s] ease-[cubic-bezier(.4,0,.2,1)] active:duration-[25ms] mx-auto mt-4 flex h-11 w-fit items-center gap-2 rounded-full bg-zinc-900 px-5 text-sm font-medium text-zinc-50 transition hover:brightness-125 active:scale-[98%] active:brightness-[98%]"
      >
        <RefreshCcw className="size-5" />
        Shuffle
      </button>
    </div>
  )
}

export default Number