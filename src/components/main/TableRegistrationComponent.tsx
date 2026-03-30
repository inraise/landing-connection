import ButtonColored from "../ButtonColored";
import FormField from "../FormField";

export default function TableRegistrationComponent() {
  return (
    <>
      <div className="flex justify-center flex-col items-center">
        <h2 className="mt-30 tablet:mt-45 desctop:mt-60 mx-auto text-center">
          Регистрация на круглый стол
        </h2>
        <h4 className="mt-3 tablet:mt-6 w-70.5 tablet:w-90 desctop:w-105 mx-auto text-center">
          Для участия в закрытой дискуссии необходимо заполнить информацию о
          себе
        </h4>

        <div className="mt-6 tablet:mt-12 desctop:mt-16 w-full max-w-186 p-4 tablet:p-6 desctop:p-12 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex flex-col justify-center items-start gap-6">
          <div className="self-stretch flex flex-col justify-start items-start gap-4">
            <div className="self-stretch flex flex-col tablet:flex-row justify-start items-start gap-4">
              <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
                <p>ФИО*</p>
                <FormField id="" placeholder="Иванов Иван Иванович" />
              </div>
              <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
                <p>Телефон*</p>
                <FormField id="" placeholder="+7 (987) 654-32-10" />
              </div>
            </div>
            <div className="self-stretch flex flex-col tablet:flex-row justify-start items-start gap-4">
              <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
                <p>Компания*</p>
                <FormField id="" placeholder="Название компании" />
              </div>
              <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
                <p>Должность*</p>
                <FormField id="" placeholder="Руководитель отдела..." />
              </div>
            </div>
            <div className="self-stretch flex flex-col tablet:flex-row justify-start items-start gap-6">
              <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
                <p>Email*</p>
                <FormField id="" placeholder="example@company.ru" />
              </div>
              <div className="tablet:w-full"></div>
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start gap-2">
            <ButtonColored
              text="Зпросить приглашение"
              onClick={() => console.log("")}
            />
            <div className="px-4 self-stretch text-center justify-start">
              <h6 className="text-white/30">
                Нажимая кнопку, вы соглашаетесь с{" "}
                <strong className="text-white/30 text-[8px] tablet:text-[12px] font-normal font-['Montserrat'] underline">
                  политикой обработки персональных данных
                </strong>
                .
              </h6>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
