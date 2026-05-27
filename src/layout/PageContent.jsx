const PageContent = ({ children }) => {
  return (
    <main className="flex flex-col w-full">
      {children}
    </main>
  );
};

export default PageContent;