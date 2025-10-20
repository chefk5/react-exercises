'use client';

import { useState } from 'react';
import MyModal from './myModal';

export default function Home() {
  const [open, setOpen] = useState(false);

  const onBtnClick = () => {
    setOpen((prevState) => !prevState);
  };

  return (
    <div className='p-8'>
      <button
        className='bg-blue-600 text-white px-4 py-2 rounded-lg'
        onClick={() => {
          onBtnClick();
          console.log('hey');
        }}
      >
        {open ? 'Close modal' : 'Open Modal'}
      </button>
      <MyModal isOpen={open} onClose={onBtnClick}>
        <MyModal.Header>
          <h1 className='text-2xl font-bold'>This is the modal header</h1>
        </MyModal.Header>
        <MyModal.Body>
          <p className='mt-4'>This is the modal body</p>
        </MyModal.Body>
        <MyModal.Footer>
          <button
            className='bg-red-600 text-white px-4 py-2 rounded-lg mt-4'
            onClick={onBtnClick}
          >
            Close
          </button>
        </MyModal.Footer>
      </MyModal>
    </div>
  );
}
