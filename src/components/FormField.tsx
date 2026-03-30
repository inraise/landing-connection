
interface FormProps {
    id: string,
    placeholder: string
}

export default function FormField({id, placeholder}: FormProps) {
  return (
    <input id={id} className="w-full self-stretch h-9 p-2 bg-gray-950/50 rounded-lg inline-flex justify-start items-center gap-3 placeholder:justify-start text-gray-600 text-[8px] tablet:text-[12px] desctop:text-[14px]" placeholder={placeholder}/>
  );
}
