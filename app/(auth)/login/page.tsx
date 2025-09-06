import Decoration from "@/components/login/Decoration";
import Footer from "@/components/login/Footer";
import Header from "@/components/login/Header";
import Help from "@/components/login/Help";
import LoginForm from "@/components/login/LoginForm";

export default function pageLogin() {
  return (
    <main className="min-h-screen ">
      <div className="p-4 min-h-screen flex justify-center items-center ">
        <div className="w-full max-w-md space-y-6 ">
          {/* En-tête avec identité gabonaise */}
          <Header />
          {/* Formulaire de connexion */}
          <LoginForm />
          {/* Informations d'aide et contact */}
          <Help />
          {/* Informations sur l'application */}
          <Footer />
        </div>
      </div>
      {/* Élément décoratif - Pattern subtle en arrière-plan */}
      <Decoration />
    </main>
  );
}