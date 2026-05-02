import { useState } from 'react';

export function MenuPage({ setView }: { setView: (v: string) => void }) {
  return (
    <main className="max-w-6xl mx-auto px-container-margin md:px-xl py-lg md:py-xl flex flex-col gap-xl md:gap-24 flex-grow w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[353px] md:h-[530px] rounded-xl overflow-hidden group">
        <img 
          alt="Aperitivo spread" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSBIHgoeU5Q7sI5tm9Rnpgp-lgEXYvAHBsJnYaWb3jIGwMFVdL7mBW5ALkFAK6veDMtGwQRQmWb-wHeTqV3MP9fbPhrVwVWEG4rIzO_Rl9m4p7O9rrrhBpAg4bTJQSxZAjoR3kE2p2zjdXk5is8kUvthm-XQWkFVAk1aaKnXWdKHV-HbTQ-f9cFd_7834AqCPPiiXU4claR-Qr2htjN9RAOeTOMWK903mAwfIHsj3vX51KS8knGnkWFKbQtXJvfFFvmslPyDSFDvRg" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-end justify-center pb-xl">
          <h2 className="font-headline-xl text-headline-xl text-surface-container-lowest text-center drop-shadow-md">La Carta</h2>
        </div>
      </section>

      {/* Antipasti */}
      <section className="flex flex-col gap-lg">
        <header className="flex items-end justify-between border-b border-surface-dim pb-sm mb-md">
          <h2 className="font-headline-lg text-headline-lg text-primary">Antipasti</h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-xl gap-y-lg">
          <div className="flex flex-col gap-sm pb-md border-b border-surface-container md:border-none">
            <div className="flex justify-between items-baseline gap-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Burrata con Fichi</h3>
              <span className="font-price-display text-price-display text-primary italic">24</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">Fresh Apulian burrata, black mission figs, aged balsamic, micro basil, toasted house focaccia.</p>
            <div>
              <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT">V</span> 
              <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT ml-1">GF OPTION</span>
            </div>
          </div>

          <div className="flex flex-col gap-sm pb-md border-b border-surface-container md:border-none">
            <div className="flex justify-between items-baseline gap-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Crudo di Branzino</h3>
              <span className="font-price-display text-price-display text-primary italic">28</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">Thinly sliced Mediterranean sea bass, cold-pressed olive oil, Meyer lemon, capers, sea salt.</p>
            <div>
              <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT">GF</span>
            </div>
          </div>

          <div className="flex flex-col gap-sm pb-md border-b border-surface-container md:border-none">
            <div className="flex justify-between items-baseline gap-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Carciofi Fritti</h3>
              <span className="font-price-display text-price-display text-primary italic">19</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">Crispy Roman-style baby artichokes, preserved lemon aioli, shaved pecorino romano.</p>
            <div>
              <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT">V</span>
            </div>
          </div>

          <div className="flex flex-col gap-sm pb-md border-b border-surface-container md:border-none">
            <div className="flex justify-between items-baseline gap-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Salumi Misti</h3>
              <span className="font-price-display text-price-display text-primary italic">32</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">Chef's selection of artisanal cured meats, marinated olives, giardiniera, gnocco fritto.</p>
          </div>
        </div>
      </section>

      {/* Pasta & Primi */}
      <section className="flex flex-col gap-lg">
        <header className="flex items-end justify-between border-b border-surface-dim pb-sm mb-md">
          <h2 className="font-headline-lg text-headline-lg text-primary">Pasta & Primi</h2>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-5 h-[300px] lg:h-full min-h-[400px] rounded-xl overflow-hidden order-2 lg:order-1 cursor-pointer" onClick={() => setView('gallery')}>
            <img 
              alt="Plated Pasta" 
              className="w-full h-full object-cover hover:scale-105 transition-transform" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfyS6bDx5jan5lrkjfiqPQbHMmA54g-dF2BxTc6URCsb7xLiLWVK6A-jzZsrSNmQLnEiLMCDEvdoKr8yPITVVK_qhHyGrhz84V1wvdXkD1cyQsgOZkDxgnQKixGKQsplrrTpbRnHt7saXvr-Vht8416t8zCQ3cdRe7wi4gkQkoA9SYOHVbg9X0pwDqfiS7d_-xBxuAYwY7Xt-HaLUD2jtJ5_Of3POXjYiILwBiAPT_4mAmSDh7JastQ79pvQupGvW5w-j_rpF9qdRV" 
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-y-lg order-1 lg:order-2">
            <div className="flex flex-col gap-sm pb-md border-b border-surface-container">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">Agnolotti del Plin</h3>
                <span className="font-price-display text-price-display text-primary italic">34</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">Piedmontese pinched ravioli filled with slow-roasted veal and pork, sage brown butter sauce, Parmigiano-Reggiano.</p>
            </div>

            <div className="flex flex-col gap-sm pb-md border-b border-surface-container">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">Spaghetti alle Vongole</h3>
                <span className="font-price-display text-price-display text-primary italic">36</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">Artisanal bronze-die spaghetti, Manila clams, white wine, garlic, peperoncino, parsley.</p>
            </div>

            <div className="flex flex-col gap-sm pb-md border-b border-surface-container">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface">Risotto al Tartufo</h3>
                <span className="font-price-display text-price-display text-primary italic">42</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">Acquerello carnaroli rice, wild mushrooms, mascarpone, shaved black summer truffle.</p>
              <div>
                <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT">V</span> 
                <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT ml-1">GF</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondi */}
      <section className="flex flex-col gap-lg">
        <header className="flex items-end justify-between border-b border-surface-dim pb-sm mb-md">
          <h2 className="font-headline-lg text-headline-lg text-primary">Secondi</h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-xl gap-y-lg">
          <div className="flex flex-col gap-sm pb-md border-b border-surface-container md:border-none">
            <div className="flex justify-between items-baseline gap-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Bistecca alla Fiorentina</h3>
              <span className="font-price-display text-price-display text-primary italic">120</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">32oz Dry-aged Prime Porterhouse, rosemary roasted fingerling potatoes, blistered vine tomatoes. (Serves two)</p>
            <div>
              <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT">GF</span>
            </div>
          </div>

          <div className="flex flex-col gap-sm pb-md border-b border-surface-container md:border-none">
            <div className="flex justify-between items-baseline gap-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Orata al Forno</h3>
              <span className="font-price-display text-price-display text-primary italic">48</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">Whole Mediterranean sea bream roasted in parchment, fennel, Taggiasca olives, white wine, citrus.</p>
            <div>
              <span className="bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2 py-1 rounded-DEFAULT">GF</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cocktails & Wine Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
        {/* Cocktails */}
        <section className="flex flex-col gap-lg bg-surface-container-low p-md md:p-lg rounded-xl border border-surface-dim">
          <header className="flex items-end justify-between border-b border-surface-dim pb-sm mb-sm">
            <h2 className="font-headline-lg text-headline-lg text-secondary">Cocktails</h2>
          </header>
          <div className="flex flex-col gap-y-md">
            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface text-lg">Negroni Classico</h3>
                <span className="font-price-display text-price-display text-primary italic text-base">18</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">London Dry Gin, Campari, Antica Formula Vermouth, orange peel.</p>
            </div>

            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface text-lg">Aperol Spritz</h3>
                <span className="font-price-display text-price-display text-primary italic text-base">16</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Aperol, Prosecco Superiore, soda water, olive.</p>
            </div>

            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface text-lg">Amalfi Sour</h3>
                <span className="font-price-display text-price-display text-primary italic text-base">20</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Malfy Lemon Gin, fresh lemon juice, simple syrup, egg white, limoncello float.</p>
            </div>
          </div>
        </section>

        {/* Wine List Highlights */}
        <section className="flex flex-col gap-lg bg-surface-container-low p-md md:p-lg rounded-xl border border-surface-dim">
          <header className="flex items-end justify-between border-b border-surface-dim pb-sm mb-sm">
            <h2 className="font-headline-lg text-headline-lg text-secondary">
              Wine List <span className="text-sm font-normal text-on-surface-variant italic ml-2">Al Calice</span>
            </h2>
          </header>
          <div className="flex flex-col gap-y-md">
            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface text-lg">Franciacorta Brut</h3>
                <span className="font-price-display text-price-display text-primary italic text-base">22</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Ca' del Bosco 'Cuvée Prestige', Lombardy, IT</p>
            </div>

            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface text-lg">Vermentino</h3>
                <span className="font-price-display text-price-display text-primary italic text-base">18</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Punta Crena, Liguria, IT 2022</p>
            </div>

            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline-md text-headline-md text-on-surface text-lg">Barbaresco</h3>
                <span className="font-price-display text-price-display text-primary italic text-base">28</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Produttori del Barbaresco, Piedmont, IT 2019</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
