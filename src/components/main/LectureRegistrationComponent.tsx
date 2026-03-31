import { useForm, type SubmitHandler } from "react-hook-form";
import ButtonBordered from "../ButtonBordered";
import { useState } from "react";
import RegModal from "../RegModal";
import { IMaskInput } from "react-imask";

interface IForm {
  name: string;
  phone: string;
  company: string;
  position: string;
  email: string;
  message: string;
}

interface Props {
  value: number;
}

export default function LectureRegistrationComponent({ value }: Props) {
  const {
    register,
    handleSubmit,
    formState,
    setValue,
    watch,
  } = useForm<IForm>();
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const errorName = formState.errors.name?.message;
  const errorPhone = formState.errors.phone?.message;
  const errorCompany = formState.errors.company?.message;
  const errorPosition = formState.errors.position?.message;
  const errorEmail = formState.errors.email?.message;

  const phoneValue = watch("phone");

  const onSubmit: SubmitHandler<IForm> = (data) => {
    console.log(data);
    setIsSuccessModalOpen(true);
  };

  return (
    <>
      <RegModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      >
        <h3>Запрос отправлен</h3>
      </RegModal>

      <div className="mt-12 tablet:mt-16 desctop:mt-0">
        <h2 className="my-6 desctop:my-0 text-center desctop:w-70 mx-auto">
          Регистрация на лекторий
        </h2>

        <form
          className="tablet:mt-8 mb-45 tablet:mb-162.5 desctop:mb-50 w-full desctop:w-90 p-4 desctop:p-12 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300 inline-flex flex-col justify-start  gap-4 tablet:gap-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col tablet:flex-row desctop:flex-col w-full gap-x-7 gap-y-5">
            <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
              <p>ФИО*</p>
              <input
                type="text"
                className="focus:outline-white focus:outline-1 w-full self-stretch h-9 p-2 bg-gray-950/50 rounded-lg inline-flex justify-start items-center gap-3 placeholder:justify-start placeholder:text-gray-600 text-[8px] tablet:text-[12px] desctop:text-[14px]"
                placeholder="Иванов Иван Иванович"
                {...register("name", {
                  required: "Заполните поле ФИО",
                  minLength: 1,
                })}
              />

              {errorName && <h6 className="text-red-400">{errorName}</h6>}
            </div>

            <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
              <p>Телефон*</p>

              <IMaskInput
                type="tel"
                mask="+{7} (000) 000-00-00"
                value={phoneValue || ""}
                onAccept={(value) =>
                  setValue("phone", value, { shouldValidate: true })
                }
                placeholder="+7 (987) 654-32-10"
                {...register("phone", {
                  required: "Заполните поле Телефон",
                })}
                className="focus:outline-white focus:outline-1 w-full self-stretch h-9 p-2 bg-gray-950/50 rounded-lg inline-flex justify-start items-center gap-3 placeholder:justify-start placeholder:text-gray-600 text-[8px] tablet:text-[12px] desctop:text-[14px]"
              />

              {errorPhone && <h6 className="text-red-400">{errorPhone}</h6>}
            </div>
          </div>

          <div className="flex flex-col tablet:flex-row desctop:flex-col w-full gap-x-7 gap-y-5">
            <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
              <p>Компания*</p>
              <input
                className="focus:outline-white focus:outline-1 w-full self-stretch h-9 p-2 bg-gray-950/50 rounded-lg inline-flex justify-start items-center gap-3 placeholder:justify-start placeholder:text-gray-600 text-[8px] tablet:text-[12px] desctop:text-[14px]"
                placeholder="Название компании"
                {...register("company", {
                  required: "Заполните поле Компания",
                  minLength: 1,
                })}
              />

              {errorCompany && <h6 className="text-red-400">{errorCompany}</h6>}
            </div>

            <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
              <p>Должность*</p>
              <input
                className="focus:outline-white focus:outline-1 w-full self-stretch h-9 p-2 bg-gray-950/50 rounded-lg inline-flex justify-start items-center gap-3 placeholder:justify-start placeholder:text-gray-600 text-[8px] tablet:text-[12px] desctop:text-[14px]"
                placeholder="Руководитель отдела..."
                {...register("position", {
                  required: "Заполните поле Должность",
                  minLength: 1,
                })}
              />

              {errorPosition && (
                <h6 className="text-red-400">{errorPosition}</h6>
              )}
            </div>
          </div>

          <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
            <p>Email*</p>
            <input
              type="email"
              className="focus:outline-white focus:outline-1 w-full self-stretch h-9 p-2 bg-gray-950/50 rounded-lg inline-flex justify-start items-center gap-3 placeholder:justify-start placeholder:text-gray-600 text-[8px] tablet:text-[12px] desctop:text-[14px]"
              placeholder="example@company.ru"
              {...register("email", {
                required: "Заполните поле Должность",
                minLength: 1,
              })}
            />

            {errorEmail && <h6 className="text-red-400">{errorEmail}</h6>}
          </div>

          <div className="tablet:w-full self-stretch flex flex-col justify-center items-start gap-2">
            <p>Ваши вопросы к обсуждению</p>
            <textarea
              className="h-21.25 desctop:h-40 focus:outline-white resize-none focus:outline-1 w-full self-stretch p-2 bg-gray-950/50 rounded-lg inline-flex justify-start items-center gap-3 placeholder:justify-start placeholder:text-gray-600 text-[8px] tablet:text-[12px] desctop:text-[14px]"
              placeholder="Какие темы вам особенно интересны?"
              {...register("message")}
            />
          </div>

          <p className="tablet:mb-6 desctop:mb-12">
            Выбрано{" "}
            <strong className="text-sky-300 text-xs font-normal text-[12px] tablet:text-[16px] desctop:text-[18px]">
              {value}
            </strong>{" "}
            лекций
          </p>

          <ButtonBordered
            text="Зарегистрироваться"
            onClick={() => console.log("click")}
          />

          <div className="-mt-5 px-4 self-stretch text-center justify-start">
            <h6 className="text-white/30">
              Нажимая кнопку, вы соглашаетесь с{" "}
              <strong className="text-white/30 text-[8px] tablet:text-[12px] font-normal font-['Montserrat'] underline">
                политикой обработки персональных данных
              </strong>
              .
            </h6>
          </div>
        </form>
      </div>
    </>
  );
}
