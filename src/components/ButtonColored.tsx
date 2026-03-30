
interface ButtonProps {
    text: string,
    onClick: () => void;
}

export default function ButtonColored({text, onClick}: ButtonProps) {
  return (
    <button onClick={onClick} className="mb-3 tablet:w-auto w-full px-6 py-3 bg-linear-to-r from-sky-300/80 to-sky-500/80 rounded-lg inline-flex justify-center items-center gap-2.5 hover:shadow-[0px_0px_16px_0px_rgba(114,199,252,0.50)] ">
        <h4>
            {text}
        </h4>
    </button>
  )
}