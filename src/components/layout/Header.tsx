const Header = () => {
  return (
    <header className="bg-primary text-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">CMS Calendar</h1>
        <div className="flex items-center gap-4">
          <button className="hover:text-accent-light transition-colors">
            Settings
          </button>
          <button className="hover:text-accent-light transition-colors">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
