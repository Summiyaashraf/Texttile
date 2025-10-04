import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Logo / Name */}
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-bold mb-2">USA Recycling Textile LLC</h3>
          <p className="text-gray-300">© {new Date().getFullYear()} All rights reserved.</p>
        </div>

        {/* Contact Info */}
        <div className="text-center">
          <p className="text-white font-medium hover:text-blue-300 transition cursor-pointer">info@usarecyclingtextile.com</p>
          <p className="text-white font-medium hover:text-blue-300 transition mt-1 cursor-pointer">+1 234 567 890</p>
        </div>

        {/* Social Media */}
        <div className="flex items-center gap-4">
          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
            <a
              key={index}
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-700 hover:bg-blue-500 p-3 rounded-full transition transform hover:scale-110"
            >
              <Icon size={20} className="text-white" />
            </a>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-blue-800 mt-10"></div>

      {/* Bottom Note */}
      <p className="text-center text-gray-400 text-sm mt-6">
        Made with ❤️ by USA Recycling Textile LLC
      </p>
    </footer>
  );
}
