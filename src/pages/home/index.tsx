import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="flex flex-col w-full py-4 items-center justify-center">
      <h1 className="mt-11 text-white mb-2 font-bold text-5xl">
        Dev
        <span className="bg-linear-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">
          Link
        </span>
      </h1>

      <p className="py-4 mb-5 text-1xl text-white">
        Seja bem vindo ao Devlink!
      </p>

      <Link
        to="/register"
        className="px-4 py-2 bg-blue-600 rounded-md text-sm md:text-base font-small text-white transition-transform hover:scale-101"
      >
        Crie o seu!
      </Link>
    </div>
  );
}
