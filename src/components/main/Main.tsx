import { useState } from "react";
import ChoiceComponent from "./ChoiceComponent";
import LectureProgramComponent from "./LectureProgramComponent";
import LectureRegistrationComponent from "./LectureRegistrationComponent";
import PartFormatComponent from "./PartFormatComponent";
import TableProgramComponent from "./TableProgramComponent";
import TableRegistrationComponent from "./TableRegistrationComponent";
import TitleComponent from "./TitleComponent";

export default function Main() {
  const [value, setValue] = useState<number>(0);

  return (
    <div className="mt-15 tablet:mt-30 desctop:mt-47.5">
      <TitleComponent />
      <ChoiceComponent />
      <PartFormatComponent />
      <TableProgramComponent />
      <TableRegistrationComponent />
      <div className="desctop:flex desctop:gap-8 mt-30 desctop:mt-60">
        <LectureProgramComponent setValue={setValue} />
        <LectureRegistrationComponent value={value} />
      </div>
    </div>
  );
}
