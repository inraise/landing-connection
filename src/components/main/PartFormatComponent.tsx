import ButtonBordered from "../ButtonBordered";
import ButtonColored from "../ButtonColored";
import FormatComponent from "../FormatComponent";

export default function PartFormatComponent() {
  return (
    <div
      id="formats"
      className="w-full mx-auto mt-30 tablet:mt-45 desctop:mt-37.5"
    >
      <h2 className="text-center">Форматы участия</h2>
      <h4 className="text-center mt-2 tablet:mt-6">
        Выберите подходящий формат взаимодействия
      </h4>
      <div className="flex flex-col tablet:flex-row tablet:justify-between">
        <FormatComponent
          title="Круглый стол"
          type="СТРАТЕГИЧЕСКАЯ ДИСКУССИЯ"
          desc="Профессиональный диалог производителей, потребителей и регуляторов о реальной управляемости ИТ-инфраструктуры"
          points={[
            "Прямой диалог с регуляторами",
            "Обсуждение стратегии отрасли",
            "Живое общение с экспертами",
            "Камерный формат (до 50 участников)",
          ]}
          button={
            <ButtonColored
              text="Зпросить приглашение"
              onClick={() => console.log("")}
            />
          }
        />
        <div className="w-8"></div>
        <FormatComponent
          title="Открытый лекторий"
          type="ТЕХНОЛОГИИ И ПРАКТИКА"
          desc="Серия практических докладов о безопасной разработке, российских ПАК и внедрении технологических решений"
          points={[
            "10+ экспертных докладов",
            "Разбор реальных кейсов",
            "Технические демонстрации",
            "Ответы на вопросы",
          ]}
          button={
            <ButtonBordered
              text="Выбрать лекции"
              onClick={() => console.log("")}
            />
          }
        />
      </div>
    </div>
  );
}
