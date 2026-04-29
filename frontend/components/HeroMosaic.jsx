'use client';

const fallbackImage =
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80';

const heroImages = [
  {
    src: 'https://i.etsystatic.com/9218790/c/1637/1637/327/683/il/9a0b15/6856930945/il_600x600.6856930945_f6e4.jpg',
    alt: 'Gift wrapping details',
    className: 'mt-6 h-52',
  },
  {
    src: 'https://i.etsystatic.com/34946743/r/il/062c3f/7263137863/il_510x680.7263137863_bny0.jpg',
    alt: 'Handmade candle gift',
    className: 'h-40',
  },
  {
    src: 'https://i.etsystatic.com/7919988/r/il/e8baa1/3704980880/il_600x600.3704980880_f1s1.jpg',
    alt: 'Pottery collection',
    className: 'h-40',
  },
  {
    src: 'https://i.etsystatic.com/7538090/r/il/046d95/4883964213/il_680x540.4883964213_ljtr.jpg',
    alt: 'Jewelry closeup',
    className: '-mt-6 h-52',
  },
];

export default function HeroMosaic() {
  return (
    <div className="relative w-full max-w-full overflow-hidden">
      <div className="hidden grid-cols-2 gap-3 min-[480px]:grid">
        {heroImages.map((image) => (
          <div key={image.src} className={`overflow-hidden rounded-xl ${image.className}`}>
            <img
              src={image.src}
              alt={image.alt}
              className="block h-full w-full object-cover"
              onError={(e) => { e.target.src = fallbackImage; }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-3 overflow-x-auto min-[480px]:hidden">
        {heroImages.map((image) => (
          <div key={`mobile-${image.src}`} className="h-56 w-52 shrink-0 overflow-hidden rounded-xl">
            <img
              src={image.src}
              alt={image.alt}
              className="block h-full w-full object-cover"
              onError={(e) => { e.target.src = fallbackImage; }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
