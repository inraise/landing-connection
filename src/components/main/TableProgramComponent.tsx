import ProgramItem from "../ProgramItem";

export function Circle() {
  return (
    <div className="w-12 h-12 relative rounded-lg">
      <div className="w-12 h-12 left-0 top-0 absolute bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-full border border-sky-300" />
      <div className="w-4 h-4 left-4 top-4 absolute bg-sky-300 rounded-full" />
    </div>
  );
}

export default function TableProgramComponent() {
  return (
    <div id="table" className="mt-30 tablet:mt-45 desctop:mt-65">
      <div className="flex justify-between">
        <div className="w-50 tablet:w-full tablet:mr-8">
          <h1 className="block tablet:hidden">Программа круглого стола</h1>
          <h2 className="hidden tablet:block tablet:w-auto">
            Программа круглого стола
          </h2>
          <h4 className="mt-2 tablet:mt-6">Ключевые векторы дискуссии</h4>
        </div>
        <div className="absolute w-40 tablet:w-full tablet:max-w-52.5 desctop:max-w-90 desctop:pr-20 h-10 tablet:h-15 desctop:h-18 right-4 tablet:right-0 -mt-5 tablet:relative tablet:mt-0 px-4 desctop:px-6 py-2 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex justify-start items-center gap-2.5">
          <p>Дискуссионный формат с экспертами отрасли</p>
        </div>
      </div>

      <div className="flex mt-6 tablet:mt-12 desctop:mt-16">
        <div className="w-12 items-center flex flex-col -ml-5 tablet:ml-0">
          <Circle />
          <div className="w-0 h-28 desctop:h-46 outline outline-offset-[-0.50px] outline-sky-300" />
          <Circle />
          <div className="w-0 h-32 desctop:h-52 outline outline-offset-[-0.50px] outline-sky-300" />
          <Circle />
          <div className="w-0 h-28 desctop:h-46 outline outline-offset-[-0.50px] outline-sky-300" />
          <Circle />
          <div className="w-0 h-24 desctop:h-44.25 outline outline-offset-[-0.50px] outline-sky-300" />
          <Circle />
          <div className="w-0 h-30 tablet:h-36 desctop:h-58 outline outline-offset-[-0.50px] outline-sky-300" />
          <Circle />
        </div>

        <div className="desctop:-mt-5 ml-5 tablet:ml-8 desctop:ml-11 desctop:w-171.25">
          <ProgramItem
            type="ПРОИЗВОДИТЕЛИ"
            title="Разработка ПО и производство"
            desc="Почему разработка в производстве важна? Как выполнить требования регуляторов по отечественному производству: от микроэлектроники до конструктива. Как обеспечить реальную контролируемость? Как отличить псевдо-производство, от реального?"
          />

          <ProgramItem
            type="ПРОИЗВОДИТЕЛИ"
            title="Разработка ПО"
            desc="Почему важна безопасная разработка ПО? Написание кода без использования Open-Source Software (OSS) и правильное использование инструментов на основе искусственного интеллекта. Комплексный аудит ИБ, тестирование на проникновение, оценка защищённости, мониторинг защищённости корпоративных систем."
          />

          <ProgramItem
            type="ПОТРЕБИТЕЛИ"
            title="Потребители В2В"
            desc="Важность вопроса технологической безопасности. Является ли ключевым приоритетом реальная устойчивость к кибератакам, способность противостоять сложным и продолжительным угрозам? Инструменты для защиты инфраструктуры."
          />

          <ProgramItem
            type="ПОТРЕБИТЕЛИ"
            title="Потребители В2G"
            desc="Какие основные требования к сетям и инфраструктуре органов государственной власти (ОГВ)? Важность обеспечения безопасности инфраструктуры ОГВ и принимаемые меры по их развитию."
          />

          <ProgramItem
            type="РЕГУЛЯТОРЫ"
            title="Регулятор в сфере создания"
            desc="Какие меры предпринимает Минпромторг для обеспечения безопасности данных и бесперебойной работы систем ОГВ и объектов КИИ? Организация перехода на российские ПАК, проверка актуальности и достоверности категорирования объектов КИИ. Меры поддержки отечественных производителей и потребителей при внедрении ими российских решений на своей ИТ-инфраструктуре."
          />

          <ProgramItem
            type="РЕГУЛЯТОРЫ"
            title="Регулятор в сфере ИБ"
            desc="Как участникам круглого стола обеспечить безопасность информации, оказывающей существенное влияние на безопасность государства в информационной сфере: актуальные требования. Повышение устойчивости КИИ и контроль за соблюдением требований регулятора. Сертификация средств защиты информации и аттестации информационных систем. Приоритеты."
          />
        </div>
      </div>
    </div>
  );
}
