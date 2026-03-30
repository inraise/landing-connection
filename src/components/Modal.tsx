import React from "react";

interface ModalProps {
    isOpen: boolean,
    onClose: () => void,
    children: React.ReactNode
}

export default function Modal({ isOpen, onClose, children }: ModalProps)  {
  if (!isOpen) 
    return null;

  return (
    <div className="p-2 bg-linear-to-r from-blue-600/10 to-sky-300/10 rounded-lg outline -outline-offset-1 outline-sky-300/80 backdrop-blur-[5.25px] inline-flex flex-col justify-start items-end gap-2" onClick={onClose}>
        {children}
    </div>
  );
};
