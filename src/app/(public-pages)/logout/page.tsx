'use client';

import { logout } from '@/actions';
import { useEffect } from 'react';

const Logout = () => {
  useEffect(() => {
    void logout();
  }, []);
  return <div></div>;
};

export default Logout;
