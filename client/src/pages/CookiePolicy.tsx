import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-4">Polityka Cookies</h1>
          <p className="text-muted-foreground mb-8">Ostatnia aktualizacja: Styczeń 2025</p>

          <Card className="p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Czym są pliki cookies?</h2>
              <p className="text-foreground mb-4">
                Pliki cookies to małe pliki tekstowe zapisywane przez przeglądarkę internetową na Twoim urządzeniu (komputer, tablet, smartfon) podczas odwiedzania stron internetowych. Pliki cookies pozwalają na zapamiętanie Twoich preferencji i zapewnienie prawidłowego funkcjonowania platformy Secure2Me C-UAS.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Jakie pliki cookies używamy?</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.1. Pliki cookies niezbędne</h3>
              <p className="text-foreground mb-4">
                Te pliki cookies są konieczne do prawidłowego funkcjonowania platformy i nie mogą być wyłączone:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Sesja użytkownika - utrzymanie zalogowania</li>
                <li>Bezpieczeństwo - ochrona przed atakami CSRF</li>
                <li>Preferencje interfejsu - zapamiętanie trybu jasnego/ciemnego</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.2. Pliki cookies analityczne</h3>
              <p className="text-foreground mb-4">
                Pomagają nam zrozumieć, jak użytkownicy korzystają z platformy, aby ją ulepszać:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Statystyki odwiedzin - liczba użytkowników, najczęściej odwiedzane strony</li>
                <li>Analiza zachowań - czas spędzony na platformie, przepływ użytkowników</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">2.3. Pliki cookies marketingowe</h3>
              <p className="text-foreground mb-4">
                Używane do personalizacji reklam i komunikacji marketingowej (wymagają Twojej zgody):
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Remarketing - wyświetlanie spersonalizowanych reklam</li>
                <li>Śledzenie konwersji - pomiar skuteczności kampanii</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Zarządzanie plikami cookies</h2>
              <p className="text-foreground mb-4">
                Możesz w każdej chwili zmienić swoje preferencje dotyczące plików cookies:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Poprzez ustawienia swojej przeglądarki</li>
                <li>Poprzez panel ustawień cookies na naszej platformie</li>
                <li>Poprzez zarządzanie zgodami w ustawieniach konta</li>
              </ul>
              <p className="text-foreground mt-4">
                <strong>Uwaga:</strong> Wyłączenie plików cookies niezbędnych może uniemożliwić korzystanie z niektórych funkcji platformy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Okres przechowywania</h2>
              <p className="text-foreground mb-4">
                Pliki cookies są przechowywane przez następujące okresy:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Pliki sesyjne - do momentu zamknięcia przeglądarki</li>
                <li>Pliki preferencji - do 12 miesięcy</li>
                <li>Pliki analityczne - do 24 miesięcy</li>
                <li>Pliki marketingowe - do 12 miesięcy</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Cookies stron trzecich</h2>
              <p className="text-foreground mb-4">
                Nasza platforma może wykorzystywać cookies od zaufanych partnerów:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Stripe - przetwarzanie płatności (zgodnie z polityką Stripe)</li>
                <li>Replit - infrastruktura hostingowa</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Twoje prawa</h2>
              <p className="text-foreground mb-4">
                Zgodnie z RODO i ustawą o ochronie danych osobowych, masz prawo do:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Wycofania zgody na pliki cookies w każdej chwili</li>
                <li>Dostępu do informacji o przetwarzanych danych</li>
                <li>Usunięcia danych zebranych przez pliki cookies</li>
                <li>Wniesienia skargi do UODO (Urząd Ochrony Danych Osobowych)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Kontakt</h2>
              <div className="bg-muted/30 rounded-lg p-6">
                <p className="text-foreground mb-2"><strong>Secure2Me Sp. z o.o.</strong></p>
                <p className="text-foreground mb-2">Administrator Danych Osobowych</p>
                <p className="text-foreground mb-2">Email: privacy@secure2me.pl</p>
                <p className="text-foreground mb-2">Adres: ul. Przykładowa 1, 00-000 Warszawa</p>
                <p className="text-foreground">NIP: 000-000-00-00 | KRS: 0000000000</p>
              </div>
            </section>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
