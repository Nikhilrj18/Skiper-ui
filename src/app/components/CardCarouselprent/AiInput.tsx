import React from "react";

const AiInput = () => {
  return (
    <div className="my-20 ">
      <div className="w-[61.5%] mx-auto mt-20 ">
        <div className="relative mx-auto flex w-full flex-col rounded-[24px] border border-black/5 dark:border-white/20 bg-neutral-800/5 dark:bg-white/10 p-2 shadow-sm md:items-start md:gap-8 md:rounded-b-[20px] md:rounded-t-[40px] md:p-2">
          <div className="inline-flex items-center px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground absolute left-4 top-6 rounded-[14px] border border-black/10 dark:border-white/20 dark:bg-white/20 text-base md:left-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles fill-[#EEBDE0] stroke-1 text-neutral-800">
              <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
              <path d="M5 3v4"></path>
              <path d="M19 17v4"></path>
              <path d="M3 5h4"></path>
              <path d="M17 19h4"></path>
            </svg>
            {/* Latest component */}
            Latest component
          </div>
          <div className="flex flex-col justify-center pb-2 pl-4 pt-14 md:items-center">
            <div className="flex gap-2">
              <div>
                <h4 className="text-4xl font-bold">AI Input </h4>
                <a className="flex items-center gap-1" href="/docs/components/popover-form">Seamless AI Chat Input box</a>
              </div>
            </div>
          </div>
          <div className="flex w-full items-center justify-center gap-4">
            <div className="w-full">
              <div className="w-full py-4">
                <div className="relative max-w-xl border rounded-[22px] border-black/5 p-1 w-full mx-auto">
                  <div className="relative rounded-2xl border border-black/5 bg-neutral-800/5 flex flex-col">
                    <div className="overflow-y-auto" style={{ maxHeight: "164px" }}>
                      <div className="relative">
                        <textarea className="flex min-h-[80px] border border-input text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 w-full rounded-2xl rounded-b-none px-4 py-3 bg-black/5 dark:bg-white/5 border-none dark:text-white resize-none focus-visible:ring-0 leading-[1.2]" id="ai-input-04" placeholder="" style={{ height: "80px" }}></textarea>
                        <div className="absolute left-4 top-3">
                          <p className="pointer-events-none w-[150px] text-sm absolute text-black/70 dark:text-white/70" style={{ opacity: 1, transform: "none" }}>Search the web...</p>
                        </div>
                      </div>
                    </div>
                    <div className="h-12 bg-black/5 dark:bg-white/5 rounded-b-xl">
                      <div className="absolute left-3 bottom-3 flex items-center gap-2">
                        <label className="cursor-pointer relative rounded-full p-2 bg-black/5 dark:bg-white/5 text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white">
                          <input type="file" className="hidden" />
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-paperclip w-4 h-4 text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white transition-colors">
                            <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                          </svg>
                        </label>
                        <button type="button" className="rounded-full transition-all flex items-center gap-2 px-1.5 py-1 border h-8 bg-[#ff3f17]/15 border-[#ff3f17] text-[#ff3f17]">
                          <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                            <div style={{ transform: "scale(1.1) rotate(180deg)" }}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe w-4 h-4 text-[#ff3f17]">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                                <path d="M2 12h20"></path>
                              </svg>
                            </div>
                          </div>
                          <span className="text-sm overflow-hidden whitespace-nowrap text-[#ff3f17] flex-shrink-0" style={{ width: "auto", opacity: 1 }}>Search</span>
                        </button>
                      </div>
                      <div className="absolute right-3 bottom-3">
                        <button type="button" className="rounded-full p-2 transition-colors bg-black/5 dark:bg-white/5 text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send w-4 h-4">
                            <path d="m22 2-7 20-4-9-9-4Z"></path>
                            <path d="M22 2 11 13"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiInput;
