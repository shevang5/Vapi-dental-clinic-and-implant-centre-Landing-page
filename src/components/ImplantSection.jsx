import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ImplantSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the cards upwards and fade in
      gsap.from(".bento-card", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-10 px-4 md:px-10 lg:px-60 w-full mx-auto font-sans">
      <div className="grid grid-cols-12 gap-4">
        
        {/* Left Column: Info & Small Images */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
          
          {/* Main Title Card */}
          <div className="bento-card bg-[#b9bbbd] rounded-[32px] p-10  flex flex-col justify-between">
            <div>
              <h2 className="text-3xl md:text-5xl lg:text-7xl uppercase font-bold tracking-tighter leading-[0.9]">Implant<br className="hidden lg:block" />Dentistry</h2>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gray-500">Restore Missing Teeth</p>
            </div>
          </div>

          {/* Two Small Image Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bento-card rounded-[32px] overflow-hidden h-64">
              <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBw8QEA8QEA8VDxAQDw0QDw0PEA8PDxUOFRUWFxcVFRUYHSggGBolGxUVITEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0OGhAQGC0dHR0tLS0rLS0rLS0tLSstLS0tLS0tLSsvLS0tLS0tLy0tKy0tLS0rLS0tLS0uLS0tLy0tLf/AABEIAKgBLAMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAACAwEEBQAGB//EADwQAAIBAgMFBQYFAgUFAAAAAAECAAMRBCExBRJBUXEGE2GBoSIyQpGxwSNictHwFFIVFjOS8QckNILh/8QAGAEBAQEBAQAAAAAAAAAAAAAAAAECAwT/xAAgEQEBAAIDAQACAwAAAAAAAAAAAQIRAxIhMRNBMlFS/9oADAMBAAIRAxEAPwDw6iOURaiOUQDURiiCojFEAlEYogqIxRAICGBIAhgQJAhgSAIYECQIQE4CEBA4CEBOAhgQIAkgSQIQECLTrQgJzQBnSLyRA60i0KcYAWkEQhOMALQSIy0EiAsiARGkQCICyIBEaRAIgKIgERpEAiAlhFsI5hFsICWEWwjmEWwgIYRZEcwiyIEKI1RAWNWAaiNWAsYsA1EYsBYwQCAjAIIhiAQEMCej2f2fpBVauWLMA3dIQoAPAnUmW8d2bpsu9RBptwViWVut9JNr1ryYEMT1HZ3YCEGpiFzDFUpMbLlqzc89BNjG08Lu7pVLaFVVTbzGhjazF4ECGBNynsAVWbuao3RnZw28BLCdmkvY4kb3BVUfvG4nWvOgSQJq4/YVWkL3Dr4ZN/tj9l7DFSn3lRyoOSKoBY+JvwjZqsUCLbMz11Ps/QAsd9yfzAfQStV2AlNwS34YuWB96w4XEbXrXnsPg6lU2poW6afOXauw6yi5KXt7oa5/aehwmY/DsFGgFgAJI7u5HeL4+0JNr1eOqIVNiLHlFuZf7SYikairTN7Kd5hxMyqLZxtLFi0BtQITNAoC5J8hNMjIgkRhEEiAsiARGkQCICyIBEYRAMBREAxpizAWRFtGtFtAU0WwjWi2gJYRZEcwijAhY1YtY1YDFjFi1jVgGsYsBYxYDsPRZ2CopZjkFGZno9ndnAN1sQ9ri4oobt/7Nw6CXti4SlRoLVW5qVQquxNwONvDMCWsZTIAcacZm1vHE/EAKC3LhMt9rVDlvZcLZZS02I3l6iecdt1mXkxHlwmNukixjNoVN4AsSCDxlZMQQbg9ZSxmIs4HIXJ6wu8BFxM7dJNRoHHMpFmK7xtkbZSxRrkWN+k81tDEEPTH6j9JbXF5S7YbeO2ixzLXOt5QpdrMTTJVSBY6FQZmY7EFlIBzOQmUABxsw48x4yXPTePH2m3u8H2ucjOytxMrY3tAbkk31+U8ouIUa+ksYAJWq06ZB3WdA2ediRf0l7M3CxsbMwuOxVO6EUKBJszll3ugAJPXSTiNh4ugC1xVXiaRYkdVIvPdexuix3FAACW9kAC1hbSVlxtO5Av1ym9Ob5/h6FSqxCI1Q8QqlvnaOWiyZOpVuKsCDPd4faFFN5Qu7c3JCqLnxtrKm0jQqr7YP5WGTA+ERL68ZUaWqSWUD59Yyps1kO9vB0B94a34XHCSZqMUsiCYZgmVCzAMYYBgLMAxhgGAswDGGLMBZi2jWi2gKaLYRrQDln8oCXiiI1oswBWNWKWNWA1YxYtY1YBrGCAsNYHtdgbQCUfaXeG6gtlxvLn9WCpFrqdL6geM83sur+Ew5bn1Im/suuUp73AlsuBHjM2bdMaz8PVszIeBImPtditUkcQt+s2cdR7996kBTqXUAL7KsNM+AI5y6eyNJ1/8hjUOr2DLfpr6zllMvkd8Lh9yrxbrnvEXPOLvbTKeh2n2er0bsAKqDV6eZA8V1nnnQlgFBYk2AUEknkAJwu5XqlxynhVQg65mAatuFx1m/hOyGMqC7KtEajvm3T8hcjztKO1tg4jDjedQycalM7yjrxHyl1l9Z7YfGV3hMVUGcasvYXYeLr2alQZlOjmyJ/uYgGJNlsjIIml2fa1emeTofWa1fsXjFpk7qM2u6tQb3rYesw8Kj0a4V0ZGBzRgVPPj0nXGarhnlLLp7/HY82A4ShTr2N7zOxGNuBbQ5yv/AFM715pW1UxIiziibeEyDXnf1FpFadVwbWPWKMTg23gW4aD7/wA8I4yxi/QGCYZgGVAGAYZgGABgGGYBgLMAxhizAW0BoxotoABb/fpFVDc/TpHVchu8fi/aIMBbRRjWizABY1YpY1YDVjFi1jFgNWGsWsYsDRwFWwcc1y8v+ZuUqv8A29PxH1M8uK26AOZmth6/4Cg/CbTMv6bs820MA96uXwqT5nL7zbXEbiZHOeY2RWu1X9K/WXK+KlNtLD7RKtmco6iMPSZ8QiBajC1xz4kDhfjbW08vWxNpYTGb1Fep9LiTS9mnX2mzHMk+Emhi7tc6HIrqCOR5zD76NWtFIt0tkYV8bv7oFFKavUojJTVJNhbguV7eHjPV19oqqggDT2FGQt0nzvZuLLVqtzl3i36BV/8As2cViyTJJIuWVv1t/wCLMx963kJlbc7uvTYlQalMFqdQZEG2nQzPOIklyUcc1MVIwcMUz72oyKcwUprUsehZfrLuF2VUdA6Em4zBpuov4HO89P8A9O2od7UwlSgoxRpGrSxdkqFVNxYKwsCpF8tb5zz239i7RqtSq1K2F2phx/pVcZhtyuKZa7AgaWz0PDICbkc7Squx8SPh3fzMHA+k7C7NtnUYVD/bayDy4+ctDG4fCsgTF08FTRjUansbA1aFao4FlWpUruQ62LZMLS5tHtdS2jVPc4XuEprc1X3e9ctoGC5AZHifKNG0YbA1agPd0ywGWVgB4SV2ZiGJAouSNfZt6mbPZ3aG6m5Ye8xJOtjym3VxYC7w8pNtdWBhOyVZxeo60/yi1Q+djb1MoY7s/iKZyXvF/uUgfMHSejXHGxPrK2Irk6njJ2a6PH1aLq26ylWy9kgg56ZT1GD7JUyoNWo28QCVTdAB5Zg36yvtHEgU+8IDGiRUUnUAG59PpLlLbQYA8ecb2nXVS/Y/D6iq4HIlD9pP+WsEhu28/wCUubeloFXaRPGV/wCqN5Lk3MF6ph8KLL/T07ae4v11nh9s4QUazoPdvvJ+g5j9vKeofGjjMTbCCqyEa5qf06j7yTIyw88YZE5xuC5974R95sVKdOit/ebhyvMWuxYknUzW9sddK5gNGGLaaYLaLMY0UYALHLELHLAasasSsasBqw1i1jFgGTllrLVEkISDcMSZVEr1nZbgaH0nPPz2O3FZZ1q5g8ZuVdfeBX+GXHxWsxsPZrcx9PCXaot4jncTOOf9t8nF/kNeteTs3E3V1v7pDeR/4lKvUvl6cIzCrukMNCN1vC8fk9PwXS+tXOPar7J6TP3s5Favla/hNXKOeONvhWyq/wCJU8Wv6W+013xEwcOu6bjzl8VIxy3F5MOt0vLUvLVJ8iOYtMxHj6daS1cZvyHbRwIqgFXalWS5pV6TtTqI3gykGx4ieO/zFjETuqmJrUxTcoUY8LH3Qwzzt4WvPZriDymhQ2nRNEU3W9g43iu+urN1nTDlm/GM+HKTdfNUNWuwUMzuzEAm59nLX1vPcYTDU6CBV04n4mbmZ57YS2qd4QQtMst7GxJUjyGfGbz1Axve/KTl5ZKvDwXKbvxdwmLCuLG1+BymrU2hlaYDWPhbQ+MXVxBBsdfQzljyb+u2fF1nj0VHHCxBkVMVeefpYgwnxduMtrOMXNtYm1Ct406mXjYzK2Vj701z4CLxdVqo3RodekXQ2cF0JAmO+nT8W2uMZ4w/6++QzlFMOo8esde2gk7tzj0cajHXKR3gWJNSwuZS7/ebyM1ixnRYmoWJJlN46oZXYztHlyoGi2htFtNMFtFmG0WYC1jViVMapgOWNWJUximA5YaxSmMUwGidWp7ynwkCOTSZy+N8f8mUwIOWs5qzGXsVQtKDracLHrmSA8amJK3txiWHGdMtyjauTw+0lST9hEww0ml2sJlDNWV1JtJVo+F1fp4fnf5yzRK8yJTBj0EaXcjQSsq2Y2cD4T09ba58pm4WkytUZ8V3pfL8RalgM/hDAceFvlcGa+SmUO+8fWd+LlzwwuM+Vw5cMMspb+jaWzioXcxJpFSx3qKMC17a5jlkM5tJWRjvBc8hwFyAM7DK51mEMTNHANdL+JvJy8ueWExvyLxYYY5bn7aTN+8Wzb2RF4IaAHE8+no2aMMeF7dYa4QDUxaVDzj+9mtM70ZTw4jgoHCLpvkJJqTUxYuZbjOV6tYCBtCvYX8jMetiuPC4l6s3NaxGKvF4N7ljyAEznq+mvWWtmtk/UTpjHHPJccxRhkxZnVwtA0W0NotjCFtFmGxiiYC1MapiFMapgPUxqmIUximA9TDBilMYpgNBlnDC5lQGaGCXK/OStY3TsQl5nPS+81W1iDTFvnMadJkyTTIuIFvT6TQqoNJUNMg/zSYuLpM1cw6a3MOrS4jzk4fKTq13MonMiK3oyifxLc7yuxzPUyaamSxSzIEuhZU2etyTyy+c0AJZilzVsSvsNnu5azz1SqOR9J6fEr7DezvZH2ec8niC1z10tOuGPjhyZejFb+Geh2Ob0hlb2jY8/H+cp5QE/wAynqdg/wCiM73ZsuXh9/OTLHwwz9aBGR6GUxVl0jIjwMxDVt5TncXacjcwuanPW8pvieF4/CPemn6RMbHPu1HHjf55zXVnu3MHiLr0JENqkzdkPdG/V9hLhM1I55ZorDeBB4ieerXzB1FwZvkzM2pQ+MdG+xlsZ7M9zof7gD56H1BlzZLZOPFT9YnD0t9GX4lbeXodR6SdmmzkflNx4gyxm3bSJgEwiYsmaZCximMYximMBbGKJhsYomApDHKZWQxymBYUximIUxqmA5TGKYlTGKYDgZqUPdEyAZpYd8pKsOYxFV7Q2MRVkUsG5ksIIjNY0bKAlZ03T4cJbtOZQRYyaXsob1nU/mECvkzfqb6y1ToHeFxkMwfGBjMOxbeUXvy5xpey3s5LIPEky0IugtlUcgB52jZdJ2cwuCL2uCL8vGeNxygMfa3s/eF7GeyvPL7cplWY7m6t8jY2M1GbWYk9hsdbUUyte5656/KePpT3GGTdRFvfdVRfnlBDZhbVplHJ4PmOvEfznNy8r4ygKilTkdQeRk0vYjY1bep24oSPI5j7/KUNtraqDwZR8xl+0fsmi6O4YECwz4E3ysfnLeNwoqgAmxBuCI14bJ2OLUr82Y/QfaXCYFNAqhRoBaSTKm3ExbZ5HQ8JJMEmEIoYcIWIOtsuUIqL3tmdTxhEwSYEEwDJJgGQCxinMNjFOZQtzFEwnMUTAShjlMqI0epgWVMaplZTHKYD1MYpiFMYpgPBl3BtlblM9TLWDqWPWSi80RUMa5ldzIoY2nFqI69oC21kTiZKyjhDE4QwRA4GFeBOvAO8CoisLMAw5EAiTecTKin/AIVQ3gwS1vhBO7fpL29F3nXgMvIJgXkFoBkwSYJaCTAImCTIJgkyKkmATOJgkwOJgEySYJMCCYJMkmATABjEuYxzEOZULcxRMJzEloFZGlhGkToD1aNUzp0BimNUzp0A1MbTexB5Tp0DQFS4imE6dMqlZJaROlHSROnQCEm86dA68m86dA68686dKiLzrzp0CCYN506RUXkEzp0CCYJMmdAEmCTInQIJgkzp0ASYDGROgKcxDmdOlRXcxBadOgf/2Q==" className="w-full h-full object-cover" alt="Implant 1" />
            </div>
            <div className="bento-card rounded-[32px] overflow-hidden h-64">
              <img src="data:image/jpeg;base64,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" className="w-full h-full object-cover" alt="Implant 2" />
            </div>
          </div>

          {/* Horizontal CTA Card */}
          <div className="bento-card bg-[#E9EDF0] rounded-[32px] p-8 flex justify-between items-end h-48">
            <div>
              <p className="text-xs font-bold uppercase mb-4">Consultation</p>
              <h3 className="text-3xl font-bold leading-tight">Dental<br/>Restoration<br/>Services</h3>
            </div>
            <button className="bg-white text-black px-8 py-4 rounded-full font-bold shadow-sm hover:scale-105 transition-transform">
              Book Online
            </button>
          </div>
        </div>

        {/* Right Column: Hero Image & Overlay Cards */}
        <div className="col-span-12 lg:col-span-6 relative rounded-[32px] overflow-hidden min-h-[600px]">
          <img 
            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover" 
            alt="Smiling patient" 
          />
          
          {/* Floating Glass Cards at Bottom */}
          <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
            {/* Solid Card */}
            <div className="bento-card bg-white p-6 rounded-[24px] flex flex-col justify-between h-44">
              <h4 className="md:text-2xl text-lg font-bold leading-tight">The Process<br className='md:block hidden'/> of Installing<br/>Implants</h4>
              <div className="flex justify-end">
                <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
              </div>
            </div>

            {/* Frosted Glass Card */}
            <div className="bento-card bg-white/20 backdrop-blur-xl border border-white/30 p-6 rounded-[24px] flex flex-col justify-between h-44 text-white">
              <h4 className="md:text-2xl text-lg  font-bold leading-tight">Caring<br/>for Dental<br/>Implants</h4>
              <div className="flex justify-end">
                <div className="w-10 h-10 border border-white/50 rounded-full flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ImplantSection;
