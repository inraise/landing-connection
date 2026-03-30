import type { ReactNode } from "react";

interface FormatProps {
  title: string;
  type: string;
  desc: string;
  points: string[];
  button: ReactNode;
}

export default function FormatComponent({
  title,
  type,
  desc,
  points,
  button,
}: FormatProps) {
  return (
    <div
      data-property-1="Default"
      className="mx-auto tablet:mx-0 mt-8 w-full desctop:w-138 p-4 tablet:p-6 desctop:p-12 pb-1! tablet:pb-2! desctop:pb-8! bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex flex-col justify-start gap-6 overflow-hidden"
    >
      <div className="self-stretch flex flex-col justify-start items-start gap-3">
        <div className="w-16 h-16 p-2 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex justify-start items-start gap-2.5">
          <img className="w-12 h-12" src="../src/assets/meeting_room.png" />
        </div>
        <div className="flex flex-col justify-start items-start gap-2">
          <h3>{title}</h3>
          <p className=" text-sky-300">{type}</p>
        </div>
        <p className="h-9 tablet:h-17 desctop:h-18">{desc}</p>
        <div className="justify-start flex flex-col items-start gap-2 tablet:gap-4">
          <div className="self-stretch inline-flex items-center gap-2.5">
            <div className="justify-center flex items-center w-6 h-6 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-full border border-sky-300/80">
              <img className="w-3 h-2.5" src="../src/assets/check_mark.png" />
            </div>
            <p>{points[0]}</p>
          </div>
          <div className="mt-2 self-stretch inline-flex items-center gap-2.5">
            <div className="justify-center flex items-center w-6 h-6 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-full border border-sky-300/80">
              <img className="w-3 h-2.5" src="../src/assets/check_mark.png" />
            </div>
            <p>{points[1]}</p>
          </div>
          <div className="mt-2 self-stretch inline-flex items-center gap-2.5">
            <div className="justify-center flex items-center w-6 h-6 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-full border border-sky-300/80">
              <img className="w-3 h-2.5" src="../src/assets/check_mark.png" />
            </div>
            <p>{points[2]}</p>
          </div>
          <div className="mt-2 self-stretch inline-flex items-center gap-2.5">
            <div className="justify-center flex items-center w-6 h-6 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-full border border-sky-300/80">
              <img className="w-3 h-2.5" src="../src/assets/check_mark.png" />
            </div>
            <p>{points[3]}</p>
          </div>
        </div>
      </div>
      {button}
    </div>
  );
}
