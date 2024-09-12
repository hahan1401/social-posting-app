'use client';

import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export const AddNewButton = () => {
  return (
    <>
      <Modal triggerComponent={<Button>Add connection</Button>} />
    </>
  );
};
