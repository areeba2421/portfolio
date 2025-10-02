export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="flex justify-center space-x-6">
        <a href="mailto:youremail@gmail.com" className="hover:text-gray-400">
          Email
        </a>
        <a href="https://github.com/yourgithub" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
          GitHub
        </a>
        <a href="https://vercel.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
          Vercel
        </a>
        <a href="https://facebook.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
          Facebook
        </a>
      </div>
      <p className="text-center text-sm mt-3">© 2025 My Portfolio</p>
    </footer>
  );
}
