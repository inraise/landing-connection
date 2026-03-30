interface ProgramProps {
  type: string;
  title: string;
  desc: string;
}

export default function ProgramItem({ type, title, desc }: ProgramProps) {
  return (
    <div className="mb-6 desctop:mb-14">
      <div className="px-2 tablet:px-3 desctop:px-4 py-0.5 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300 inline-flex justify-start items-center gap-2.5">
        <h6>{type}</h6>
      </div>
      <h3 className="mt-2 desctop:mt-4">{title}</h3>
      <p className="mt-2 desctop:mt-4">{desc}</p>
    </div>
  );
}
