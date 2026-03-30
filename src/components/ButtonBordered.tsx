interface ButtonProps {
    text: string,
    onClick: () => void;
}

export default function ButtonBordered({text, onClick}: ButtonProps) {
  return (
    <button onClick={onClick} className="mb-3 tablet:w-auto w-full px-6 py-3 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex justify-center items-center gap-2.5 hover:shadow-[0px_0px_16px_0px_rgba(114,199,252,0.50)] ">
        <h4>
            {text}
        </h4>
    </button>
  )
}