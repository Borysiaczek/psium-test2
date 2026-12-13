/* =========================================================
   PSiUM · Test 2 Mastery — Dział I: Przygotowywanie danych (Moduły 1-4)
   ========================================================= */

(function () {
  const modulesPrep = [
    /* =================================================================
       MODUŁ 1: Profilowanie i wizualizacja danych
       ================================================================= */
    {
      id: 'm1-viz',
      number: '01',
      section: 'Dział I · Przygotowywanie danych',
      title: 'Profilowanie i wizualizacja danych',
      readTime: '18 min czytania + Lab',
      lead: 'Zanim wrzucisz jakiekolwiek dane do algorytmu uczenia maszynowego, musisz je poznać. Profilowanie danych to „badanie krwi” zbioru danych: sprawdzamy średnie, rozrzut, skośność, braki oraz rysujemy wykresy, żeby zobaczyć to, czego suche liczby potrafią nie zdradzić.',
      labId: 'lab-viz',
      keywords: ['średnia', 'mediana', 'moda', 'wariancja', 'odchylenie standardowe', 'kwartyle', 'IQR', 'skośność', 'kurtoza', 'histogram', 'wykres pudełkowy', 'boxplot', 'wykres słupkowy', 'wykres rozrzutu', 'scatter', 'mapa ciepła', 'heatmap', 'współrzędne równoległe', 'parallel coordinates', 'Anscombe'],
      toc: [
        { id: 'm1-s1', label: '1. Po co profilować?' },
        { id: 'm1-s2', label: '2. Statystyki opisowe' },
        { id: 'm1-s3', label: '3. 6 wykresów na Test 2' },
        { id: 'm1-s4', label: '4. Laboratorium' },
        { id: 'm1-s5', label: '5. Pułapki kolokwialne' }
      ],
      html: `
        <section class="lesson-section" id="m1-s1">
          <h2>1. Dlaczego nie wolno ufać samym tabelkom i średnim?</h2>
          <p>Wyobraź sobie, że jesteś lekarzem i masz zoperować pacjenta. Nikt przy zdrowych zwojach nie otwiera pacjenta na ślepo — najpierw robi się morfologię, USG i prześwietlenie. W analizie danych tym „badaniem” jest właśnie <strong>profilowanie i eksploracyjna analiza danych (EDA — Exploratory Data Analysis)</strong>.</p>
          <p>Najsłynniejszym dowodem na to, że same statystyki opisowe potrafią kłamać, jest <strong>Kwartet Anscombe’a</strong>: cztery zupełnie różne zbiory punktów (prosta z szumem, idealna parabola, prosta z jednym ekstremalnym punktem, pionowa linia z jednym odskakującym punktem), które mają <em>identyczną</em> średnią X, identyczną średnią Y, identyczną wariancję i identyczną korelację Pearsona (0.816)! Dopiero kiedy narysujesz wykres rozrzutu, widzisz, że trzy z nich w ogóle nie powinny być modelowane prostą regresją liniową.</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Średnia w barze z Jeffem Bezosem</div>
            <p>Wchodzisz do osiedlowego baru, w którym siedzi 9 studentów. Każdy ma na koncie 1 000 zł. Średni majątek w barze to 1 000 zł — uczciwie oddaje rzeczywistość. Nagle do baru wchodzi miliarder z majątkiem 100 miliardów zł. Od tej sekundy <strong>średni</strong> majątek osoby w barze wynosi 10 miliardów zł! Czy każdy student stał się bogaczem? Nie. Ale <strong>mediana</strong> (środkowa wartość po posortowaniu) nadal wynosi 1 000 zł.</p>
            <p>To jest najważniejsza lekcja tego modułu: <strong>średnia i odchylenie standardowe są wrażliwe na wartości odstające (outliery) oraz skośność</strong>, a <strong>mediana i rozstęp ćwiartkowy (IQR) są na nie odporne (robust)</strong>.</p>
          </div>
        </section>

        <section class="lesson-section" id="m1-s2">
          <h2>2. Statystyki opisowe — kompletny arsenał</h2>
          <p>Statystyki opisowe dzielimy na trzy główne rodziny: <strong>miary położenia</strong> (gdzie jest środek danych?), <strong>miary rozproszenia</strong> (jak bardzo dane są rozrzucone?) oraz <strong>miary kształtu rozkładu</strong> (czy rozkład jest krzywy i czy ma grube ogony?).</p>

          <h3>A. Miary położenia (Tendencja centralna i pozycyjne)</h3>
          <ul>
            <li><strong>Średnia arytmetyczna (x̄ lub μ):</strong> suma wszystkich wartości podzielona przez ich liczbę. Świetna dla rozkładów symetrycznych (np. wzrost ludzi), fatalna przy długich ogonach (zarobki, ceny mieszkań).</li>
            <li><strong>Mediana (Me lub Q2):</strong> wartość dokładnie w środku posortowanego ciągu. Dla nieparzystej liczby elementów <em>n</em> to element na pozycji <code>(n+1)/2</code>; dla parzystej <em>n</em> to średnia dwóch środkowych elementów.</li>
            <li><strong>Moda / Dominanta (Mo):</strong> wartość występująca najczęściej. Jako jedyna działa nawet dla danych nominalnych (np. najczęstszy kolor auta to „srebrny”). Rozkład może być jednomodalny, dwumodalny (bimodalny — często oznacza zmieszanie dwóch grup, np. wzrost kobiet i mężczyzn razem!) lub wielomodalny.</li>
            <li><strong>Kwartyle (Q1, Q2, Q3):</strong> dzielą posortowane dane na 4 równe części po 25% obserwacji:
              <ul>
                <li><code>Q1</code> (25. percentyl) — 25% danych jest mniejszych lub równych Q1.</li>
                <li><code>Q2</code> (50. percentyl) — to po prostu Mediana!</li>
                <li><code>Q3</code> (75. percentyl) — 75% danych jest mniejszych lub równych Q3.</li>
              </ul>
            </li>
          </ul>

          <h3>B. Miary rozproszenia (Zmienność)</h3>
          <ul>
            <li><strong>Rozstęp (Range):</strong> <code>max − min</code>. Bardzo kruchy — wystarczy jeden błąd pomiarowy (np. wiek = 999), by rozstęp eksplodował.</li>
            <li><strong>Wariancja (s² dla próby, σ² dla populacji) i Odchylenie standardowe (s, σ):</strong> mierzą przeciętne odchylenie punktów od średniej. Wariancja ma kwadratowe jednostki (np. zł² — trudne do wyobrażenia), więc bierzemy z niej pierwiastek i dostajemy odchylenie standardowe w oryginalnych jednostkach (zł).</li>
            <li><strong>Rozstęp ćwiartkowy (IQR — Interquartile Range):</strong> <code>Q3 − Q1</code>. Obejmuje środkowe 50% danych. Całkowicie ignoruje skrajne 25% z lewej i 25% z prawej strony, dlatego króluje przy skośnych danych i wykrywaniu outlierów.</li>
          </ul>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: Kluczowe wzory statystyki opisowej</div>
            <div class="math-block">
              x̄ = <span class="frac"><span class="num">1</span><span class="den">n</span></span> &sum;<sub>i=1..n</sub> x<sub>i</sub>
              &nbsp;&nbsp;|&nbsp;&nbsp;
              s<sup>2</sup> = <span class="frac"><span class="num">&sum;<sub>i=1..n</sub> (x<sub>i</sub> &minus; x̄)<sup>2</sup></span><span class="den">n &minus; 1</span></span>
              &nbsp;&nbsp;|&nbsp;&nbsp;
              s = &radic;<span style="text-decoration:overline">s<sup>2</sup></span>
              &nbsp;&nbsp;|&nbsp;&nbsp;
              IQR = Q<sub>3</sub> &minus; Q<sub>1</sub>
            </div>
            <p class="math-legend"><strong>Dlaczego w mianowniku wariancji z próby jest <code>n − 1</code> (korekta Bessela)?</strong> Ponieważ używamy średniej z próby <code>x̄</code> zamiast prawdziwej (nieznanej) średniej całej populacji <code>μ</code>. Punkty są średnio bliżej swojej własnej średniej próbkowej niż średniej populacji, więc dzielenie przez <code>n</code> systematycznie zaniżałoby wariancję. Dzielenie przez <code>n − 1</code> daje estymator nieobciążony.</p>
          </div>

          <h3>C. Miary kształtu: Skośność (Skewness) i Kurtoza (Kurtosis)</h3>
          <div class="cards-grid-2">
            <div class="mini-card">
              <h4>Skośność (Asymetria)</h4>
              <p>Mówi, w którą stronę ciągnie się <strong>dłuższy ogon</strong> rozkładu (uwaga: ogon, nie górka!):</p>
              <ul>
                <li><strong>Skośność = 0:</strong> rozkład symetryczny (<code>Średnia ≈ Mediana ≈ Moda</code>).</li>
                <li><strong>Skośność dodatnia (&gt; 0, prawostronna):</strong> długi ogon w prawo (np. zarobki). Typowa kolejność: <code>Moda &lt; Mediana &lt; Średnia</code>.</li>
                <li><strong>Skośność ujemna (&lt; 0, lewostronna):</strong> długi ogon w lewo (np. łatwy egzamin, większość ma 80-100%, pojedyncze osoby 10%). Kolejność: <code>Średnia &lt; Mediana &lt; Moda</code>.</li>
              </ul>
            </div>
            <div class="mini-card">
              <h4>Kurtoza (Spłaszczenie / Ogony)</h4>
              <p>Mierzy „ciężkość ogonów” i obecność outlierów względem rozkładu normalnego (dla którego kurtoza klasyczna = 3, a <em>excess kurtosis</em> = 0):</p>
              <ul>
                <li><strong>Leptokurtyczny (&gt; 0 excess):</strong> wysoki szpic i <strong>grube ogony</strong> (więcej ekstremalnych wartości odstających niż w rozkładzie Gaussa).</li>
                <li><strong>Mezokurtyczny (= 0 excess):</strong> klasyczny rozkład normalny (dzwonowy).</li>
                <li><strong>Platykurtyczny (&lt; 0 excess):</strong> spłaszczony szczyt, cienkie ogony (np. rozkład jednostajny).</li>
              </ul>
            </div>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">🧮 Przykład liczbowy krok po kroku: Zbiór pomiarów czasu odpowiedzi serwera [ms]</div>
            <p>Dane surowe: <code>[40, 10, 25, 20, 15, 30, 20, 120]</code> (n = 8).</p>
            <ol>
              <li><strong>Sortujemy dane:</strong> <code>[10, 15, 20, 20, 25, 30, 40, 120]</code>.</li>
              <li><strong>Średnia:</strong> <code>(10+15+20+20+25+30+40+120) / 8 = 280 / 8 = 35 ms</code>. Zauważ, że aż 6 z 8 pomiarów jest poniżej średniej! Wszystko przez jedno <code>120</code>.</li>
              <li><strong>Mediana (Q2):</strong> średnia 4. i 5. elementu: <code>(20 + 25) / 2 = 22.5 ms</code>.</li>
              <li><strong>Moda:</strong> <code>20 ms</code> (występuje 2 razy).</li>
              <li><strong>Q1 i Q3 (metoda połówek Tukey'a):</strong> dolna połowa <code>[10, 15, 20, 20]</code> &rarr; <code>Q1 = (15+20)/2 = 17.5</code>; górna połowa <code>[25, 30, 40, 120]</code> &rarr; <code>Q3 = (30+40)/2 = 35</code>.</li>
              <li><strong>IQR:</strong> <code>Q3 − Q1 = 35 − 17.5 = 17.5 ms</code>.</li>
              <li><strong>Wniosek:</strong> <code>Średnia (35) &gt; Mediana (22.5) &gt; Moda (20)</code> &rarr; rozkład jest silnie <strong>prawostronnie skośny</strong>.</li>
            </ol>
          </div>
        </section>

        <section class="lesson-section" id="m1-s3">
          <h2>3. Sześć kluczowych wykresów — co pokazują i kiedy którego użyć</h2>
          <p>Na kolokwium bardzo często pojawiają się pytania typu: „Masz dwie zmienne ciągłe i jedną kategoryczną — jaki wykres wybierzesz?” albo „Czym różni się histogram od wykresu słupkowego?”. Rozbijmy każdy z 6 wykresów na czynniki pierwsze.</p>

          <h3>1) Histogram</h3>
          <p>Służy do pokazania <strong>rozkładu jednej zmiennej liczbowej (ciągłej)</strong>. Oś X dzielimy na stykające się przedziały (tzw. <strong>biny / koszyki</strong>), a wysokość słupka oznacza liczebność (lub gęstość) obserwacji w danym przedziale. Słupki <strong>stykają się ze sobą</strong>, bo oś X jest ciągłą osią liczbową.</p>
          <p><strong>Pułapka binów:</strong> za mało binów (np. 3) zamazuje kształt i ukrywa dwumodalność; za dużo binów (np. 100 przy 50 punktach) daje „grzebień” pełen szumu. Dobre reguły startowe to reguła Sturgesa (<code>1 + log₂(n)</code>) albo pierwiastkowa (<code>&radic;n</code>).</p>

          <h3>2) Wykres pudełkowy (Boxplot / Wykres ramka-wąsy)</h3>
          <p>Genialny kompresor informacji o jednej zmiennej ciągłej (lub świetny do porównywania tej samej zmiennej między kilkoma kategoriami, np. pensje w 5 działach firmy). Co dokładnie oznaczają jego elementy?</p>
          <ul>
            <li><strong>Dolna i górna krawędź pudełka:</strong> <code>Q1</code> (25%) i <code>Q3</code> (75%). Wysokość pudełka to dokładnie <code>IQR</code>.</li>
            <li><strong>Gruba linia wewnątrz pudełka:</strong> <strong>Mediana (Q2)</strong> — uwaga, to NIE jest średnia (choć czasem średnią oznacza się osobnym krzyżykiem/kropką).</li>
            <li><strong>Wąsy (Whiskers):</strong> w standardowej konwencji Tukey’a sięgają do najbardziej skrajnych obserwacji mieszczących się w granicach <code>[Q1 − 1.5·IQR, Q3 + 1.5·IQR]</code>. Uwaga: wąs NIE kończy się na sztywnej liczbie <code>Q3 + 1.5·IQR</code>, lecz na <em>ostatnim rzeczywistym punkcie danych</em> wewnątrz tego płotu!</li>
            <li><strong>Kropki poza wąsami:</strong> potencjalne <strong>wartości odstające (outliery)</strong>.</li>
          </ul>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Boxplot vs Histogram</div>
            <p><strong>Histogram</strong> to zdjęcie rentgenowskie rozkładu — widzisz każdy pagórek i dolinę (np. dwie górki w rozkładzie dwumodalnym). <strong>Boxplot</strong> to z kolei zwięzła wizytówka — nie zobaczysz na nim, czy dane mają dwie górki (bimodalność jest ukryta wewnątrz pudełka!), ale za to jednym rzutem oka porównasz 10 grup obok siebie, zobaczysz mediany, rozrzut i wszystkie outliery.</p>
          </div>

          <h3>3) Wykres słupkowy (Bar Chart)</h3>
          <p>Pokazuje wartości (liczebności, sumy, średnie) dla <strong>zmiennych kategorycznych (dyskretnych)</strong>, np. sprzedaż wg kraju, liczba studentów na kierunkach. Słupki mają <strong>wyraźne przerwy między sobą</strong>, kolejność kategorii nominalnych nie ma znaczenia matematycznego (można je posortować malejąco dla czytelności). Zamiana kolejności słupków na wykresie słupkowym jest OK; zamiana kolejności binów na histogramie to przestępstwo przeciw logice!</p>

          <h3>4) Wykres rozrzutu (Scatter Plot)</h3>
          <p>Podstawowe narzędzie do badania zależności między <strong>dwiema zmiennymi liczbowymi (X i Y)</strong>. Każdy punkt to jedna obserwacja. Pozwala natychmiast zobaczyć:</p>
          <ul>
            <li><strong>Kierunek i siłę zależności:</strong> dodatnia (chmura rośnie w prawo), ujemna (opada), brak korelacji.</li>
            <li><strong>Nieliniowość:</strong> np. kształt litery U (parabola), gdzie korelacja Pearsona wyjdzie 0, mimo że zależność jest idealna!</li>
            <li><strong>Klastry i outliery dwuwymiarowe:</strong> punkt może być zupełnie normalny w X i normalny w Y z osobna, ale na wykresie 2D stać daleko od chmury (np. wiek = 19 lat, staż pracy = 18 lat).</li>
          </ul>
          <p>Dodatkowe wymiary możemy zakodować <strong>kolorem</strong> (kategoria), <strong>rozmiarem</strong> kropki (3. zmienna liczbowa &rarr; wtedy to wykres bąbelkowy / bubble chart) lub kształtem.</p>

          <h3>5) Mapa ciepła (Heatmap)</h3>
          <p>Dwuwymiarowa siatka (macierz), w której liczby są zakodowane kolorem. W analizie danych ma dwa główne zastosowania:</p>
          <ul>
            <li><strong>Macierz korelacji (Correlation Matrix Heatmap):</strong> dla <em>p</em> cech liczbowych mamy siatkę <code>p × p</code> z wartościami od −1 do +1. Natychmiast widać współliniowość (np. metraż i liczba pokoi mają korelację 0.92 — ważny sygnał przed regresją wieloraką i selekcją cech!).</li>
            <li><strong>Wizualizacja tabel krzyżowych lub braków danych:</strong> np. dzień tygodnia vs godzina (natężenie ruchu na stronie) albo pokazanie wzorców braków danych (NaN).</li>
          </ul>

          <h3>6) Wykres współrzędnych równoległych (Parallel Coordinates Plot)</h3>
          <p>Jak narysować dane 5-, 10- albo 20-wymiarowe na płaskim ekranie 2D? Wyobraź sobie, że zamiast stawiać osie prostopadle (X i Y pod kątem 90°), ustawiasz wszystkie osie <strong>pionowo obok siebie równolegle</strong>: Oś 1, Oś 2, Oś 3, ..., Oś p! Każda obserwacja (wiersz tabeli) staje się <strong>łamaną linią</strong> przechodzącą przez odpowiednie wartości na kolejnych osiach.</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Wykres współrzędnych równoległych</div>
            <p>Wyobraź sobie bieg z przeszkodami przez 5 bramek. Pierwsza bramka to „Wiek”, druga „Zarobki”, trzecia „Wzrost”, czwarta „Ocena”. Każdy człowiek (obserwacja) biegnie przez wszystkie bramki i zostawia za sobą kolorową nitkę łączącą punkty, w których przeszedł każdą bramkę. Jeśli wszyscy ludzie z grupy „VIP” tworzą wiązkę nitek biegnącą wysoko na zarobkach i nisko na wieku, to od razu widzisz klastry i reguły w wielu wymiarach naraz!</p>
            <p><strong>Ważna wskazówka praktyczna:</strong> Ponieważ różne cechy mają różne skale (wiek 20–60, zarobki 3000–20000), przed narysowaniem (lub na samych osiach) stosuje się <strong>skalowanie Min-Max [0, 1]</strong>. Bardzo ważna jest też kolejność osi (sąsiednie osie najłatwiej porównywać pod kątem krzyżowania linii — krzyżowanie oznacza ujemną korelację, linie równoległe oznaczają korelację dodatnią!).</p>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Wykres</th>
                  <th>Typ i liczba zmiennych</th>
                  <th>Co wykrywa najlepiej?</th>
                  <th>Główne ograniczenie</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Histogram</strong></td>
                  <td>1 zmienna ciągła</td>
                  <td>Kształt rozkładu, skośność, bimodalność</td>
                  <td>Wygląd zależy od szerokości binów; trudny przy wielu grupach naraz</td>
                </tr>
                <tr>
                  <td><strong>Boxplot</strong></td>
                  <td>1 ciągła (+ opcj. kategoria)</td>
                  <td>Medianę, IQR, outliery, szybkie porównanie wielu grup</td>
                  <td>Ukrywa wielomodalność i dokładny kształt wewnątrz pudełka</td>
                </tr>
                <tr>
                  <td><strong>Słupkowy</strong></td>
                  <td>1 kategoryczna + miara</td>
                  <td>Porównanie liczebności/sum kategorii</td>
                  <td>Nie nadaje się do surowych danych ciągłych bez dyskretyzacji</td>
                </tr>
                <tr>
                  <td><strong>Rozrzutu</strong></td>
                  <td>2 ciągłe (+ kolor/rozmiar)</td>
                  <td>Korelację, nieliniowość, klastry 2D, outliery 2D</td>
                  <td>Overplotting (nakładanie kropek) przy milionach wierszy</td>
                </tr>
                <tr>
                  <td><strong>Mapa ciepła</strong></td>
                  <td>Macierz 2D liczb (np. korelacje)</td>
                  <td>Silne korelacje między wszystkimi parami cech naraz</td>
                  <td>Przy 50+ cechach staje się nieczytelną mozaiką</td>
                </tr>
                <tr>
                  <td><strong>Współrzędne równoległe</strong></td>
                  <td>Wiele zmiennych ciągłych (p &ge; 3)</td>
                  <td>Wielowymiarowe klastry, outliery i zależności między sąsiednimi osiami</td>
                  <td>Chaos („spaghetti”) przy zbyt wielu wierszach bez przezroczystości (alpha)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="lesson-section" id="m1-s4">
          <h2>4. Interaktywne Laboratorium: Profilowanie i Wizualizacja</h2>
          <p>Przetestuj w praktyce to, o czym przed chwilą przeczytałeś. Zobacz jak jeden outlier wywraca średnią, jak liczba binów zmienia histogram i jak wygląda jeden zestaw danych na wykresie rozrzutu, mapie ciepła i współrzędnych równoległych.</p>
          <div id="lab-viz"></div>
        </section>

        <section class="lesson-section" id="m1-s5">
          <h2>5. Pułapki kolokwialne i podsumowanie</h2>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Na czym wykładowcy łapią na Test 2?</div>
            <ul>
              <li><strong>Pułapka 1 (Środek Boxplota):</strong> Kreska w środku pudełka to <strong>mediana</strong>, a NIE średnia. Jeśli pudełko ma kreskę blisko Q1 i długi górny wąs, rozkład jest prawostronnie skośny (średnia jest wyżej niż mediana).</li>
              <li><strong>Pułapka 2 (Długość wąsa):</strong> Wąsy na boxplocie kończą się na najdalszej <em>rzeczywistej obserwacji</em> w granicach <code>1.5·IQR</code>, a nie na samej granicy <code>Q3 + 1.5·IQR</code>.</li>
              <li><strong>Pułapka 3 (Histogram vs Słupkowy):</strong> Histogram ma ciągłą oś X podzieloną na przedziały (słupki się stykają), wykres słupkowy ma kategorie (przerwy między słupkami).</li>
              <li><strong>Pułapka 4 (Korelacja = 0):</strong> Zerowa korelacja Pearsona na mapie ciepła NIE oznacza braku zależności — oznacza tylko brak zależności <em>liniowej</em> (np. idealne <code>y = x²</code> na przedziale [-5, 5] ma korelację 0!).</li>
            </ul>
          </div>

          <div class="callout callout-tldr">
            <div class="callout-title">💡 TL;DR na 5.0</div>
            <p>Rozkład skośny? Patrz na <strong>medianę i IQR</strong>. Chcesz zobaczyć wielomodalność? <strong>Histogram</strong>. Porównujesz 6 grup? <strong>Boxplot</strong>. Szukasz współliniowości wszystkich par cech? <strong>Mapa ciepła korelacji</strong>. Masz 6 wymiarów i chcesz zobaczyć wzorce linii? <strong>Współrzędne równoległe</strong>.</p>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 2: Czyszczenie danych
       ================================================================= */
    {
      id: 'm2-clean',
      number: '02',
      section: 'Dział I · Przygotowywanie danych',
      title: 'Czyszczenie danych: braki i outliery',
      readTime: '17 min czytania + Lab',
      lead: '„Garbage in, garbage out” — nawet najlepszy model uczenia maszynowego wypluje bzdury, jeśli nakarmisz go dziurawymi lub skażonymi błędami danymi. Nauczysz się rozróżniać typy braków (MCAR/MAR/MNAR), mądrze je uzupełniać oraz łapać wartości odstające.',
      labId: 'lab-clean',
      keywords: ['czyszczenie', 'braki danych', 'NaN', 'MCAR', 'MAR', 'MNAR', 'imputacja', 'KNN', 'MICE', 'outlier', 'wartości odstające', 'IQR', 'Z-score', 'MAD', 'maskowanie', 'Winsorizing'],
      toc: [
        { id: 'm2-s1', label: '1. Mechanizmy braków (MCAR/MAR/MNAR)' },
        { id: 'm2-s2', label: '2. Metody obsługi braków' },
        { id: 'm2-s3', label: '3. Wykrywanie outlierów' },
        { id: 'm2-s4', label: '4. Laboratorium' },
        { id: 'm2-s5', label: '5. Pułapki kolokwialne' }
      ],
      html: `
        <section class="lesson-section" id="m2-s1">
          <h2>1. Wartości brakujące — najpierw spytaj „DLACZEGO brakuje?”</h2>
          <p>Większość algorytmów ML (np. regresja liniowa, PCA, K-Means, sieci neuronowe) w ogóle nie przyjmie tabeli z wartością <code>NaN / NULL</code>. Zanim jednak automatycznie wpiszesz wszędzie średnią albo skasujesz wiersze, musisz zrozumieć <strong>mechanizm powstawania braku</strong> (klasyfikacja Rubina). Od tego zależy, czy Twoje czyszczenie nie zafałszuje rzeczywistości!</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Trzy powody pustego pola „Waga” w ankiecie</div>
            <ul>
              <li><strong>MCAR (Missing Completely At Random — całkowicie losowo):</strong> Ankieter upuścił kawę na 5 losowych kartek i rozmył pole „Waga”. Prawdopodobieństwo braku nie zależy ani od wagi, ani od niczego innego. Usunięcie tych wierszy NIE wprowadza obciążenia (bias), tracisz tylko trochę danych.</li>
              <li><strong>MAR (Missing At Random — losowo, ale zależnie od INNEJ obserwowanej kolumny):</strong> Kobiety częściej nie podają wagi niż mężczyźni, ale wśród samych kobiet te cięższe nie ukrywają jej bardziej niż lżejsze. Brak zależy od kolumny <code>Płeć</code> (którą mamy w tabeli!). Możesz to dobrze uzupełnić używając kolumny <code>Płeć</code> (np. imputacja warunkowa lub KNN).</li>
              <li><strong>MNAR (Missing Not At Random — nielosowo, brak zależy od samej brakującej wartości):</strong> Osoby ważące powyżej 130 kg wstydzą się i zostawiają puste pole, albo waga łazienkowa ma limit do 120 kg i pokazuje błąd! Jeśli po prostu usuniesz puste wiersze lub wstawisz średnią z pozostałych, poważnie <strong>zaniżysz</strong> prawdziwą średnią wagę! Tutaj sam brak jest ważną informacją (warto dodać flagę <code>czy_brakowało = 1</code>).</li>
            </ul>
          </div>
        </section>

        <section class="lesson-section" id="m2-s2">
          <h2>2. Metody obsługi wartości brakujących</h2>

          <h3>Podejście A: Usuwanie (Deletion)</h3>
          <ul>
            <li><strong>Listwise deletion (usuwanie całych wierszy z jakimkolwiek brakiem):</strong> bezpieczne tylko przy MCAR i małym odsetku braków (np. &lt; 5%). Wada: jeśli w 20 kolumnach masz po 4% losowych braków, możesz stracić ponad połowę tabeli!</li>
            <li><strong>Usuwanie kolumny (cechy):</strong> sensowne, gdy kolumna ma np. &gt; 60–80% braków i nie jest kluczowa biznesowo.</li>
            <li><strong>Pairwise deletion:</strong> przy liczeniu np. macierzy korelacji używasz wszystkich dostępnych par dla danej pary kolumn, zamiast wyrzucać cały wiersz przez brak w trzeciej kolumnie.</li>
          </ul>

          <h3>Podejście B: Imputacja prosta (Jednowymiarowa)</h3>
          <ul>
            <li><strong>Średnia:</strong> szybka dla danych liczbowych o rozkładzie symetrycznym. <em>Wady:</em> sztucznie zmniejsza wariancję (bo wszyscy dostają ten sam środek), zaburza korelacje między kolumnami i jest wrażliwa na outliery.</li>
            <li><strong>Mediana:</strong> znacznie lepsza niż średnia przy danych skośnych lub z outlierami (np. dochody).</li>
            <li><strong>Moda (najczęstsza wartość) lub nowa kategoria <code>"Brak"</code>:</strong> standard dla zmiennych kategorycznych. Wstawienie osobnej kategorii <code>"Unknown"</code> bywa świetne przy MNAR!</li>
            <li><strong>Forward Fill / Backward Fill (LOCF) i interpolacja:</strong> dedykowane wyłącznie do <strong>szeregów czasowych</strong> (np. temperatura z czujnika co minutę — brak o 12:05 uzupełniamy wartością z 12:04 albo średnią między 12:04 i 12:06).</li>
          </ul>

          <h3>Podejście C: Imputacja zaawansowana (Wielowymiarowa) i Flaga braku</h3>
          <ul>
            <li><strong>Imputacja KNN (k-Najbliższych Sąsiadów):</strong> szukamy <em>k</em> najbardziej podobnych wierszy pod względem pozostałych kolumn i bierzemy ich średnią (ważoną odległością). Zachowuje zależności między cechami! (Uwaga: wymaga wcześniejszego przeskalowania cech!).</li>
            <li><strong>Imputacja modelowa / MICE (Iterative Imputer):</strong> każda kolumna z brakami staje się na chwilę zmienną docelową (Y), a pozostałe kolumny przewidują jej brakujące wartości (np. regresją lub lasem losowym) w kilku iteracjach.</li>
            <li><strong>Missing Indicator (dodanie binarnej flagi <code>col_is_missing</code>):</strong> super trik praktyczny — zachowuje informację o tym, że wartość była uzupełniana (ratuje sytuacje MNAR).</li>
          </ul>
        </section>

        <section class="lesson-section" id="m2-s3">
          <h2>3. Wykrywanie wartości odstających (Outlierów)</h2>
          <p><strong>Outlier</strong> to obserwacja, która wyraźnie odstaje od reszty zbioru. Uwaga: nie każdy outlier to błąd! Wiek = 250 lat albo wzrost = -10 cm to błąd zapisu (do poprawy/usunięcia). Ale transakcja kartą na 40 000 zł o 3 w nocy w innym kraju to też outlier — i właśnie na jego wykryciu polega system antyfraudowy banku!</p>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: 3 klasyczne metody jednowymiarowe</div>
            <p><strong>1. Metoda rozstępu ćwiartkowego (Reguła Tukey’a / IQR):</strong> odporna na skrajności i nienormalne rozkłady.</p>
            <div class="math-block">
              Dolny płot = Q<sub>1</sub> &minus; 1.5 &middot; IQR
              &nbsp;&nbsp;|&nbsp;&nbsp;
              Górny płot = Q<sub>3</sub> + 1.5 &middot; IQR
            </div>
            <p>Wszystko poniżej dolnego lub powyżej górnego płotu to <em>łagodny outlier</em>. Czasem dla ekstremalnych outlierów stosuje się mnożnik <code>3.0 · IQR</code>.</p>

            <p style="margin-top:12px;"><strong>2. Metoda Z-score (Standaryzacja):</strong> zakłada w przybliżeniu rozkład normalny (symetryczny).</p>
            <div class="math-block">
              z<sub>i</sub> = <span class="frac"><span class="num">x<sub>i</sub> &minus; x̄</span><span class="den">s</span></span>
              &nbsp;&nbsp;&rarr;&nbsp;&nbsp;
              Outlier, gdy |z<sub>i</sub>| &gt; 3 (czasem &gt; 2.5)
            </div>

            <p style="margin-top:12px;"><strong>3. Zmodyfikowany Z-score oparty na MAD (Median Absolute Deviation):</strong> najbezpieczniejsza wersja Z-score dla brudnych danych!</p>
            <div class="math-block">
              MAD = median(|x<sub>i</sub> &minus; median(x)|)
              &nbsp;&nbsp;|&nbsp;&nbsp;
              M<sub>i</sub> = <span class="frac"><span class="num">0.6745 &middot; (x<sub>i</sub> &minus; median(x))</span><span class="den">MAD</span></span>
              &nbsp;&nbsp;&rarr;&nbsp;&nbsp;
              Outlier, gdy |M<sub>i</sub>| &gt; 3.5
            </div>
          </div>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Efekt maskowania w Z-score (dlaczego Z-score bywa ślepy!)</div>
            <p>Wyobraź sobie 10 osób z pensją ok. 5 000 zł i jedną osobę z błędem wpisu: <strong>5 000 000 zł</strong>. Co robi klasyczny Z-score? Liczy średnią (ponad 450 tys.!) i odchylenie standardowe (ponad 1,5 mln!). Kiedy potem dzieli odchylenie tego miliardowego błędu przez 1,5 mln, dostaje <code>z ≈ 3.01</code> — ledwo na granicy! A jeśli w danych były dwa takie błędy, ich ogromna wartość tak bardzo napompowała odchylenie standardowe <code>s</code>, że żaden z nich nie przekroczył <code>|z| &gt; 3</code>! To się nazywa <strong>efekt maskowania (masking effect)</strong>.</p>
            <p>Metody <strong>IQR</strong> i <strong>MAD</strong> używają mediany zamiast średniej, więc jeden czy dwa ekstremalne błędy w ogóle nie psują progu detekcji!</p>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">🧮 Przykład liczbowy: Złap outliera metodą IQR i Z-score</div>
            <p>Mamy zbiór ocen czasu ładowania strony (w sekundach): <code>[1.2, 1.4, 1.5, 1.6, 1.8, 1.9, 2.1, 8.5]</code>.</p>
            <ul>
              <li><strong>IQR:</strong> <code>Q1 = (1.4+1.5)/2 = 1.45</code>, <code>Q3 = (1.9+2.1)/2 = 2.0</code> &rarr; <code>IQR = 2.0 − 1.45 = 0.55</code>.
                Górny płot = <code>2.0 + 1.5 · 0.55 = 2.0 + 0.825 = 2.825</code>.
                Wartość <code>8.5 &gt; 2.825</code> &rarr; <strong>wyraźny outlier!</strong></li>
              <li><strong>Z-score:</strong> średnia <code>x̄ = 2.5</code>, odchylenie z próby <code>s ≈ 2.44</code>.
                Dla <code>8.5</code>: <code>z = (8.5 − 2.5) / 2.44 = 2.46</code>.
                Przy progu <code>|z| &gt; 3</code> metoda Z-score <strong>przegapiła</strong> ewidentny outlier <code>8.5</code> właśnie przez efekt maskowania (jedno 8.5 podbiło <code>s</code> z ~0.3 do 2.44)!</li>
            </ul>
          </div>

          <h3>Co zrobić, gdy już wykryjesz outliera?</h3>
          <ul>
            <li><strong>Usunąć wiersz:</strong> tylko gdy masz pewność, że to błąd pomiaru/zapisu (np. ujemny wiek) i nie interesują Cię zdarzenia ekstremalne.</li>
            <li><strong>Winsorizing (Capping / Przycinanie):</strong> zamiast usuwać obserwację, przycinasz ją do bezpiecznego progu (np. wartości powyżej 99. percentyla zamieniasz na wartość 99. percentyla albo górnego płotu IQR). Zachowujesz fakt, że wartość była „bardzo wysoka”, nie niszcząc średnich.</li>
            <li><strong>Transformacja logarytmiczna (<code>log(1 + x)</code>):</strong> idealna przy silnie skośnych dodatnich danych (ceny, zarobki, liczba kliknięć) — „ściska” prawy ogon i zbliża rozkład do normalnego.</li>
            <li><strong>Użycie algorytmów odpornych:</strong> np. drzewa decyzyjne / lasy losowe / mediana / RobustScaler znacznie lepiej znoszą outliery niż regresja liniowa czy K-Means.</li>
          </ul>
          <p><em>Uwaga:</em> Powyższe metody (IQR, Z-score) sprawdzają pojedynczą kolumnę naraz (outliery jednowymiarowe). Do <strong>outlierów wielowymiarowych</strong> służą osobne algorytmy, których nauczysz się w Modułach 7 i 8: <strong>LOF</strong> oraz <strong>Isolation Forest</strong>!</p>
        </section>

        <section class="lesson-section" id="m2-s4">
          <h2>4. Interaktywne Laboratorium: Imputacja i Detekcja Outlierów</h2>
          <p>Zobacz na żywo, jak wybór metody imputacji (Średnia vs Mediana vs KNN) zmienia statystyki tabeli z brakami oraz jak reguła IQR radzi sobie z efektem maskowania tam, gdzie Z-score zawodzi.</p>
          <div id="lab-clean"></div>
        </section>

        <section class="lesson-section" id="m2-s5">
          <h2>5. Pułapki kolokwialne</h2>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Uważaj na testach!</div>
            <ul>
              <li><strong>Data Leakage przy imputacji:</strong> Nigdy nie licz średniej ani mediany do imputacji na <em>całym</em> zbiorze przed podziałem na treningowy i testowy! Zawsze uczysz imputer (<code>fit</code>) tylko na zbiorze treningowym, a potem robisz <code>transform</code> na treningowym i testowym.</li>
              <li><strong>Kiedy Z-score kłamie:</strong> Jeśli rozkład jest mocno skośny lub ma kilka ekstremalnych błędów, <code>|z| &gt; 3</code> nie zadziała przez efekt maskowania oraz dlatego, że reguła „3 sigma” zakłada rozkład normalny.</li>
              <li><strong>MNAR + usunięcie wierszy:</strong> Usunięcie braków MNAR zawsze obciąża wnioski (np. zaniża średnią chorobowość, jeśli chorzy nie przychodzili na badania).</li>
            </ul>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 3: Przekształcanie danych
       ================================================================= */
    {
      id: 'm3-transform',
      number: '03',
      section: 'Dział I · Przygotowywanie danych',
      title: 'Przekształcanie danych: kodowanie, skalowanie i dyskretyzacja',
      readTime: '18 min czytania + Lab',
      lead: 'Komputery nie rozumieją słowa „Czerwony” i głupieją, gdy jedna kolumna ma wartości od 0 do 1, a druga od 10 000 do 500 000. W tym module opanujesz zamianę słów na liczby, wyrównywanie skali cech oraz cięcie zmiennych ciągłych na koszyki.',
      labId: 'lab-transform',
      keywords: ['kodowanie', 'One-Hot Encoding', 'Label Encoding', 'Ordinal Encoding', 'Target Encoding', 'dummy variable trap', 'skalowanie', 'Min-Max', 'normalizacja', 'Z-score', 'standaryzacja', 'RobustScaler', 'dyskretyzacja', 'binning', 'equal-width', 'equal-frequency', 'data leakage'],
      toc: [
        { id: 'm3-s1', label: '1. Kodowanie zmiennych kategorycznych' },
        { id: 'm3-s2', label: '2. Skalowanie (Min-Max vs Z-score)' },
        { id: 'm3-s3', label: '3. Dyskretyzacja danych' },
        { id: 'm3-s4', label: '4. Laboratorium' },
        { id: 'm3-s5', label: '5. Pułapki kolokwialne' }
      ],
      html: `
        <section class="lesson-section" id="m3-s1">
          <h2>1. Kodowanie zmiennych kategorycznych (Tekst &rarr; Liczby)</h2>
          <p>Zanim zakodujesz kolumnę tekstową, musisz odpowiedzieć na jedno pytanie: <strong>czy te kategorie mają naturalny porządek?</strong></p>
          <ul>
            <li><strong>Zmienne nominalne (bez porządku):</strong> <code>Miasto: {Warszawa, Kraków, Gdańsk}</code>, <code>Kolor: {Czerwony, Zielony, Niebieski}</code>. Żadne miasto nie jest „większe” ani „lepsze” od drugiego.</li>
            <li><strong>Zmienne porządkowe (ordinal — z porządkiem):</strong> <code>Rozmiar: {S, M, L, XL}</code>, <code>Wykształcenie: {Podstawowe, Średnie, Wyższe}</code>. Tu kolejność ma sens matematyczny!</li>
          </ul>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Dlaczego NIE wolno użyć Label Encoding dla miast?</div>
            <p>Jeśli zrobisz zwykłe Label Encoding: <code>Warszawa = 1</code>, <code>Kraków = 2</code>, <code>Gdańsk = 3</code> i wrzucisz to do regresji liniowej lub K-Means, to matematyka modelu pomyśli, że <code>Gdańsk &gt; Warszawa</code>, a co gorsza: że <code>(Warszawa + Gdańsk) / 2 = Kraków</code>! To kompletny absurd.</p>
            <p>Dlatego dla zmiennych <strong>nominalnych</strong> używamy <strong>One-Hot Encoding</strong>: robimy osobne kolumny z przełącznikami 0/1: <code>czy_Warszawa</code>, <code>czy_Kraków</code>, <code>czy_Gdańsk</code>. Teraz każde miasto jest dokładnie tak samo daleko od każdego innego!</p>
          </div>

          <h3>Przegląd metod kodowania</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Metoda</th>
                  <th>Jak działa?</th>
                  <th>Kiedy stosować?</th>
                  <th>Pułapka / Wada</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Ordinal / Label Encoding</strong></td>
                  <td>Przypisuje liczby całkowite <code>0, 1, 2...</code></td>
                  <td>Wyłącznie dla zmiennych <strong>porządkowych</strong> (z jawną kolejnością: S=0, M=1, L=2) lub etykiet klasy <em>y</em>.</td>
                  <td>Wprowadza sztuczny porządek dla zmiennych nominalnych!</td>
                </tr>
                <tr>
                  <td><strong>One-Hot Encoding (OHE)</strong></td>
                  <td>Tworzy <em>k</em> kolumn binarnych (0/1) dla <em>k</em> kategorii.</td>
                  <td>Standard dla zmiennych <strong>nominalnych</strong> o małej liczbie kategorii (np. &lt; 15).</td>
                  <td><strong>Klątwa wymiarowości</strong> przy 500 kodach pocztowych; <strong>Dummy Variable Trap</strong> w regresji liniowej (rozwiązanie: <code>drop_first=True</code>, czyli <em>k−1</em> kolumn!).</td>
                </tr>
                <tr>
                  <td><strong>Frequency / Count Encoding</strong></td>
                  <td>Zastępuje kategorię liczbą (lub % ) jej wystąpień w zbiorze.</td>
                  <td>Gdy mamy bardzo dużo kategorii (high cardinality) i liczy się popularność.</td>
                  <td>Różne kategorie o tej samej częstości dostają tę samą liczbę (kolizja).</td>
                </tr>
                <tr>
                  <td><strong>Target Encoding</strong></td>
                  <td>Zastępuje kategorię średnią wartością zmiennej celu <em>y</em> w tej kategorii.</td>
                  <td>High cardinality (np. 1000 modeli aut) w modelach nadzorowanych.</td>
                  <td>Ogromne ryzyko <strong>przeuczenia (overfitting)</strong> i data leakage — wymaga wygładzania (smoothing) i liczenia out-of-fold!</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>Co to jest Dummy Variable Trap (Pułapka zmiennej fikcyjnej)?</strong> Jeśli po One-Hot Encoding zostawisz wszystkie 3 kolumny (<code>czy_Waw</code>, <code>czy_Krk</code>, <code>czy_Gda</code>), to dla każdego wiersza ich suma zawsze wynosi <code>1</code>. Czyli <code>czy_Gda = 1 − czy_Waw − czy_Krk</code>! To tworzy <strong>idealną współliniowość</strong> (multicollinearity), przez co klasyczna regresja wieloraka (OLS) nie potrafi odwrócić macierzy. Rozwiązanie: wyrzucamy jedną z kolumn (kategorię bazową) &rarr; zostają <code>k − 1</code> kolumny.</p>
        </section>

        <section class="lesson-section" id="m3-s2">
          <h2>2. Skalowanie cech liczbowych: Min-Max vs Z-score (Standaryzacja)</h2>
          <p>Wyobraź sobie, że robisz grupowanie klientów (K-Means) lub LOF na dwóch kolumnach: <code>Wiek</code> (od 20 do 60 lat) oraz <code>Zarobki</code> (od 3 000 do 25 000 zł). Różnica wieku o 10 lat daje do wzoru na odległość <code>10² = 100</code>. Różnica zarobków o 2 000 zł daje <code>2000² = 4 000 000</code>! Bez skalowania algorytm całkowicie zignoruje wiek i będzie patrzył wyłącznie na zarobki.</p>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: Wzory skalowania</div>
            <p><strong>1. Skalowanie Min-Max (Normalizacja do [0, 1]):</strong></p>
            <div class="math-block">
              x' = <span class="frac"><span class="num">x &minus; x<sub>min</sub></span><span class="den">x<sub>max</sub> &minus; x<sub>min</sub></span></span>
              &nbsp;&nbsp;(albo do zakresu [a, b]: &nbsp; a + x' &middot; (b &minus; a))
            </div>
            <p><strong>2. Standaryzacja Z-score:</strong> przekształca dane tak, by miały średnią <code>0</code> i odchylenie standardowe <code>1</code> (uwaga: NIE zmienia kształtu rozkładu na normalny! Rozkład skośny pozostaje skośny, zmieniają się tylko środek i skala).</p>
            <div class="math-block">
              z = <span class="frac"><span class="num">x &minus; x̄</span><span class="den">s</span></span>
            </div>
            <p><strong>3. RobustScaler (odporny na outliery):</strong> zamiast średniej i odchylenia używa mediany i IQR!</p>
            <div class="math-block">
              x<sub>robust</sub> = <span class="frac"><span class="num">x &minus; Mediana</span><span class="den">IQR</span></span>
            </div>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">🧮 Przykład liczbowy: Zobacz dramatyczną różnicę, gdy pojawi się outlier</div>
            <p>Mamy dane <code>[10, 20, 30, 40]</code>. Tutaj: <code>min=10, max=40, x̄=25, s≈12.91</code>.</p>
            <ul>
              <li><strong>Min-Max:</strong> <code>10 &rarr; 0.00</code>, <code>20 &rarr; 0.33</code>, <code>30 &rarr; 0.67</code>, <code>40 &rarr; 1.00</code>. Pięknie rozłożone!</li>
              <li><strong>Z-score:</strong> <code>10 &rarr; -1.16</code>, <code>20 &rarr; -0.39</code>, <code>30 &rarr; +0.39</code>, <code>40 &rarr; +1.16</code>.</li>
            </ul>
            <p>Teraz dołóżmy jednego outliera: <code>[10, 20, 30, 40, 1000]</code>!</p>
            <ul>
              <li><strong>Min-Max:</strong> <code>min=10, max=1000</code>. Zobacz co się stało ze zwykłymi danymi: <code>10 &rarr; 0.000</code>, <code>20 &rarr; 0.010</code>, <code>30 &rarr; 0.020</code>, <code>40 &rarr; 0.030</code>, <code>1000 &rarr; 1.000</code>! <strong>Min-Max zmiażdżył wszystkie normalne dane w wąski pasek [0, 0.03]!</strong></li>
              <li><strong>Z-score:</strong> <code>x̄=220, s≈436</code>. Normalne dane też się ścisną (od <code>-0.48</code> do <code>-0.41</code>), choć mniej agresywnie niż przy sztywnym <code>[0,1]</code> — najlepiej w tej sytuacji radzi sobie <strong>RobustScaler</strong> (mediana=30, IQR=20: normalne punkty lądują w <code>[-1, +0.5]</code>!).</li>
            </ul>
          </div>

          <h3>Które algorytmy WYMAGAJĄ skalowania, a które mają je gdzieś?</h3>
          <div class="cards-grid-2">
            <div class="mini-card">
              <h4>✅ Wymagają skalowania</h4>
              <p>Wszystko, co liczy <strong>odległości</strong>, <strong>wariancję</strong> lub używa <strong>spadku gradientu / regularyzacji</strong>:</p>
              <ul>
                <li>K-Means, DBSCAN, Grupowanie hierarchiczne</li>
                <li>KNN, LOF (Local Outlier Factor)</li>
                <li>PCA (bez standaryzacji zmienna o dużych jednostkach zdominuje 1. składową!)</li>
                <li>Regresja Ridge / Lasso, SVM, Sieci neuronowe</li>
              </ul>
            </div>
            <div class="mini-card">
              <h4>❌ Nie wymagają skalowania</h4>
              <p>Algorytmy podejmujące decyzje przez podziały progowe lub niezależne współczynniki:</p>
              <ul>
                <li>Drzewa decyzyjne, Lasy losowe (Random Forest), XGBoost / LightGBM</li>
                <li><strong>Isolation Forest</strong> (kolejne podziały progowe pojedynczej cechy są niezmiennicze na skalę!)</li>
                <li>Naiwny Bayes, Reguły asocjacyjne</li>
                <li>Zwykła regresja liniowa (OLS) — skalowanie zmienia wartości <code>β</code>, ale prognozy <code>ŷ</code> i <code>R²</code> zostają identyczne!</li>
              </ul>
            </div>
          </div>
        </section>

        <section class="lesson-section" id="m3-s3">
          <h2>3. Dyskretyzacja danych (Binning: Liczby ciągłe &rarr; Przedziały)</h2>
          <p>Czasem chcemy zamienić zmienną ciągłą na kategorie (koszyki/przedziały). Po co? Na przykład algorytm <strong>reguł asocjacyjnych (Apriori)</strong> w ogóle nie działa na surowych liczbach typu <code>wiek = 23.4</code> — wymaga kategorii typu <code>wiek = [18-25]</code>! Dyskretyzacja pomaga też wyłapać nieliniowe zależności (np. bardzo młodzi i bardzo starzy kierowcy powodują więcej wypadków niż 40-latkowie) i osłabia wpływ drobnych błędów pomiarowych.</p>
          <ul>
            <li><strong>Równa szerokość (Equal-Width):</strong> dzielimy zakres <code>[min, max]</code> na <em>k</em> przedziałów o jednakowej długości <code>w = (max − min) / k</code>. <em>Wada:</em> jeśli w danych są outliery lub skośność, jeden przedział będzie miał 95% ludzi, a kilka innych będzie pustych!</li>
            <li><strong>Równa liczebność / Kwantyle (Equal-Frequency / Quantile):</strong> tak dobieramy granice przedziałów, aby w każdym znalazło się <strong>tyle samo obserwacji</strong> (np. po 25% przy 4 koszykach). Odporne na outliery i skośność, choć granice mogą wyglądać dziwnie (np. <code>[18-24], [24-27], [27-68]</code>).</li>
            <li><strong>Dyskretyzacja domenowa (ekspercka):</strong> np. BMI na <code>Niedowaga / Norma / Nadwaga / Otyłość</code> lub wiek na <code>Dziecko / Dorosły / Senior</code>. Najbardziej czytelna biznesowo.</li>
            <li><strong>Dyskretyzacja nadzorowana (np. wg drzewa decyzyjnego / entropii):</strong> dobiera punkty podziału tak, by koszyki jak najlepiej przewidywały klasę docelową Y.</li>
          </ul>
        </section>

        <section class="lesson-section" id="m3-s4">
          <h2>4. Interaktywne Laboratorium: Skalowanie i Dyskretyzacja</h2>
          <p>Wpisz własne liczby albo kliknij przycisk dodania ekstremalnego outliera, aby na własne oczy zobaczyć, jak Min-Max ściska dane, a Z-score zachowuje rozkład. Przełącz na drugą zakładkę, by porównać dyskretyzację Equal-Width vs Equal-Frequency.</p>
          <div id="lab-transform"></div>
        </section>

        <section class="lesson-section" id="m3-s5">
          <h2>5. Pułapki kolokwialne</h2>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Złote reguły przed kolokwium</div>
            <ul>
              <li><strong>Zasada braku Data Leakage:</strong> Parametry <code>min/max</code> (dla Min-Max) oraz <code>x̄/s</code> (dla Z-score) wyznaczamy <strong>WYŁĄCZNIE na zbiorze treningowym</strong> (<code>fit_transform(X_train)</code>), a na zbiorze testowym tylko stosujemy te same liczby (<code>transform(X_test)</code>)!</li>
              <li><strong>Czy Z-score mieści wszystko w [-1, 1]?</strong> NIE! Przy Z-score obserwacje mogą przyjmować dowolne wartości (np. outlier ma Z = +4.5). W przedziale [0, 1] zamyka (na zbiorze treningowym) <strong>Min-Max</strong>.</li>
              <li><strong>Czy standaryzacja zmienia skośność na rozkład normalny?</strong> NIE! Przesuwa tylko średnią na 0 i skaluje odchylenie na 1. Aby zmniejszyć skośność, potrzebujesz transformacji nieliniowej (np. <code>log</code>, Pierwiastek, Box-Cox).</li>
            </ul>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 4: Selekcja cech
       ================================================================= */
    {
      id: 'm4-selection',
      number: '04',
      section: 'Dział I · Przygotowywanie danych',
      title: 'Selekcja cech (Feature Selection)',
      readTime: '17 min czytania + Lab',
      lead: 'Więcej kolumn w tabeli wcale nie znaczy lepiej! Śmieciowe cechy spowalniają trening, wywołują „klątwę wymiarowości” i prowadzą do przeuczenia (overfittingu). Nauczysz się odrzucać zbędny balast metodami filtrującymi, krokowymi (naprzód/wstecz) oraz za pomocą drzew decyzyjnych.',
      labId: 'lab-selection',
      keywords: ['selekcja cech', 'ekstrakcja cech', 'klątwa wymiarowości', 'metody filtrujące', 'filter', 'wrapper', 'embedded', 'selekcja naprzód', 'Forward Selection', 'selekcja wstecz', 'Backward Elimination', 'RFE', 'ważność cech', 'drzewo decyzyjne', 'Gini', 'MDI', 'Permutation Importance', 'Lasso'],
      toc: [
        { id: 'm4-s1', label: '1. Selekcja vs Ekstrakcja' },
        { id: 'm4-s2', label: '2. Metody filtrujące (Filter)' },
        { id: 'm4-s3', label: '3. Selekcja naprzód i wstecz (Wrapper)' },
        { id: 'm4-s4', label: '4. Ważność cech w ML (Drzewa / Embedded)' },
        { id: 'm4-s5', label: '5. Laboratorium' },
        { id: 'm4-s6', label: '6. Pułapki kolokwialne' }
      ],
      html: `
        <section class="lesson-section" id="m4-s1">
          <h2>1. Po co wyrzucać cechy i czym różni się selekcja od ekstrakcji?</h2>
          <p>Wyobraź sobie, że masz przewidzieć cenę mieszkania, ale ktoś wrzucił do tabeli 200 kolumn: oprócz metrażu i dzielnicy jest tam kolor zasłon sąsiada, numer PESEL sprzedawcy i temperatura w Tokio w dniu budowy bloku. Jeśli dasz modelowi za dużo nieistotnych lub skorelowanych cech:</p>
          <ul>
            <li>Model zacznie uczyć się przypadkowego szumu (<strong>przeuczenie / overfitting</strong>) — na treningu będzie miał 99%, na egzaminie (testowym) porażkę.</li>
            <li>Wzrasta koszt obliczeniowy i pamięć.</li>
            <li>W metodach opartych na odległościach (KNN, K-Means, LOF) pojawia się <strong>klątwa wymiarowości</strong>: w bardzo wielu wymiarach odległości między wszystkimi punktami stają się do siebie łudząco podobne i pojęcie „najbliższego sąsiada” traci sens.</li>
          </ul>
          <p><strong>Kluczowe rozróżnienie na test:</strong></p>
          <ul>
            <li><strong>Selekcja cech (Feature Selection):</strong> wybieramy <em>podzbiór oryginalnych kolumn</em> (np. zostawiamy <code>metraż</code> i <code>dzielnica</code>, resztę wyrzucamy). Zachowujemy 100% interpretowalności!</li>
            <li><strong>Ekstrakcja cech (Feature Extraction, np. PCA z Modułu 9):</strong> tworzymy <em>zupełnie nowe, sztuczne zmienne</em> będące kombinacjami starych (np. <code>PC1 = 0.7·metraż + 0.7·liczba_pokoi</code>).</li>
          </ul>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Trzy podejścia do pakowania plecaka w góry</div>
            <ul>
              <li><strong>Metody filtrujące (Filter):</strong> przed wyjazdem patrzysz na każdą rzecz z osobna („czy ma wartość poniżej zera? czy się dubluje?”) i odrzucasz bez przymierzania plecaka. Błyskawiczne, niezależne od tego, jakim modelem ML potem pojedziesz.</li>
              <li><strong>Metody opakowujące (Wrapper — np. Forward / Backward):</strong> zakładasz prawdziwy model ML (plecak), testujesz na walidacji jak dobrze idzie z takim zestawem rzeczy, dokładasz jedną rzecz (Forward) albo wyjmujesz najgorszą (Backward) i znów testujesz. Bardzo dokładne, ale piekielnie wolne!</li>
              <li><strong>Metody wbudowane (Embedded — np. Drzewo decyzyjne, Lasso):</strong> plecak sam podczas marszu wyrzuca rzeczy, których w ogóle nie używa albo którym przypisuje wagę zero.</li>
            </ul>
          </div>
        </section>

        <section class="lesson-section" id="m4-s2">
          <h2>2. Metody filtrujące (Filter Methods)</h2>
          <p>Działają jak szybkie sito na podstawie statystyk — zanim uruchomisz jakikolwiek model docelowy:</p>
          <ul>
            <li><strong>Próg wariancji (Variance Threshold):</strong> usuwamy cechy stałe lub prawie stałe (np. kolumna, gdzie 99.9% wierszy ma wartość 0). Zero zmienności = zero informacji.</li>
            <li><strong>Korelacja ze zmienną celu <em>y</em> i między cechami:</strong>
              <ul>
                <li>Jeśli cecha <code>X₁</code> ma korelację 0.01 z <code>y</code> — podejrzewamy, że jest zbędna (uwaga: mogła być ważna nieliniowo!).</li>
                <li>Jeśli dwie cechy <code>X₁</code> i <code>X₂</code> mają między sobą korelację 0.96 (<strong>redundancja / współliniowość</strong>) — jedną z nich warto usunąć (tę słabiej skorelowaną z <code>y</code>).</li>
              </ul>
            </li>
            <li><strong>Test Chi-kwadrat (&chi;²):</strong> bada niezależność między <strong>kategoryczną</strong> cechą (lub zdyskretyzowaną) a kategorycznym celem <code>y</code>.</li>
            <li><strong>ANOVA F-test:</strong> bada, czy średnie <strong>liczbowej</strong> cechy różnią się istotnie między klasami kategorycznego celu <code>y</code>.</li>
            <li><strong>Informacja wzajemna (Mutual Information — MI):</strong> wywodzi się z teorii informacji (entropii). Jej ogromna przewaga nad korelacją Pearsona: <strong>wykrywa dowolne zależności nieliniowe</strong> (np. <code>y = x²</code>)! MI = 0 dokładnie wtedy, gdy zmienne są niezależne.</li>
          </ul>
        </section>

        <section class="lesson-section" id="m4-s3">
          <h2>3. Metody opakowujące: Selekcja naprzód i wstecz</h2>
          <p>Tutaj używamy konkretnego modelu ML (np. regresji wielorakiej lub lasu losowego) jako „sędziego” i oceniamy kolejne podzbiory cech na zbiorze walidacyjnym (lub metrykami typu AIC / BIC / skorygowane <code>R²_adj</code>). Ponieważ sprawdzenie wszystkich <code>2ᵖ</code> podzbiorów jest niemożliwe nawet dla <em>p = 30</em> (miliard kombinacji!), stosujemy zachłanne algorytmy krokowe:</p>

          <div class="cards-grid-2">
            <div class="mini-card">
              <h4>➡️ Selekcja naprzód (Forward Selection)</h4>
              <ol>
                <li>Startujesz z <strong>pustym</strong> zbiorem cech (tylko wyraz wolny).</li>
                <li>Testujesz po kolei każdą z <em>p</em> cech osobno i dodajesz tę jedną, która najbardziej poprawia wynik modelu (lub ma najmniejsze p-value &lt; progu).</li>
                <li>Z powiększonym zestawem sprawdzasz pozostałe <em>p−1</em> cech i znów dokładamy najlepszą.</li>
                <li>Stop, gdy żadna kolejna cecha nie poprawia już istotnie modelu (lub osiągniesz limit <em>k</em> cech).</li>
              </ol>
              <p><strong>Plus:</strong> świetna, gdy masz dużo kolumn (<code>p</code> jest duże, a szukasz kilku najlepszych) — zaczyna od małych, szybkich modeli.</p>
            </div>
            <div class="mini-card">
              <h4>⬅️ Selekcja wstecz (Backward Elimination)</h4>
              <ol>
                <li>Startujesz z <strong>pełnym</strong> modelem zawierającym WSZYSTKIE <em>p</em> cech.</li>
                <li>Sprawdzasz, która cecha jest najmniej istotna (np. ma największe <code>p-value &gt; 0.05</code> albo jej usunięcie najmniej pogarsza lub wręcz poprawia <code>R²_adj</code>).</li>
                <li>Wyrzucasz ją i trenujesz model na <em>p−1</em> cechach.</li>
                <li>Powtarzasz, aż wszystkie pozostałe cechy są istotne.</li>
              </ol>
              <p><strong>Plus:</strong> widzi od początku interakcje między cechami (np. dwie cechy razem działają super, choć osobno wydają się słabe — Forward mógłby ich nigdy nie wybrać!). <strong>Minus:</strong> nie zadziała, gdy <code>p &gt; n</code> (więcej kolumn niż wierszy).</p>
            </div>
          </div>

          <p><strong>Warianty pokrewne:</strong></p>
          <ul>
            <li><strong>Stepwise Selection (Selekcja krokowa dwukierunkowa):</strong> hybryda Forward i Backward — po każdym dodaniu nowej cechy sprawdza, czy któraś ze starych nie stała się zbędna i można ją wyrzucić.</li>
            <li><strong>RFE (Recursive Feature Elimination):</strong> trenuje model na wszystkich cechach, sprawdza wagi/ważności cech, wyrzuca najsłabszą (lub partię najsłabszych) i powtarza aż zostanie zadana liczba cech.</li>
          </ul>
        </section>

        <section class="lesson-section" id="m4-s4">
          <h2>4. Ocena ważności cech za pomocą ML (Drzewo decyzyjne i spółka)</h2>
          <p>Jak drzewo decyzyjne (albo Las Losowy / XGBoost) ocenia, które cechy są najważniejsze?</p>

          <h3>A. Ważność oparta na spadku nieczystości (MDI — Mean Decrease in Impurity / Gini Importance)</h3>
          <p>Kiedy drzewo decyzyjne rośnie, w każdym węźle szuka cechy i progu, które najlepiej rozdzielają klasy (zmniejszają nieczystość <strong>Giniego</strong> albo <strong>Entropię</strong> w klasyfikacji, lub zmniejszają <strong>MSE</strong> w regresji). Im wyżej w drzewie jest cecha i im więcej próbek przez nią przechodzi z dużym spadkiem nieczystości, tym większą dostaje punktację. Sumujemy te ważone spadki dla każdej cechy i normalizujemy, aby suma wszystkich ważności wynosiła <code>1.0</code> (100%).</p>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: Indeks Giniego i zysk ważności w węźle</div>
            <div class="math-block">
              Gini(t) = 1 &minus; &sum;<sub>c</sub> p<sub>c</sub><sup>2</sup>
              &nbsp;&nbsp;|&nbsp;&nbsp;
              &Delta;I(t) = N<sub>t</sub> &middot; Gini(t) &minus; N<sub>L</sub> &middot; Gini(L) &minus; N<sub>R</sub> &middot; Gini(R)
            </div>
            <p class="math-legend">Gdzie <code>p<sub>c</sub></code> to udział klasy <em>c</em> w węźle <em>t</em>, a <code>N<sub>t</sub>, N<sub>L</sub>, N<sub>R</sub></code> to liczby próbek w węźle rodzica oraz lewym i prawym dziecku. W czystym węźle (100% jednej klasy) <code>Gini = 0</code>.</p>
          </div>

          <h3>B. Permutation Importance (Ważność permutacyjna) — złoty standard diagnostyki!</h3>
          <p>MDI z drzewa ma jedną ukrytą wadę: <strong>faworyzuje cechy ciągłe oraz kategorie o dużej liczbie unikalnych wartości</strong> (bo mają dużo potencjalnych miejsc cięcia i drzewo może na nich przeuczać). Dlatego wynaleziono <em>Permutation Importance</em>, która działa dla <strong>każdego</strong> modelu na zbiorze walidacyjnym:</p>
          <ol>
            <li>Zmierz jakość wytrenowanego modelu (np. dokładność = 92%).</li>
            <li>Weź jedną kolumnę (np. <code>Wiek</code>) i <strong>losowo przemieszaj (zpermutuj) jej wartości</strong> między wierszami — psujesz jej związek z <code>y</code>, zachowując rozkład.</li>
            <li>Zmierz jakość ponownie na tych zepsutych danych. Jeśli dokładność spadła z 92% do 65% — ta cecha była kluczowa! Jeśli została na 92% — cecha jest bezużyteczna (albo jej informacja jest w całości powielona w innej kolumnie).</li>
          </ol>

          <h3>C. Regularyzacja L1 (Lasso) — metoda wbudowana</h3>
          <p>W regresji liniowej lub logistycznej dodanie kary <code>λ · &sum;|β<sub>j</sub>|</code> (norma L1) zmusza model do zerowania współczynników słabych cech (<code>β<sub>j</sub> = 0</code>), automatycznie robiąc selekcję cech podczas uczenia.</p>
        </section>

        <section class="lesson-section" id="m4-s5">
          <h2>5. Interaktywne Laboratorium: Forward / Backward & Ważność Drzewa</h2>
          <p>Przeprowadź krok po kroku selekcję naprzód (Forward) i wstecz (Backward) na zbiorze z dwiema prawdziwymi cechami, jedną redundantną i dwoma śmieciowymi. W drugiej zakładce zobaczysz, jak drzewo decyzyjne rozdziela punkty i wylicza ważność cech.</p>
          <div id="lab-selection"></div>
        </section>

        <section class="lesson-section" id="m4-s6">
          <h2>6. Pułapki kolokwialne</h2>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Na to uważaj na Test 2!</div>
            <ul>
              <li><strong>Filter vs Wrapper — szybkość vs interakcje:</strong> Metody filtrujące są błyskawiczne, ale oceniają cechy osobno (przegapią sytuację, gdy dwie słabe z osobna cechy razem tworzą idealną regułę XOR). Wrappery widzą interakcje i optymalizują konkretny model, ale są bardzo kosztowne obliczeniowo i grożą przeuczeniem przy małym zbiorze.</li>
              <li><strong>Korelacja w selekcji:</strong> Filtr korelacji Pearsona widzi tylko zależności liniowe — nie wyrzucaj cechy bez zastanowienia, jeśli może mieć zależność kwadratową (tu lepsze jest <em>Mutual Information</em>).</li>
              <li><strong>Współliniowość w Permutation Importance / MDI:</strong> Jeśli masz dwie identyczne (lub silnie skorelowane) cechy A i B, to przy permutacji samego A model bez problemu podeprze się B! Spadek jakości będzie mały, co może mylnie zasugerować, że obie cechy są mało ważne (w MDI natomiast ważność podzieli się mniej więcej po połowie między A i B).</li>
            </ul>
          </div>
        </section>
      `
    }
  ];

  window.PSIUM.modules.push(...modulesPrep);
})();
