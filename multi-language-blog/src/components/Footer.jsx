
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-950 text-gray-300 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-3">

        <h2 className="text-xl font-semibold text-white">
          Blog Platform
        </h2>

        <p className="text-sm text-gray-400">
          Sharing ideas, stories and knowledge with the world.
        </p>

        <div className="border-t border-gray-700 w-full pt-4 mt-3">
          <p className="text-xs text-center text-gray-500">
            © {currentYear} Blog Platform. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
