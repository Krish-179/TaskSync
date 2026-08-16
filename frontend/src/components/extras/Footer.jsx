import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold">TaskSync</h2>

            <p className="mt-6 text-gray-400 leading-8 max-w-sm">
              The modern freelance marketplace connecting clients with talented
              professionals through secure escrow.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Platform</h3>

            <div className="flex flex-col gap-4">
              <Link
                to="/jobs"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                Browse Jobs
              </Link>

              <Link
                to="/signup/freelancer"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                Become a Freelancer
              </Link>

              {/* Pricing is a section on this page, not a separate route */}
              <a
                href="#pricing"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                Credits
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Company</h3>

            <div className="flex flex-col gap-4">
              {/* TODO: these routes don't exist yet — add About/Contact/Careers
                  pages in Phase 2 and register them in App.jsx */}
              <Link
                to="#"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                About
              </Link>

              <Link
                to="#"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                Contact
              </Link>

              <Link
                to="#"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                Careers
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Legal</h3>

            <div className="flex flex-col gap-4">
              <Link
                to="#"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                Privacy
              </Link>

              <Link
                to="#"
                className="text-gray-400 hover:text-copper hover:translate-x-1 transition-all duration-200"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between">
          <p className="text-gray-500">© 2026 TaskSync. All rights reserved.</p>

          <p className="text-gray-500 mt-4 md:mt-0">
            Designed with ❤️ using React & Django
          </p>
        </div>
      </div>
    </footer>
  );
}
