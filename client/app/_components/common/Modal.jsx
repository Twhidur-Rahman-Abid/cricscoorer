"use client";
import React from "react";
import * as motion from "motion/react-client";

// size = sm
const Modal = ({ onClose, size = "", children }) => {
  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/10 backdrop-blur-[2px] z-[200]"
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        exit={{ scale: 0, opacity: 0 }}
        className={`bg-[#222B45] fixed top-1/2 left-1/2 -translate-1/2 z-[210] w-fit lg:w-2/5 max-h-[90vh] overflow-auto border border-[#343B4F] ${
          size === "sm" ? "p-4 md:p-5" : "p-6 md:p-10"
        } rounded-[20px]`}
      >
        {children}
      </motion.div>
    </>
  );
};

export default Modal;

export const ModalWithTitle = ({ title, onClose, size, children }) => {
  return (
    <Modal onClose={onClose} size={size}>
      <div className="flex justify-between items-center pb-3 border-b border-[#515C7B]">
        <div></div>
        <p className="text-[32px] font-medium capitalize">{title}</p>
        <svg
          onClick={onClose}
          className="cursor-pointer"
          xmlns="http://www.w3.org/2000/svg"
          width={36}
          height={36}
          viewBox="0 0 36 36"
          fill="none"
        >
          <path
            d="M9.6 28.5L7.5 26.4L15.9 18L7.5 9.6L9.6 7.5L18 15.9L26.4 7.5L28.5 9.6L20.1 18L28.5 26.4L26.4 28.5L18 20.1L9.6 28.5Z"
            fill="white"
          />
        </svg>
      </div>
      {children}
    </Modal>
  );
};
