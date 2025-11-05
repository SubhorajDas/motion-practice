export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 mt-20 ">
        
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-xl font-semibold mb-2">Focus</h3>
          <p className="text-sm opacity-60">
            Build better habits, stay consistent.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2 text-sm opacity-80">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Community</a>
          <a href="#">Privacy Policy</a>
        </div>

        {/* Social */}
        <div className="flex flex-col text-sm opacity-80">
          <span className="font-semibold mb-2">Follow</span>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
        </div>

      </div>

      <div className="text-center text-xs opacity-40 mt-10">
        © {new Date().getFullYear()} Focus Inc — All rights reserved
      </div>
    </footer>
  );
}
