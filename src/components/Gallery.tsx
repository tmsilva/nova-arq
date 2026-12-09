import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "./ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "./ui/carousel";

const GALLERY_IMAGES = [
  {
    id: "1",
    title: "Casa Pedra",
    description: "Interior minimalista com iluminação natural abundante.",
    href: "#",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Galeria Lumina",
    description: "Lobby principal com texturas e materiais contrastantes.",
    href: "#",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Estúdio Concreto",
    description: "Detalhe de concreto aparente e design brutalista.",
    href: "#",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1935&auto=format&fit=crop",
  },
  {
    id: "5",
    title: "Villa Neva",
    description: "Integração paisagística fluida entre interior e exterior.",
    href: "#",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop",
  },
];

export function Gallery() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    carouselApi.on("reInit", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
      carouselApi.off("reInit", updateSelection);
    };
  }, [carouselApi]);

  return (
    <section id="galeria" className="py-24 md:py-32 bg-brand-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="mb-8 flex items-end justify-between gap-4 md:mb-14 lg:mb-16">
          <div className="flex flex-col gap-4">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50">
              Arquivo
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif">
              Galeria de Obras
            </h2>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button
              size="icon"
              variant="outline"
              aria-label="Obra anterior"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="disabled:pointer-events-auto border-white/20 text-white hover:bg-white/10 hover:text-white disabled:opacity-30 rounded-full touch-manipulation"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              aria-label="Próxima obra"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="disabled:pointer-events-auto border-white/20 text-white hover:bg-white/10 hover:text-white disabled:opacity-30 rounded-full touch-manipulation"
            >
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            align: "start",
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
        >
          <CarouselContent className="ml-0 pl-4 sm:pl-6 lg:pl-16 xl:pl-[calc((100vw-80rem)/2+4rem)]">
            {GALLERY_IMAGES.map((item, index) => (
              <CarouselItem
                key={item.id}
                className="basis-[90%] sm:basis-[80%] md:basis-[75%] lg:basis-[65%] pl-[20px] max-w-[900px]"
              >
                <div 
                  onClick={() => carouselApi?.scrollTo(index)}
                  className="group flex flex-col md:flex-row h-full min-h-[24rem] md:min-h-[28rem] bg-black/20 border border-white/5 overflow-hidden cursor-pointer"
                >
                  <div className="relative w-full md:w-1/2 min-h-[16rem] md:min-h-full overflow-hidden bg-brand-gray">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-105 grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100"
                    />
                  </div>
                  <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-12">
                    <h3 className="mb-4 text-2xl md:text-3xl font-serif text-white">
                      {item.title}
                    </h3>
                    <p className="text-white/70 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
