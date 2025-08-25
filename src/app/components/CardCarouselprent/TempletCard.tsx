
import MinimalCard, { MinimalCardDescription, MinimalCardImage, MinimalCardTitle } from '@/components/ui/minimal-card'
import { MailMinus } from 'lucide-react'
import React from 'react'

const cards = [
  {
    title: "Sick title",
    description:
      "How to design with gestures and motion that feel intuitive and natural.",
  },
  {
    title: "Sick title",
    description:
      "How to design with gestures and motion that feel intuitive and natural.",
  },
  {
    title: "Sick title",
    description:
      "How to design with gestures and motion that feel intuitive and natural.",
  },

]


const templetcard = () => {
  return (
 <div className="w-full max-w-4xl justify-self-center">
      <div className="p-2">
        <h3 className="text-xl font-semibold">MinimalCard</h3>
      </div>
      <div className="min-h-[500px] p-4  flex flex-col justify-center border border-dashed rounded-lg space-y-4">
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card,key) => (
            <MinimalCard key={key}>
              <MinimalCardImage src="/gif/gif2.gif" alt='image'/>
              
              <MinimalCardTitle>{card.title}</MinimalCardTitle>
              <MinimalCardDescription>
                {card.description}
              </MinimalCardDescription>
            </MinimalCard>
          ))}
        </div>
      </div>
    </div>
  )
}

export default templetcard