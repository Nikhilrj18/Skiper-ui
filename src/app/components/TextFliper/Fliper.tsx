import FlipLink from '@/components/ui/text-effect-flipper'
import React from 'react'
import { Badge } from '@/components/ui/badge'
import { SparklesIcon } from 'lucide-react'



const Fliper = () => {
  return (
    <div>
        <section className="h-4xl mx-auto my-12 w-full max-w-4xl rounded-[24px] border border-black/5 p-2 shadow-sm dark:border-white/5 md:rounded-t-[44px]">
      <div className="relative mx-auto  w-full    rounded-[24px] border border-black/5 bg-neutral-800/5 shadow-sm  dark:border-white/5  md:gap-8 md:rounded-b-[20px] md:rounded-t-[40px] ">
        <article className=" z-50   mt-20 flex flex-col items-center justify-center ">
          <Badge
            variant="outline"
            className="mb-3 rounded-[14px] border border-black/10 bg-white text-base dark:border-white/5 dark:bg-neutral-800/5 md:left-6"
          >
            <SparklesIcon className="  fill-[#EEBDE0] stroke-1 text-neutral-800" />{" "}
            Hover Over Links
          </Badge>
        </article>
        <section className="h-full  ">
          <section className="grid place-content-center gap-2 px-8 py-24 text-black">
            <div className="group flex items-center justify-center ">
              <FlipLink href="https://x.com/guri_who">Linkedin</FlipLink>
            </div>
            <div className="group flex items-center justify-center">
              <FlipLink href="https://x.com/guri_who">Instgram</FlipLink>
            </div>
            <div className="group flex items-center justify-center">
              <FlipLink href="https://x.com/guri_who">Github</FlipLink>
            </div>
            <div className="group flex items-center justify-center">
              <FlipLink href="https://x.com/guri_who">Nikhil</FlipLink>
            </div>
          </section>
        </section>
      </div>
    </section>
    </div>
  )
}

export default Fliper