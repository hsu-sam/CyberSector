// LoginForm.jsx
import { useState } from 'react';
import { useAuth } from '../../Contexts/AuthContext';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = login(email, password);

    if (!success) {
      setError(true);
    } else {
      setError(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-[90%] mx-auto sm:max-w-125 md:max-w-150 lg:w-138.5 bg-spectorly-bg-card rounded-2xl sm:rounded-3xl lg:rounded-4xl p-6 sm:p-8 md:p-10 lg:p-13">
        <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8">
          {/* Error Message - Only show when error is true */}
          {error && (
            <div className="flex gap-2 sm:gap-3 text-[12px] sm:text-[13px] lg:text-[14px] text-spectorly-dark-gray bg-spectorly-bg-error border border-spectorly-error rounded-lg p-2">
              <img
                src="/Frame-5.svg"
                alt=""
                className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
              />
              <p>
                Connexion impossible. Vérifiez vos identifiants et réessayez.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2 sm:gap-3">
            <h1 className="font-bold text-[24px] sm:text-[28px] lg:text-[32px] text-spectorly-dark-gray">
              Bienvenu sur Spectorly!
            </h1>
            <p className="text-[14px] sm:text-[15px] lg:text-base text-spectorly-secondary-gray">
              Vous n&apos;avez pas de compte ?
              <a
                href="#"
                className="text-spectorly-info font-medium hover:underline mx-1"
              >
                Créez votre compte
              </a>
              ou connectez-vous avec votre
              <a
                href="#"
                className="text-spectorly-info font-medium hover:underline mx-1"
              >
                code
              </a>
              entreprise.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-spectorly-dark-gray mb-2"
              >
                Email<span className="text-spectorly-error">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="didi.franck@example.com"
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-[14px] sm:text-base border border-spectorly-border rounded-lg focus:outline-none focus:ring-2 focus:ring-spectorly-info focus:border-transparent bg-white text-spectorly-dark-gray"
                required
              />
            </div>

            {/* Password Input */}
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-spectorly-dark-gray mb-2"
              >
                Mot de passe<span className="text-spectorly-error">*</span>
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="h472by6364_dg77"
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-[14px] sm:text-base border border-spectorly-border rounded-lg focus:outline-none focus:ring-2 focus:ring-spectorly-info focus:border-transparent bg-white text-spectorly-dark-gray"
                required
              />
            </div>

            {/* Privacy Policy */}
            <p className="text-[11px] sm:text-[12px] text-spectorly-secondary-gray mb-4 sm:mb-6 pr-0 sm:pr-8 lg:pr-16">
              En continuant, vous acceptez notre{' '}
              <a href="#" className="text-spectorly-info hover:underline">
                Politique de confidentialité
              </a>{' '}
              ainsi que notre utilisation des{' '}
              <a href="#" className="text-spectorly-info hover:underline">
                Cookies
              </a>
              .
            </p>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full sm:w-auto bg-spectorly-success text-white text-[14px] font-medium py-3 px-6 sm:px-8 lg:px-4 rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              Connexion
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
