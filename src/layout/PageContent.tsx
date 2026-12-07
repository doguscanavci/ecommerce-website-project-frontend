import type { ReactNode } from 'react';

interface PageContentProps {
  children: ReactNode; // React'in ekrana çizebileceği her şey: JSX, metin, sayı, null, dizi...
}

const PageContent = ({ children }: PageContentProps) => {
  return (
    <main className="flex flex-col w-full">
      {children}
    </main>
  );
};

export default PageContent;
