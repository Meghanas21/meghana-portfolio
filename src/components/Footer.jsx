function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-8">

        <div className="flex flex-col md:flex-row
                        items-center justify-between gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 Meghana S. All rights reserved.
          </p>

          <p className="text-gray-600 text-sm">
            Built with React & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;