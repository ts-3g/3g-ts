import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-4">Polityka Prywatności</h1>
          <p className="text-muted-foreground mb-8">Ostatnia aktualizacja: Styczeń 2025</p>

          <Card className="p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Administrator danych osobowych</h2>
              <p className="text-foreground mb-4">
                Administratorem Twoich danych osobowych jest:
              </p>
              <div className="bg-muted/30 rounded-lg p-6">
                <p className="text-foreground mb-2"><strong>Secure2Me Sp. z o.o.</strong></p>
                <p className="text-foreground mb-2">Adres: ul. Przykładowa 1, 00-000 Warszawa</p>
                <p className="text-foreground mb-2">Email: privacy@secure2me.pl</p>
                <p className="text-foreground mb-2">Telefon: +48 22 000 00 00</p>
                <p className="text-foreground">NIP: 000-000-00-00 | KRS: 0000000000</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Zakres przetwarzanych danych</h2>
              <p className="text-foreground mb-4">
                W ramach platformy Secure2Me C-UAS Compliance przetwarzamy następujące dane osobowe:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Dane identyfikacyjne: imię, nazwisko, adres email</li>
                <li>Dane kontaktowe: numer telefonu (opcjonalnie)</li>
                <li>Dane firmowe: nazwa firmy, stanowisko</li>
                <li>Dane techniczne: adres IP, dane logowania, informacje o przeglądarce</li>
                <li>Dane dotyczące korzystania z platformy: historia szkoleń, certyfikaty, dokumenty</li>
                <li>Dane płatnicze: przetwarzane przez Stripe (nie przechowujemy danych kart płatniczych)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Cele i podstawy prawne przetwarzania</h2>
              
              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.1. Realizacja umowy (Art. 6 ust. 1 lit. b RODO)</h3>
              <p className="text-foreground mb-4">
                Przetwarzamy Twoje dane w celu świadczenia usług platformy C-UAS Compliance, w tym:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Utworzenie i zarządzanie kontem użytkownika</li>
                <li>Generowanie dokumentacji zgodności C-UAS</li>
                <li>Udostępnienie szkoleń e-learningowych</li>
                <li>Wystawianie certyfikatów C-ADO</li>
                <li>Obsługa płatności i fakturowanie</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.2. Zgoda (Art. 6 ust. 1 lit. a RODO)</h3>
              <p className="text-foreground mb-4">
                Na podstawie Twojej zgody przetwarzamy dane w celu:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Komunikacji marketingowej (newsletter, informacje o nowych funkcjach)</li>
                <li>Personalizacji doświadczeń użytkownika</li>
                <li>Analiz statystycznych i ulepszania platformy</li>
              </ul>
              <p className="text-foreground mt-4">
                <strong>Możesz w każdej chwili wycofać zgodę</strong> poprzez ustawienia konta lub kontakt z nami.
              </p>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.3. Obowiązek prawny (Art. 6 ust. 1 lit. c RODO)</h3>
              <p className="text-foreground mb-4">
                Przetwarzamy dane w celu wypełnienia obowiązków wynikających z:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Przepisów podatkowych i rachunkowych</li>
                <li>Wymogów NIS2, ISO 27001:2022, ECSS</li>
                <li>Przepisów o przeciwdziałaniu zagrożeniom BSP (bezzałogowe statki powietrzne)</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mb-3 mt-6">3.4. Prawnie uzasadniony interes (Art. 6 ust. 1 lit. f RODO)</h3>
              <p className="text-foreground mb-4">
                W uzasadnionym interesie przetwarzamy dane w celu:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Zapewnienia bezpieczeństwa platformy i wykrywania nadużyć</li>
                <li>Dochodzenia roszczeń i obrony przed roszczeniami</li>
                <li>Prowadzenia audytów wewnętrznych zgodności</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Okres przechowywania danych</h2>
              <p className="text-foreground mb-4">
                Twoje dane osobowe przechowujemy przez okres:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Dane konta - przez czas trwania umowy + 6 lat (przepisy rachunkowe)</li>
                <li>Dane płatnicze - zgodnie z wymogami Stripe i przepisami podatkowymi</li>
                <li>Certyfikaty i szkolenia - przez 10 lat (wymogi archiwizacyjne)</li>
                <li>Zgody marketingowe - do momentu wycofania zgody</li>
                <li>Logi bezpieczeństwa - 12 miesięcy (wymogi NIS2)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Odbiorcy danych</h2>
              <p className="text-foreground mb-4">
                Twoje dane mogą być przekazywane następującym kategoriom odbiorców:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li><strong>Stripe</strong> - przetwarzanie płatności (USA, adequacy decision)</li>
                <li><strong>Replit</strong> - hosting platformy (USA, adequacy decision)</li>
                <li><strong>Dostawcy usług IT</strong> - utrzymanie infrastruktury</li>
                <li><strong>Organy publiczne</strong> - w zakresie wymaganym prawem (ABW, Policja, BOR)</li>
                <li><strong>Firmy audytorskie</strong> - w ramach certyfikacji ISO 27001</li>
              </ul>
              <p className="text-foreground mt-4">
                Wszystkie podmioty przetwarzające dane działają na podstawie umów powierzenia przetwarzania danych zgodnych z RODO.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Przekazywanie danych poza EOG</h2>
              <p className="text-foreground mb-4">
                Niektóre dane są przekazywane do USA (Stripe, Replit) na podstawie:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Decyzji adequacyjnych Komisji Europejskiej (EU-U.S. Data Privacy Framework)</li>
                <li>Standardowych klauzul umownych UE</li>
                <li>Dodatkowych środków bezpieczeństwa (szyfrowanie, pseudonimizacja)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Twoje prawa (Art. 15-22 RODO)</h2>
              <p className="text-foreground mb-4">
                Przysługują Ci następujące prawa:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li><strong>Prawo dostępu</strong> - możesz uzyskać kopię swoich danych</li>
                <li><strong>Prawo do sprostowania</strong> - możesz poprawić nieprawidłowe dane</li>
                <li><strong>Prawo do usunięcia</strong> ("prawo do bycia zapomnianym")</li>
                <li><strong>Prawo do ograniczenia przetwarzania</strong> - możesz zawiesić przetwarzanie</li>
                <li><strong>Prawo do przenoszenia danych</strong> - otrzymanie danych w formacie JSON/CSV</li>
                <li><strong>Prawo sprzeciwu</strong> - wobec przetwarzania opartego na prawnie uzasadnionym interesie</li>
                <li><strong>Prawo do cofnięcia zgody</strong> - w dowolnym momencie</li>
                <li><strong>Prawo do wniesienia skargi</strong> - do Prezesa UODO</li>
              </ul>
              <p className="text-foreground mt-4">
                Aby skorzystać z praw, skontaktuj się z nami: <a href="mailto:privacy@secure2me.pl" className="text-primary hover:underline">privacy@secure2me.pl</a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Bezpieczeństwo danych</h2>
              <p className="text-foreground mb-4">
                Stosujemy środki techniczne i organizacyjne zgodne z ISO 27001:2022:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-foreground">
                <li>Szyfrowanie danych w tranzycie (TLS 1.3) i spoczynku (AES-256)</li>
                <li>Uwierzytelnianie wieloskładnikowe (MFA)</li>
                <li>Regularne audyty bezpieczeństwa i testy penetracyjne</li>
                <li>Polityki kontroli dostępu i segregacji obowiązków</li>
                <li>Monitoring i logi bezpieczeństwa (SIEM)</li>
                <li>Procedury reagowania na incydenty</li>
                <li>Regularne kopie zapasowe (backup 24h)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Zautomatyzowane podejmowanie decyzji</h2>
              <p className="text-foreground mb-4">
                Platforma nie wykorzystuje profilowania ani zautomatyzowanego podejmowania decyzji wywołujących skutki prawne lub podobnie istotnie wpływających na użytkowników.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">10. Zmiany w polityce prywatności</h2>
              <p className="text-foreground mb-4">
                Zastrzegamy sobie prawo do aktualizacji niniejszej polityki. O istotnych zmianach poinformujemy drogą mailową z 30-dniowym wyprzedzeniem.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">11. Kontakt</h2>
              <div className="bg-muted/30 rounded-lg p-6">
                <p className="text-foreground mb-2"><strong>Inspektor Ochrony Danych (IOD)</strong></p>
                <p className="text-foreground mb-2">Email: iod@secure2me.pl</p>
                <p className="text-foreground mb-2">Telefon: +48 22 000 00 01</p>
                <p className="text-foreground mb-4">Adres: Secure2Me Sp. z o.o., ul. Przykładowa 1, 00-000 Warszawa</p>
                <p className="text-foreground mt-4"><strong>Urząd Ochrony Danych Osobowych</strong></p>
                <p className="text-foreground mb-2">ul. Stawki 2, 00-193 Warszawa</p>
                <p className="text-foreground">Telefon: 22 531 03 00 | www.uodo.gov.pl</p>
              </div>
            </section>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}
