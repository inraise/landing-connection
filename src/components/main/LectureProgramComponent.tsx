import { useEffect, useState } from "react";
import LectureProgramCard from "../LectureProgramCard";

export interface Card {
  id: string;
  time: string;
  title: string;
  description: string;
  image: string;
  company: string;
}

interface Props {
  setValue: (value: number) => void;
}

export default function LectureProgramComponent({ setValue }: Props) {
  const [selectedCards, setSelectedCards] = useState<Card[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    setValue(selectedCards.length);
  }, [selectedCards, setValue]);

  const toggleCard = (card: Card) => {
    setSelectedCards((prev) => {
      const exists = prev.find((c) => c.id === card.id);

      if (exists) {
        return prev.filter((c) => c.id !== card.id);
      }

      return [...prev, card];
    });
  };

  return (
    <div className="mx-auto" id="lecture">
      <h2>Программа лектория</h2>
      <h4 className="mt-2 tablet:mb-6">
        Выберите интересующие вас темы и составьте индивидуальное расписание.
        Регистрация доступна на каждое событие отдельно.
      </h4>

      <LectureProgramCard
        title="7 апреля"
        cards={[
          {
            id: "1",
            time: "11:00-12:00",
            title:
              "Вертикальное импортозамещение: Путь к технологической безопасности сетей связи",
            description:
              "Александр Григорищенко, руководитель продуктового офиса NGN/IMS",
            image: "../src/assets/pavel_filippov.png",
            company: "НТЦ ПРОТЕЙ",
          },
          {
            id: "2",
            time: "12:00-13:00",
            title: "Экосистема Унифицированных Коммуникаций ПРОТЕЙ",
            description: "Роман Дмитриев, Пресейл-менеджер ",
            image: "../src/assets/roman_dmitriev.png",
            company: "ПРОТЕЙ Технологии",
          },
          {
            id: "3",
            time: "12:00-13:00",
            title:
              "Единая среда реагирования: как связь управляет инцидентами в ERP и системах безопасности",
            description:
              "Павел Филлипов, Руководитель группы продуктового маркетинга",
            image: "../src/assets/pavel_filippov.png",
            company: "ПРОТЕЙ Технологии",
          },
          {
            id: "4",
            time: "16:00-17:00",
            title:
              "Управление инфраструктурой в распределенных сетях: котроль сотен объектов из одной точки",
            description: "Роман Дмитриев, Пресейл-менеджер",
            image: "../src/assets/roman_dmitriev.png",
            company: "ПРОТЕЙ Технологии",
          },
        ]}
        onToggle={() => setOpenIndex(openIndex === 0 ? null : 0)}
        selected={selectedCards}
        isOpen={openIndex === 0}
        onCardClick={toggleCard}
      />
      <LectureProgramCard
        title="8 апреля"
        cards={[
          {
            id: "5",
            time: "11:00-12:00",
            title:
              "Выделенные сети pLTE на объектах КИИ. Надежная транспортная среда для взаимодействия людей и координации устройств",
            description: "Кочетков Игорь, руководитель направления частных сетей",
            image: "../src/assets/pavel_filippov.png",
            company: "НТЦ ПРОТЕЙ",
          },
          {
            id: "6",
            time: "12:00-13:00",
            title:
              "Технологии профессиональной радиосвязи для критической связи в экстренных ситуациях",
            description: "",
            image: "../src/assets/pavel_filippov.png",
            company: "НТЦ ПРОТЕЙ",
          },
          {
            id: "7",
            time: "12:00-13:00",
            title: "Системы оперативно-диспетчерской связи и управления: зонтичная система мониторинга",
            description: "Павел Филлипов, руководитель группы продуктового маркетинга",
            image: "../src/assets/pavel_filippov.png",
            company: "ПРОТЕЙ Технологии",
          },
          {
            id: "8",
            time: "16:00-17:00",
            title: "Тактическая система связи и оперативного реагирования «Метель»",
            description: "Олег Федоровских, руководитель проектного офиса",
            image: "../src/assets/pavel_filippov.png",
            company: "ПРОТЕЙ СТ",
          },
        ]}
        onToggle={() => setOpenIndex(openIndex === 1 ? null : 1)}
        selected={selectedCards}
        isOpen={openIndex === 1}
        onCardClick={toggleCard}
      />
      <LectureProgramCard
        title="9 апреля"
        cards={[
          {
            id: "9",
            time: "11:00-12:00",
            title:
              "Надежная корпоративная сеть телефонной связи - что нужно и как создать?",
            description: "Пыхалов Виталий, Менеджер продуктов",
            image: "../src/assets/pavel_filippov.png",
            company: "ПРОТЕЙ Технологии",
          },
          {
            id: "10",
            time: "12:00-13:00",
            title:
              "Стратегия обеспечения высокой доступности и надёжности информационных систем",
            description: "Олег Федоровских, руководитель проектного офиса",
            image: "../src/assets/pavel_filippov.png",
            company: "ПРОТЕЙ СТ",
          },
          {
            id: "11",
            time: "12:00-13:00",
            title: "Неизвестно, будет ли",
            description: "123",
            image: "../src/assets/pavel_filippov.png",
            company: "123",
          },
          {
            id: "12",
            time: "16:00-17:00",
            title: "Неизвестно, будет ли",
            description: "123",
            image: "../src/assets/pavel_filippov.png",
            company: "123",
          },
        ]}
        onToggle={() => setOpenIndex(openIndex === 2 ? null : 2)}
        selected={selectedCards}
        isOpen={openIndex === 2}
        onCardClick={toggleCard}
      />

      <h1 className="hidden" onChange={() => setValue(selectedCards.length)}>
        {selectedCards.length}
      </h1>
    </div>
  );
}
