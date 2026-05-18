import React from 'react';

const PageContent = ({ children }) => {
  return (
    // Flex Layout kullanımı: sütun şeklinde dizilim
    <main className="flex flex-col w-full">
      {children}
    </main>
  );
};

export default PageContent;