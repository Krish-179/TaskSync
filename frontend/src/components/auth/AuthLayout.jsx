import AuthSidePanel from "./AuthSidePanel";

export default function AuthLayout({ children, ...props }) {
  return (
    <div className="h-screen lg:grid lg:grid-cols-2 overflow-hidden">
      {/* Left Side */}
      <div className="hidden lg:block h-screen sticky top-0">
        <AuthSidePanel {...props} />
      </div>

      {/* Right Side */}
      <div className="h-screen overflow-y-auto">
        <div className="min-h-screen flex items-center justify-center px-6 py-12">
          {children}
        </div>
      </div>
    </div>
  );
}
