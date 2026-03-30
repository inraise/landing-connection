import type { Card } from "./main/LectureProgramComponent";

interface CardProps {
  title: string;
  cards: Card[];
  isOpen: boolean;
  onToggle: () => void;
  selected: Card[];
  onCardClick: (card: Card) => void;
}

export default function LectureProgramCard({
  title,
  cards,
  isOpen,
  onToggle,
  selected,
  onCardClick,
}: CardProps) {
  return (
    <div className="tablet:my-2">
      <div
        onClick={onToggle}
        className="my-3 w-full self-stretch inline-flex flex-col justify-center items-start gap-2 "
      >
        <div className="inline-flex justify-center items-center gap-2.5 ">
          <h3>{title}</h3>
          <img
            className={`transition-transform duration-300 w-4 h-4 ${isOpen ? "rotate-180" : "rotate-0"}`}
            src="../src/assets/chevron_down.png"
          />
        </div>
      </div>

      <div
        className={`overflow-hidden px-2 transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-fit opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2"
        }`}
      >
        {cards.map((card) => {
          const isSelected = selected.some((c) => c.id === card.id);

          return (
            <div
              key={card.id}
              onClick={() => onCardClick(card)}
              className={`my-1 tablet:my-2 w-full p-4 bg-linear-to-r hover:from-blue-600/20 ${isSelected ? "from-blue-600/20" : "from-blue-600/10"} hover:to-sky-300/20 ${isSelected ? "to-sky-300/20 " : "to-sky-300/10 "} hover:shadow-[0px_0px_10px_0px_rgba(114,199,252,0.50)] rounded-lg ${isSelected ? "outline-sky-300/80" : "outline-none"} outline-1 -outline-offset-1 inline-flex justify-start items-start gap-4`}
            >
              <img
                className="w-24 h-32 desctop:w-30 desctop:h-40 rounded-lg"
                src={card.image}
              />
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-2">
                <div className="px-2 py-0.5 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex justify-start items-center gap-2.5">
                  <h6>{card.time}</h6>
                </div>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
                <p className="-mt-1">{card.company}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="self-stretch h-px bg-sky-300/80" />
    </div>
  );
}
