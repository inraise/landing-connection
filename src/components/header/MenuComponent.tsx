import { useState } from "react";
import Modal from "../Modal.tsx";

export default function Menu() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <img
        onClick={() => setIsModalOpen(true)}
        className="w-6 block tablet:hidden"
        src="../src/assets/menu.png"
        alt="menu_logo"
      />
      <div className="hidden tablet:flex">
        <p>
          <a className="mx-3" href="#about">
            О мероприятии
          </a>
        </p>
        <p>
          <a className="mx-3" href="#formats">
            Форматы
          </a>
        </p>
        <p>
          <a className="mx-3" href="#table">
            Круглый стол
          </a>
        </p>
        <p>
          <a className="mx-3" href="#lecture">
            Лекторий
          </a>
        </p>
      </div>
      <div className="absolute right-4 mt-12">
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <p>
            <a className="mx-3" href="#about">
              О мероприятии
            </a>
          </p>
          <p>
            <a className="mx-3" href="#formats">
              Форматы
            </a>
          </p>
          <p>
            <a className="mx-3" href="#table">
              Круглый стол
            </a>
          </p>
          <p>
            <a className="mx-3" href="#lecture">
              Лекторий
            </a>
          </p>
        </Modal>
      </div>
    </>
  );
}
