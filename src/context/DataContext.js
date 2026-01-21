import { createContext, useState } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [mainData, setMainData] = useState('');
  const [contacts, setContacts] = useState('');
  return (
    <DataContext.Provider
      value={{ mainData, setMainData, contacts, setContacts }}
    >
      {children}
    </DataContext.Provider>
  );
};
