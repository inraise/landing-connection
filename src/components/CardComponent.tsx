interface CardProps {
  image: string;
  title: string;
  description: string;
}

export default function CardComponent({
  image,
  title,
  description,
}: CardProps) {
  return (
    <div
      id="card"
      className="hover:shadow-[0px_0px_10px_0px_rgba(114,199,252,0.50)] mt-4 tablet:h-56.75 desctop:h-64 w-full desctop:w-136 p-4 tablet:p-8 desctop:p-12 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex flex-col justify-start items-start gap-2"
    >
      <div className="w-16 h-16 p-2 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 inline-flex justify-start items-start gap-2.5">
        <img className="w-12 h-12" src={image} alt="card_img" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
