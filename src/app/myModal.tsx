`use client`;
import React from 'react';

type Props = {
  isOpen: boolean;
  children: React.ReactNode;
  onClose: () => void;
};

const Header = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>;
};

const Body = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>;
};

const Footer = ({ children }: { children: React.ReactNode }) => {
  return <div>{children} </div>;
};

const MyModal = ({ isOpen, children, onClose }: Props) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={
        'fixed inset-0 flex items-center justify-center bg-black/50 z-50'
      }
    >
      <div className='bg-white rounded-2xl shadow-lg w-96'>{children}</div>
    </div>
  );
};
MyModal.Header = Header;
MyModal.Body = Body;
MyModal.Footer = Footer;

export default MyModal;
