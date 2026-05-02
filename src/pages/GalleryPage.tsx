export function GalleryPage() {
  return (
    <main className="flex-grow w-full max-w-[1200px] mx-auto px-container-margin md:px-lg py-lg md:py-xl">
      {/* Gallery Header */}
      <div className="mb-lg md:mb-xl text-center md:text-left">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-sm">A Glimpse</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Step into the world of L'Aperitivo. Where Tuscan warmth meets modern editorial elegance.
        </p>
      </div>

      {/* Bento Grid Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-gutter auto-rows-[250px] md:auto-rows-[300px]">
        {/* Large Hero Item */}
        <div className="md:col-span-8 row-span-2 relative overflow-hidden group">
          <img 
            alt="Restaurant Interior" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0Zs5aO0nYX_JogWpKKBBl1iNhiBWlRJ6ScXVOQzIW5E3eWjwnZTEm6eIjbNj_IFXI-tABP7Ly-VI8r5oiQWVkFRabb2wpCtRyj32Gh8BBHxLUWT93ud6bJhL92nV_9AJvLpXtgN_41p0-9L5GVjodBgSrAKowfcQvx_eCDvRfUr7WMHpqQrOgBwSL73pxiv-DtVxpiuStSfFPYMuc2Uxse2-y5aKjG-qx_VyyVc4aWUX-4QNJ3h3b3Q8QoGKEn0S-1Z4t2M5c770k" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Tall Portrait Item */}
        <div className="md:col-span-4 row-span-2 relative overflow-hidden group">
          <img 
            alt="Cocktail Close-up" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuANcGwevvuZmWtZyqDBFKAEEl5a3VxpUdg_at3o4_DOd6pqUszJXFShLmUWJWHxlIooJSEc3kslecUpp-Bx0H1P_HL2TnculUu6RW2KLW_03stnZ2bijPknDHHC0bw6AQIdfLx7hSSDbPiExI3Xcsg-B54DkhuFKJByUzAR0g7vjNUkTSUK4c6yLFaZPoP9zpX3uju3UF7TzAefzR4tBVasSOnDXj2m8qyfqXYt3PPMHUnMhQmkIw4aXtWBQLa-44CHQEsO8YB1WVO3" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Square Item 1 */}
        <div className="md:col-span-4 row-span-1 relative overflow-hidden group">
          <img 
            alt="Dish Close-up" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNszMb2CG6Zv4KAzdDfhevItuCCRZEd353FNfiauQhmX1gD4aDThrxEWJQXpuOTiB4h94Dw8_wpPNYbKFgBU4HZz5TX4kjXtqeEMjD73R8MEWGWpE43sExIxpMc4WpLFny5PWl3oJ7QNMuUcCgnSBLnGqZ1ArVz434XRlGujves-2WjHN9ArlgK92WsLPPR0QWOM2Dq9pTsILc3A3Jsop1B97xrJiL-F67iluNd-ZAZTEO01akvxjnxc8fqD9N60GuivUsFwryu9cD" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Square Item 2 */}
        <div className="md:col-span-4 row-span-1 relative overflow-hidden group">
          <img 
            alt="Wine Pouring" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBclV3uRNa2d3bGLWpor2SLgvRNLxx0YkT7C2_sHeRH058tgam_wGwo228tXZlckpycbIAOaItfuze1aI0VBjhP17adb6NKSvGAZfqTGGH_TcNuXFOXG2X-6x1ZVwMLtwelbKc3MjnAQ3c1WruE_ZFe2JZainEn0azZJXqLs7jm-nSvzhbYlcxvKrQFo3CXBF0YqnNFsma-4K5Uv-Qw3FQHvft1sbvWaALB2u23CDbyl1S6IghK7FK3WrmOGntF6hHUif5veJRGM9-7" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Square Item 3 */}
        <div className="md:col-span-4 row-span-1 relative overflow-hidden group">
          <img 
            alt="Restaurant Details" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFSL5Pvl6hWMRIAQb6Sjz0v8sZPkU3RFaSr8qjrAlmWNiuFqi-03qT1Wd2g2zKWSuRyV3XSJyTrRqEr1tBimEfwVgIqUMYjnf0JQvjnWIh73NVp2xf13Wk9r73sP6DoUbXcbwEXWwpvWToQzzOwX5_josqBhhE2BqdRppIw8ETDREYcShHRxL1p1Y1VqvsHulaqHRmG8Xdea332eyYbTo21cq2gw-oJXW0QJDvooQflp-ZRu8a3csf7SIvQILpE3L674PNKAE9tEWz" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>
    </main>
  );
}
