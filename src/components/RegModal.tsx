import React, { useState } from "react";
import ReactDOM from "react-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function RegModal({ isOpen, onClose, children }: ModalProps) {
  // 30%, что модальное окно с текстом ошибки
  const [num] = useState(() => Math.floor(Math.random() * 2));

  if (num === 1) {
    children = <h3>Ошибка отправки запроса</h3>
  }

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="fixed top-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black/50">
      <div
        className="absolute justify-center items-center p-20 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 backdrop-blur-[5.25px] inline-flex flex-col gap-2"
        onClick={onClose}
      >
        { children }
      </div>
    </div>,
    document.body,
  );
}
