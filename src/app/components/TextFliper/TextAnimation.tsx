import { TextScroll } from '@/components/ui/text-scroll'
import React from 'react'

const TextAnimation = () => {
  return (
    <div style={{margin: '25px 0px'}}>
          <TextScroll
      className="font-display text-center text-4xl font-semibold tracking-tighter  text-black dark:text-white md:text-7xl md:leading-[5rem]"
      text="    🅾_nikhil_rj18
 "
      default_velocity={5}
    />
    </div>
  )
}

export default TextAnimation