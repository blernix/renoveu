import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-off-white to-sage-50 px-4 py-8">
      <div className="max-w-2xl mx-auto text-center animate-fade-in">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <Image
              src="/logo.png"
              alt="Renoveu Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Titre */}
        <h1 className="text-4xl md:text-5xl font-bold text-anthracite mb-4">
          Site en cours de création
        </h1>

        {/* Message */}
        <p className="text-lg md:text-xl text-anthracite-600 mb-6">
          Renoveu arrive bientôt avec ses services de dépannage d'électroménager à domicile.
        </p>

        {/* Contact */}
        <div className="inline-block bg-sage/10 border-2 border-sage rounded-lg px-6 py-4 mb-8">
          <p className="text-sm text-anthracite-600 mb-2">Pour nous contacter :</p>
          <a
            href="mailto:contact@renoveu.fr"
            className="text-lg md:text-xl font-semibold text-sage hover:text-sage-700 transition-colors"
          >
            contact@renoveu.fr
          </a>
        </div>

        {/* Footer minimal */}
        <footer className="pt-6 border-t border-sage-200">
          <p className="text-sm text-anthracite-400">
            © {new Date().getFullYear()} Renoveu. Tous droits réservés.
          </p>
        </footer>
      </div>
    </main>
  );
}
