export function HomePage({ setView }: { setView: (v: string) => void }) {
  return (
    <main className="max-w-7xl mx-auto flex-grow w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[663px] md:h-[751px] flex items-end justify-center pb-xl px-container-margin">
        <div className="absolute inset-0 w-full h-full">
          <img 
            alt="Aperitivo setting" 
            className="w-full h-full object-cover" 
            src="https://scontent-fco2-1.xx.fbcdn.net/v/t1.6435-9/44746032_1923801087734668_6023450083679272960_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f798df&_nc_ohc=k7fqfOv_JxUQ7kNvwHe-Arc&_nc_oc=AdrLwOV-vkQ4wTMEHSVRwPnvQX9gQ5GberH61-yNbZFWJc0GoeiYCIswnR32P2xpTrU&_nc_zt=23&_nc_ht=scontent-fco2-1.xx&_nc_gid=33BnsNBD81swu7YqF-V0Kw&_nc_ss=7b2a8&oh=00_Af7L6fsoAcMcQgQa1YMWuxzzKBD2KpMxkAbrooO-TVApXA&oe=6A1D72A7" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto flex flex-col items-center gap-lg">
          <h2 className="font-headline-xl text-headline-xl text-on-background"><br/></h2>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-xl px-container-margin grid grid-cols-1 md:grid-cols-2 gap-xl items-center mt-lg">
        <div className="flex flex-col gap-md">
          <h3 className="font-headline-lg text-headline-lg text-on-background" style={{ fontFamily: 'Courier New' }}>La Storia</h3>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed" style={{ fontFamily: 'Courier New' }}>
            Nel cuore della tradizione marchigiana, portiamo in tavola sapori autentici, ingredienti genuini e ricette tramandate nel tempo, per offrirti un’esperienza che va oltre il semplice mangiare: è un viaggio tra profumi, convivialità e cultura. Ogni dettaglio è pensato per farti sentire a casa, tra accoglienza sincera e passione per la buona cucina. Se cerchi un luogo dove rilassarti, gustare piatti tipici e vivere momenti speciali, passa a trovarci saremo felici d'accoglierti.<br/><br/>Un angolo di Marche dove il tempo rallenta e i sapori raccontano storie di tradizione, famiglia e territorio. Selezioniamo con cura materie prime locali e seguiamo ricette autentiche per offrirti piatti che parlano di semplicità e qualità, accompagnati da un’atmosfera calda e accogliente. Qui ogni visita è un momento da condividere, tra buon cibo, buon vino e sorrisi sinceri. Lasciati conquistare dai profumi della nostra cucina e dall’ospitalità di casa: vieni a trovarci, il tuo tavolo ti aspetta e farti scoprire il meglio delle Marche.
          </p>
          <div className="pt-sm">
            <button className="border border-outline text-on-background font-headline-md text-[18px] px-lg py-sm rounded-DEFAULT hover:bg-surface-container transition-colors" style={{ fontFamily: 'Courier New' }}>
                Read More
            </button>
          </div>
        </div>
        <div className="w-full aspect-[4/5] md:aspect-square bg-surface-container-high rounded-DEFAULT overflow-hidden">
          <img 
            alt="Bartender preparing a drink" 
            className="w-full h-full object-cover mix-blend-multiply opacity-90 grayscale" 
            src="https://scontent-fco2-1.xx.fbcdn.net/v/t1.6435-9/43645894_1923799444401499_8340806019017867264_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=f798df&_nc_ohc=cahfCjd-Y9wQ7kNvwHiOr9L&_nc_oc=AdrM1yS4ZKf2K00MAzE6s3TYCm1-xxQQaqu35auifsUhKALtrpKUu9GZ_16x0jYGy7A&_nc_zt=23&_nc_ht=scontent-fco2-1.xx&_nc_gid=fRLOF8fQoROHkSt9tLap1w&_nc_ss=7b2a8&oh=00_Af69EN-Ga-q5quxnZ0MTOziDayYnCrmYzHhtoSvv_ZPhIQ&oe=6A1D6437" 
          />
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-xl px-container-margin bg-surface-container-lowest mt-lg">
        <h3 className="font-headline-lg text-headline-lg text-on-background mb-xl text-center">Featured Aperitivi</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          
          <article className="bg-surface border-b border-outline-variant pb-md flex flex-col gap-sm">
            <div className="w-full aspect-[3/2] overflow-hidden rounded-DEFAULT mb-sm cursor-pointer" onClick={() => setView('menu')}>
              <img 
                alt="Prosciutto and melon" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYJ1uVfUejcYplM1G2h32XPOi5OU28P3pByoE7pCaBFKGosen5nHphLusyPG_HwLNz17cYXij2sU2NLoM2LZo8sTVQgYrw_ztEsmqMiMsQyEejgZwNauNVrMbIrhZRYeNDpcUpESeRQiZbF2IbaZcH576QtGVNlw0fElcXAhOWeJhYSTtsy4rhfcxs3K_9UsSgATyV7OEf4FyzeYK1Be7K7-3r9_YHGu3K73undF-E-ZWPsY2DQKObJ4wB_cVLkgMbwqrmZvNH96Q1" 
              />
            </div>
            <div className="flex justify-between items-start">
              <h4 className="font-headline-md text-[20px] text-on-background">Prosciutto & Melone</h4>
              <span className="font-price-display text-price-display text-primary">€14</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">San Daniele 24-month prosciutto, Tuscan cantaloupe, micro basil.</p>
          </article>

          <article className="bg-surface border-b border-outline-variant pb-md flex flex-col gap-sm">
            <div className="w-full aspect-[3/2] overflow-hidden rounded-DEFAULT mb-sm cursor-pointer" onClick={() => setView('menu')}>
              <img 
                alt="Arancini" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvAujNagNXfGlmpG0MLznFP4BVSYQdP8KLV83CS0Q8lJ2FWTPajCVoaUTnVkF2U7ukefUJ-HGEtG5Cd4aRlyCzD1lnPp0HUni-WCNGEzkmoNiTwifcZPnZnVx9d9at8ItrpZmt50b7Rk9FmqkTE0Tq0s3tCAoC2ulRdfnrZCdHOIBySfCRTLF4fzHKjcjRewxuUV7bbszlVNYx-ME4Lc2j3Y6At--aimuLAg2ibrMAwevpsuZjM5lq694Yrph5CXsZ7S38lkJLaUPz" 
              />
            </div>
            <div className="flex justify-between items-start">
              <h4 className="font-headline-md text-[20px] text-on-background">Arancini al Tartufo</h4>
              <span className="font-price-display text-price-display text-primary">€12</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Crispy carnaroli rice, black truffle, wild mushroom, smoked provolone.</p>
            <div className="mt-xs">
              <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT inline-block">V</span>
            </div>
          </article>

          <article className="bg-surface border-b border-outline-variant pb-md flex flex-col gap-sm">
            <div className="w-full aspect-[3/2] overflow-hidden rounded-DEFAULT mb-sm cursor-pointer" onClick={() => setView('menu')}>
              <img 
                alt="Negroni Cocktail" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBlLJufQCtxIiw6kqMXw7maHc9bfR6UxjXfKcwzj7Vtj7fXAMxzA4-x9BhaVcVJL4RwzzH_erBHfTWHwuXn9hEosYs1lWunG-h0ynyn8dKyuAOy-d5-lcJHpOsmPQVMm23M4c4U5ZzOX3FVaC21RkPlptZqPE4eR-G6sCYcKdj9t2vAu81WMbK_wPggfCsISMTzMZWo_orSNRl8vZ52B3UO03E6qVWKNDHYNwn9YjlQY_Tz3Ys892m9TPpa0okU34QXNB85KmwrZpB" 
              />
            </div>
            <div className="flex justify-between items-start">
              <h4 className="font-headline-md text-[20px] text-on-background">Il Negroni Classico</h4>
              <span className="font-price-display text-price-display text-primary">€16</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">London dry gin, house-blended sweet vermouth, Campari, orange essence.</p>
          </article>

        </div>
      </section>
    </main>
  );
}
