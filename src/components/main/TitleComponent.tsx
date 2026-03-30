import ButtonBordered from "../ButtonBordered";
import ButtonColored from "../ButtonColored";

export default function TitleComponent() {
  return (
    <div>
        <div className="flex items-center">
            <h4 className="mr-2.5 tablet:mr-6">«Связь-2026»</h4>
            <div className="w-px h-5 mr-3 tablet:mr-6  bg-sky-300"></div>
            <h4 className="mr-2.5 tablet:mr-5">9–11 апреля</h4>
            <div className="w-px h-5 mr-3 tablet:mr-6  bg-sky-300"></div>
            <h4 className="mr-2.5 tablet:mr-6">Зал «Немчинов»</h4>
        </div>

        <h1 className="mt-5">Импортозамещение<br/>или <span className="bg-linear-to-r from-[#77CDDD] to-[#0BA1DD] inline-block text-transparent bg-clip-text opacity-80">локализация</span></h1>
        <h3 className="mt-5">Стратегия повышения контролируемости и управляемости <br className="hidden tablet:block"/>ИТ-решений для государства и КИИ — какой путь выбрать?</h3>
        <p className="mt-2.5">Закрытая дискуссия и практический лекторий для ИТ и телекоммуникационной отраслей</p>
    
        <div className="mt-5 tablet:flex">
          <ButtonColored text='Участвовать в круглом столе' onClick={() => console.log("click")}/>
            <div className="tablet:w-5"></div>
          <ButtonBordered text='Зарегистрироваться на лекторий' onClick={() => console.log("click")}/>
        </div>
    </div>
  )
}
