import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    src: "/abertura.jpg",
    alt: "Abertura do transporte náutico especializado Transgenic",
  },
  {
    src: "/barco1.jpg",
    alt: "Operação de içamento e transporte náutico Transgenic 1",
  },
  {
    src: "/barco2.jpg",
    alt: "Transporte rodoviário especializado de embarcação 2",
  },
  {
    src: "/barco3.jpg",
    alt: "Logística náutica com segurança em todo o Brasil 3",
  },
  {
    src: "/barco4.jpg",
    alt: "Transporte rodoviário de embarcação 4",
  },
  {
    src: "/barco5.jpg",
    alt: "Operação de transporte náutico pesado 5",
  },
  {
    src: "/barco6.jpg",
    alt: "Logística especializada de embarcações 6",
  },
];

interface BoatCarouselProps {
  children?: ReactNode;
}

export function BoatCarousel({ children }: BoatCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 8000);

    return () => window.clearInterval(timer);
  }, [currentIndex]);

  function goToPrev() {
    setCurrentIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }

  function goToNext() {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }

  function handleTouchStart(e: TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  }

  function handleTouchEnd(e: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;
    const swipeThreshold = 45;

    if (
      Math.abs(deltaX) > swipeThreshold &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[460px] w-full select-none overflow-hidden bg-neutral-950 touch-pan-y sm:h-[520px] lg:h-[580px]"
    >
      {SLIDES.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
            index === 0
              ? "object-right scale-95 translate-x-8 sm:translate-x-14 lg:translate-x-24"
              : "object-right"
          } ${
            index === currentIndex
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        />
      ))}

      {/* Gradiente para garantir leitura nítida do texto à esquerda */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent"
        aria-hidden="true"
      />

      {/* Conteúdo sobreposto */}
      {children && (
        <div className="relative z-10 flex h-full w-full items-center px-10 sm:px-14 lg:w-1/2 lg:pl-20 lg:pr-6">
          <div className="w-full text-left">{children}</div>
        </div>
      )}

      {/* Seta esquerda */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Slide anterior"
        className="absolute top-1/2 left-2 z-20 -translate-y-1/2 cursor-pointer rounded-full p-2 text-white/80 transition hover:bg-black/40 hover:text-white sm:left-4"
      >
        <ChevronLeft className="h-7 w-7 sm:h-8 sm:w-8" />
      </button>

      {/* Seta direita */}
      <button
        type="button"
        onClick={goToNext}
        aria-label="Próximo slide"
        className="absolute top-1/2 right-2 z-20 -translate-y-1/2 cursor-pointer rounded-full p-2 text-white/80 transition hover:bg-black/40 hover:text-white sm:right-4"
      >
        <ChevronRight className="h-7 w-7 sm:h-8 sm:w-8" />
      </button>

      {/* Indicadores inferiores (tracinhos) */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Ir para imagem ${index + 1}`}
            className={`h-1.5 cursor-pointer rounded-full transition-all ${
              index === currentIndex
                ? "w-7 bg-white"
                : "w-4 bg-white/45 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default BoatCarousel;
