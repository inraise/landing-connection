import CardComponent from "../CardComponent";

export default function ChoiceComponent() {
  return (
    <div id="about" className="mt-30 tablet:mt-40 desctop:mt-60">
      <h2>Точка выбора для отрасли ИТ</h2>
      <h3 className="mobile:text-2xl mt-2 tablet:mt-6 font-semibold">
        Перед отраслью стоит практический вопрос:
      </h3>
      <h4 className="mt-2 tablet:mt-6">
        Как обеспечить реальную управляемость инфраструктуры <br />и
        устойчивость КИИ, а не формальное соответствие <br />
        требованиям?
      </h4>
      <div className="block tablet:flex justify-between">
        <div className="flex flex-col justify-start w-full desctop:w-auto">
          <CardComponent
            image={"../src/assets/stack.png"}
            title={"Контролируемость архитектуры"}
            description={
              "Полный цикл разработки и производства как фактор управляемости"
            }
          />

          <CardComponent
            image={"../src/assets/document.png"}
            title={"Требования регуляторов"}
            description={"Соответствие нормативной базе⠀без компромиссов⠀⠀"}
          />
        </div>
        <div className="w-8"></div>
        <div className="flex flex-col justify-end w-full desctop:w-auto">
          <CardComponent
            image={"../src/assets/security_shield.png"}
            title={"Устойчивость КИИ"}
            description={
              "Способность инфраструктуры противостоять сложным и продолжительным угрозам"
            }
          />
          <CardComponent
            image={"../src/assets/cyber_shield.png"}
            title={"Информационная безопасность"}
            description={
              "Безопасная разработка, аудит и мониторинг защищённости"
            }
          />
        </div>
      </div>
    </div>
  );
}
