export default function Footer() {
  return (
    <div className="flex bg-[#0C1B2B] pt-12.5 pb-15 desctop:pt-20 px-15 desctop:px-38.75 justify-between flex-wrap desctop:flex-nowrap">
      <img className="w-28.75 h-8 desctop:w-42 desctop:h-11.5" src="../src/assets/logo.png" />
      <div className="flex w-full desctop:ml-[12%] justify-end mt-5 desctop:mt-0 flex-col tablet:flex-row">
        <div className="desctop:mx-auto desctop:mr-0 ml-0">
          <div className="font-bold text-[12px] tablet:text-[14px] desctop:text-[16px]">О компании</div>
          <p className="mt-3.5">НТЦ ПРОТЕЙ</p>
          <p className="mt-1.5">ПРОТЕЙ Технологии</p>
        </div>
        <div className="tablet:mx-auto desctop:mr-0 mt-4.5 tablet:mt-0">
          <div className="font-bold text-[12px] tablet:text-[14px] desctop:text-[16px]">Контакты</div>
          <p className="mt-3.5">sales@protei.ru</p>
          <p className="mt-1.5">+7 (812) 449-47-27</p>
        </div>
        <div className="desctop:mx-auto desctop:mr-0 mt-4.5 tablet:mt-0">
          <div className="font-bold text-[12px] tablet:text-[14px] desctop:text-[16px]">Социальные сети</div>
          <p className="mt-3.5">Telegram</p>
          <p className="mt-1.5">ВКонтакте</p>
          <p className="mt-1.5">MAX</p>
          <p className="mt-1.5">YouTube</p>
          <p className="mt-1.5">Rutube</p>
        </div>
      </div>
    </div>
  );
}
