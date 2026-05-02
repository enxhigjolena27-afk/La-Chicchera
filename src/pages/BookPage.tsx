import { ChevronDown } from 'lucide-react';

export function BookPage() {
  return (
    <main className="flex-grow flex flex-col px-container-margin md:px-xl py-lg max-w-4xl mx-auto w-full">
      <div className="mb-lg text-center">
        <h1 className="font-headline-xl text-headline-xl text-primary mb-xs">Reserve a Table</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Join us for an evening of sophisticated Italian dining.</p>
      </div>

      <div className="bg-surface-container-lowest rounded-DEFAULT border border-surface-container-highest p-lg shadow-sm">
        <form className="flex flex-col gap-lg">
          {/* Party Size */}
          <div className="flex flex-col gap-sm">
            <label className="font-label-caps text-label-caps text-outline uppercase tracking-widest">Party Size</label>
            <div className="relative">
              <select className="w-full bg-transparent border-0 border-b border-outline-variant py-2 pl-0 pr-8 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary appearance-none cursor-pointer">
                <option>1 Guest</option>
                <option defaultValue="2 Guests">2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5 Guests</option>
                <option>6+ Guests</option>
              </select>
              <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-outline pointer-events-none w-5 h-5" />
            </div>
          </div>

          {/* Date */}
          <div className="flex flex-col gap-sm">
            <label className="font-label-caps text-label-caps text-outline uppercase tracking-widest">Date</label>
            <div className="relative">
              <input 
                className="w-full bg-transparent border-0 border-b border-outline-variant py-2 pl-0 pr-8 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary appearance-none cursor-pointer" 
                type="date"
              />
            </div>
          </div>

          {/* Time */}
          <div className="flex flex-col gap-sm">
            <label className="font-label-caps text-label-caps text-outline uppercase tracking-widest">Time</label>
            <div className="relative">
              <select className="w-full bg-transparent border-0 border-b border-outline-variant py-2 pl-0 pr-8 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary appearance-none cursor-pointer">
                <option>18:00</option>
                <option>18:30</option>
                <option defaultValue="19:00">19:00</option>
                <option>19:30</option>
                <option>20:00</option>
                <option>20:30</option>
                <option>21:00</option>
              </select>
              <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-outline pointer-events-none w-5 h-5" />
            </div>
          </div>

          {/* Special Requests */}
          <div className="flex flex-col gap-sm">
            <label className="font-label-caps text-label-caps text-outline uppercase tracking-widest">Special Requests (Optional)</label>
            <input 
              className="w-full bg-transparent border-0 border-b border-outline-variant py-2 pl-0 font-body-md text-body-md text-on-surface focus:ring-0 focus:border-primary placeholder:text-surface-dim" 
              placeholder="Allergies, celebrations, etc." 
              type="text" 
            />
          </div>

          {/* Submit Button */}
          <button 
            className="mt-md bg-primary-container text-on-primary font-body-md text-body-md py-4 px-6 rounded-DEFAULT hover:opacity-90 transition-opacity w-full text-center" 
            type="button"
          >
            Confirm Reservation
          </button>
        </form>
      </div>

      {/* Atmospheric Image */}
      <div className="mt-xl h-48 w-full bg-surface-container rounded-DEFAULT overflow-hidden relative">
        <img 
          alt="Restaurant interior" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY4s6zbSpEAh8bjAZP38Q9NwwjqspQRsLU21z8hq5Vk8jjOL8rJVJHg9rTR59boJhJjRLRai6Y6_nxqFfr4hi0zvLTYHr_l7lUl5R8WYvkkrYBpB2fqL5JCeo7igx8OuWQBSlBxFMUiJ4SVvUHmpjgofF7DC-vvCNQ1bmgmZY94mF4gIEVO_yiN97VZoPCZfO-hXDEyPaLMIa6I_vCGr-JiWiSRERafyXC-mzDEdxypq7f0w6gEComdw7_uKecAb_bdrnlhiVdXnDd" 
        />
      </div>
    </main>
  );
}
