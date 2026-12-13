/* =========================================================
   PSiUM · Test 2 Mastery — Dział II i III (Moduły 5-10)
   ========================================================= */

(function () {
  const modulesModels = [
    /* =================================================================
       MODUŁ 5: Regresja wieloraka (Metoda nadzorowana)
       ================================================================= */
    {
      id: 'm5-regression',
      number: '05',
      section: 'Dział II · Metody nadzorowane',
      title: 'Regresja wieloraka (Multiple Linear Regression)',
      readTime: '18 min czytania + Lab',
      lead: 'Jedyna metoda nadzorowana na Test 2. Zamiast przewidywać cenę mieszkania z samego metrażu, łączymy wiele cech naraz: metraż, piętro, odległość od centrum i rok budowy. Poznasz OLS, metryki błędu, R² vs R² skorygowane, testy t/F oraz współliniowość VIF.',
      labId: 'lab-regression',
      keywords: ['regresja wieloraka', 'OLS', 'ceteris paribus', 'SSE', 'MSE', 'RMSE', 'MAE', 'R2', 'R2 skorygowane', 'adjusted R2', 'test t', 'test F', 'p-value', 'homoskedastyczność', 'współliniowość', 'VIF', 'Ridge', 'Lasso'],
      toc: [
        { id: 'm5-s1', label: '1. Model i zasada ceteris paribus' },
        { id: 'm5-s2', label: '2. OLS i metryki jakości (R² vs R²_adj)' },
        { id: 'm5-s3', label: '3. Istotność (test t, F) i założenia (VIF)' },
        { id: 'm5-s4', label: '4. Laboratorium' },
        { id: 'm5-s5', label: '5. Pułapki kolokwialne' }
      ],
      html: `
        <section class="lesson-section" id="m5-s1">
          <h2>1. Od linii prostej do hiperpłaszczyzny: jak działa regresja wieloraka?</h2>
          <p>W regresji prostej mieliśmy jedną zmienną objaśniającą <em>x</em> i szukaliśmy prostej <code>y = β₀ + β₁x</code>. W rzeczywistości niemal żadne zjawisko nie zależy od jednego czynnika. <strong>Regresja wieloraka</strong> pozwala użyć naraz <em>p</em> zmiennych objaśniających (predyktorów) do przewidywania ciągłej zmiennej celu <em>y</em>.</p>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: Równanie regresji wielorakiej</div>
            <div class="math-block">
              y = &beta;<sub>0</sub> + &beta;<sub>1</sub>x<sub>1</sub> + &beta;<sub>2</sub>x<sub>2</sub> + &hellip; + &beta;<sub>p</sub>x<sub>p</sub> + &varepsilon;
            </div>
            <p class="math-legend">
              <code>β₀</code> — wyraz wolny (intercept, wartość y gdy wszystkie x = 0).<br>
              <code>βⱼ</code> — współczynnik regresji przy j-tej cesze (nachylenie wzdłuż osi j).<br>
              <code>ε</code> — składnik losowy / reszta (błąd, którego model nie wyjaśnia: <code>eᵢ = yᵢ − ŷᵢ</code>).
            </p>
          </div>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Magiczne zaklęcie „ceteris paribus”</div>
            <p>Załóżmy, że nasz model przewiduje cenę mieszkania w tys. zł:</p>
            <p><code>Cena = 120 + 11 · Metraż − 15 · Odległość_od_centrum_km</code></p>
            <p>Co znaczy liczba <strong>+11</strong>? „Jeśli metraż wzrośnie o 1 m², cena rośnie średnio o 11 tys. zł — <strong>przy założeniu, że wszystkie pozostałe zmienne w modelu pozostają stałe (ceteris paribus)</strong>”. Czyli porównujemy dwa mieszkania stojące w tej samej odległości od centrum!</p>
            <p>Uwaga na różnicę względem zwykłej korelacji: czasem w surowych danych drogie apartamenty stoją w centrum, ale starsze kamienice w centrum mają mały metraż. Regresja wieloraka potrafi oddzielić wpływ metrażu od wpływu lokalizacji!</p>
          </div>
        </section>

        <section class="lesson-section" id="m5-s2">
          <h2>2. Jak model znajduje współczynniki (OLS) i jak oceniamy jakość?</h2>
          <p>Najpopularniejsza metoda estymacji to <strong>OLS (Ordinary Least Squares — Metoda Najmniejszych Kwadratów)</strong>. Komputer dobiera wektor wag <code>β</code> tak, aby zminimalizować sumę kwadratów reszt (błędów):</p>
          <div class="math-block">
            SSE = &sum;<sub>i=1..n</sub> (y<sub>i</sub> &minus; ŷ<sub>i</sub>)<sup>2</sup> &rarr; min
          </div>
          <p>Dlaczego kwadraty, a nie wartości bezwzględne? Bo funkcja kwadratowa jest gładka i różniczkowalna (istnieje dokładny wzór macierzowy <code>β̂ = (XᵀX)⁻¹Xᵀy</code>), a ponadto duże błędy są karane znacznie mocniej niż małe.</p>

          <h3>Metryki oceny regresji (Obowiązkowe na test!)</h3>
          <ul>
            <li><strong>MAE (Mean Absolute Error):</strong> <code>(1/n) &sum;|yᵢ − ŷᵢ|</code>. Średni błąd bezwzględny w jednostkach <em>y</em> (np. „mylę się średnio o 24 tys. zł”). Odporniejszy na outliery niż RMSE.</li>
            <li><strong>MSE (Mean Squared Error):</strong> <code>(1/n) &sum;(yᵢ − ŷᵢ)²</code>. Jednostki są kwadratowe (np. zł²), trudne w interpretacji, bardzo wrażliwe na duże błędy.</li>
            <li><strong>RMSE (Root Mean Squared Error):</strong> <code>&radic;MSE</code>. Wraca do oryginalnych jednostek (zł), ale mocniej karze za pojedyncze grube pomyłki niż MAE.</li>
            <li><strong>R² (Współczynnik determinacji):</strong> mówi, jaki procent całkowitej zmienności zmiennej <em>y</em> wyjaśnia nasz model (od 0 do 1, czyli 0%–100%).</li>
            <li><strong>R² skorygowane (Adjusted R²):</strong> naprawiona wersja R², która nakłada <strong>karę za każdą dodaną zmienną <em>p</em></strong>.</li>
          </ul>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: R² vs R² skorygowane</div>
            <div class="math-block">
              R<sup>2</sup> = 1 &minus; <span class="frac"><span class="num">SSE</span><span class="den">SST</span></span> = 1 &minus; <span class="frac"><span class="num">&sum;(y<sub>i</sub> &minus; ŷ<sub>i</sub>)<sup>2</sup></span><span class="den">&sum;(y<sub>i</sub> &minus; ȳ)<sup>2</sup></span></span>
              &nbsp;&nbsp;|&nbsp;&nbsp;
              R<sup>2</sup><sub>adj</sub> = 1 &minus; (1 &minus; R<sup>2</sup>) &middot; <span class="frac"><span class="num">n &minus; 1</span><span class="den">n &minus; p &minus; 1</span></span>
            </div>
            <p class="math-legend"><strong>Dlaczego w regresji wielorakiej ZAWSZE patrzymy na R²<sub>adj</sub>?</strong> Zwykłe <code>R²</code> ma fatalną własność: gdy dorzucisz do modelu zupełnie losową kolumnę (np. numer buta dozorcy), zwykłe <code>R²</code> <em>nigdy nie zmaleje</em> — zawsze wzrośnie choćby o 0.0001! Natomiast <code>R²_adj</code> rośnie <strong>tylko wtedy</strong>, gdy nowa cecha poprawia model bardziej, niż wynikałoby to z przypadku. Jeśli dodasz śmieciową cechę, <code>R²_adj</code> <strong>spadnie</strong>!</p>
          </div>
        </section>

        <section class="lesson-section" id="m5-s3">
          <h2>3. Testy statystyczne (t, F), założenia regresji i współliniowość (VIF)</h2>
          <h3>Testy istotności: t-Studenta vs F-Snedecora</h3>
          <ul>
            <li><strong>Globalny test F:</strong> Sprawdza cały model naraz. Hipoteza zerowa H₀: <code>β₁ = β₂ = ... = βₚ = 0</code> (żadna cecha nic nie daje). Małe <code>p-value (&lt; 0.05)</code> &rarr; odrzucamy H₀, przynajmniej jedna zmienna jest użyteczna.</li>
            <li><strong>Indywidualne testy t (dla każdego βⱼ osobno):</strong> H₀: <code>βⱼ = 0</code> (ta konkretna cecha nie ma wpływu, gdy inne są w modelu). Jeśli <code>p-value &lt; 0.05</code>, cecha jest statystycznie istotna. Uwaga: test F może być istotny, a mimo to niektóre lub nawet wszystkie testy t mogą wyjść nieistotne, jeśli cechy są ze sobą <strong>silnie skorelowane (współliniowe)</strong>!</li>
          </ul>

          <h3>Założenia klasycznej regresji liniowej (LINE + brak współliniowości)</h3>
          <ol>
            <li><strong>Liniowość:</strong> zależność między X a Y jest liniowa (sprawdzamy na wykresie reszt vs wartości przewidywane — nie powinno być łuku/paraboli).</li>
            <li><strong>Niezależność błędów:</strong> reszty nie są skorelowane w czasie (ważne przy szeregach czasowych — test Durbina-Watsona).</li>
            <li><strong>Homoskedastyczność (stała wariancja reszt):</strong> rozrzut błędów musi być podobny dla małych i dużych wartości <code>ŷ</code>. Jeśli na wykresie reszt widać „lejek” (rozrzut rośnie wraz z <code>ŷ</code>), mamy <strong>heteroskedastyczność</strong> — wagi są nieobciążone, ale błędy standardowe i p-value są fałszywe!</li>
            <li><strong>Normalność reszt:</strong> błędy <code>ε</code> mają w przybliżeniu rozkład normalny (sprawdzamy histogramem reszt lub wykresem Q-Q; ważne głównie dla przedziałów ufności i małych prób).</li>
            <li><strong>Brak silnej współliniowości (Multicollinearity):</strong> cechy wejściowe X₁, X₂, ... nie mogą być silnie skorelowane ze sobą nawzajem!</li>
          </ol>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Współliniowość i VIF (Variance Inflation Factor)</div>
            <p>Wyobraź sobie, że oceniasz wpływ lewej i prawej nogi biegacza na jego prędkość. Obie nogi robią dokładnie to samo — model głupieje i nie wie, czy sukces przypisać lewej (+1000) a prawej (-995), czy na odwrót (+500 i -495). Przewidywanie <code>ŷ</code> może działać, ale <strong>współczynniki β stają się niestabilne, szalone i mogą zmieniać znak na przeciwny</strong>!</p>
            <p>Mierzymy to wskaźnikiem <strong>VIF</strong> dla każdej cechy <em>j</em>: robimy małą regresję cechy Xⱼ na podstawie wszystkich pozostałych cech X i liczymy <code>VIFⱼ = 1 / (1 − Rⱼ²)</code>.</p>
            <ul>
              <li><code>VIF = 1</code>: zero współliniowości (ideał).</li>
              <li><code>VIF &gt; 5</code> (lub ostrożniej <code>&gt; 10</code>): <strong>alarm!</strong> Silna współliniowość — należy usunąć jedną z redundantnych cech albo użyć regularyzacji <strong>Ridge (L2)</strong> lub <strong>Lasso (L1)</strong>.</li>
            </ul>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">🧮 Przykład liczbowy: R², R² skorygowane i VIF</div>
            <p>Mamy <code>n = 24</code> mieszkania i <code>p = 3</code> cechy. Model osiągnął <code>R² = 0.80</code>.</p>
            <ul>
              <li><code>R²_adj = 1 − (1 − 0.80) · (24 − 1) / (24 − 3 − 1) = 1 − 0.20 · (23 / 20) = 1 − 0.23 = 0.77</code>.</li>
              <li>Teraz dodajemy losową kolumnę „numer piętra sąsiada” (<code>p = 4</code>), a <code>R²</code> ledwo drgnęło do <code>0.802</code>:</li>
              <li><code>R²_adj = 1 − (1 − 0.802) · (23 / 19) = 1 − 0.198 · 1.2105 ≈ 0.760</code>. <strong>Spadło z 0.77 na 0.76</strong> &rarr; wyrzucamy nową cechę!</li>
              <li>A jeśli cecha <code>powierzchnia_użytkowa</code> daje się wyjaśnić z innych cech w <code>Rⱼ² = 0.90</code>: <code>VIF = 1 / (1 − 0.90) = 10</code> &rarr; bardzo silna współliniowość!</li>
            </ul>
          </div>
        </section>

        <section class="lesson-section" id="m5-s4">
          <h2>4. Interaktywne Laboratorium: Regresja Wieloraka, R²_adj i VIF</h2>
          <p>Pobaw się prawdziwym modelem cen mieszkań. Zobacz, co dzieje się ze zwykłym <code>R²</code> oraz <code>R²_adj</code>, gdy dorzucasz cechę-szum, oraz jak eksploduje <code>VIF</code> i psują się wagi <code>β</code>, gdy dodasz cechę silnie współliniową!</p>
          <div id="lab-regression"></div>
        </section>

        <section class="lesson-section" id="m5-s5">
          <h2>5. Pułapki kolokwialne</h2>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Klasyczne pytania pułapki z regresji</div>
            <ul>
              <li><strong>„Który współczynnik β jest najważniejszy?”:</strong> Jeśli cechy mają różne skale (np. metraż w m² vs odległość w km), NIE wolno porównywać wielkości surowych <code>|βⱼ|</code>! Aby porównać siłę wpływu cech między sobą, musisz najpierw <strong>ustandaryzować</strong> wszystkie zmienne (standaryzowane współczynniki beta).</li>
              <li><strong>Ekstrapolacja:</strong> Model wyuczony na mieszkaniach 25–120 m² może przewidzieć ujemną cenę dla garażu 5 m² lub absurdalną dla zamku 2000 m².</li>
              <li><strong>Współliniowość vs outliery:</strong> Współliniowość psuje stabilność wag <code>β</code> i p-value, ale nie musi psuć prognoz na podobnych danych; natomiast outliery w X (punkty dźwigniowe / leverage) potrafią pociągnąć całą płaszczyznę regresji za sobą!</li>
            </ul>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 6: Grupowanie danych (Clustering)
       ================================================================= */
    {
      id: 'm6-clustering',
      number: '06',
      section: 'Dział III · Metody nienadzorowane',
      title: 'Grupowanie danych (K-Means, Hierarchiczne, DBSCAN)',
      readTime: '20 min czytania + Lab',
      lead: 'W metodach nienadzorowanych nie mamy kolumny odpowiedzi Y — algorytm sam musi odkryć ukrytą strukturę danych i podzielić obiekty na grupy (klastry) tak, aby obiekty w grupie były podobne, a między grupami różne.',
      labId: 'lab-clustering',
      keywords: ['grupowanie', 'clustering', 'K-Means', 'centroid', 'k-means++', 'WCSS', 'metoda łokcia', 'Elbow', 'Silhouette', 'hierarchiczne', 'dendrogram', 'linkage', 'Ward', 'DBSCAN', 'epsilon', 'MinPts', 'core point', 'noise'],
      toc: [
        { id: 'm6-s1', label: '1. K-Means i wybór liczby klastrów' },
        { id: 'm6-s2', label: '2. Grupowanie hierarchiczne i dendrogram' },
        { id: 'm6-s3', label: '3. DBSCAN (gęstościowe)' },
        { id: 'm6-s4', label: '4. Laboratorium' },
        { id: 'm6-s5', label: '5. Porównanie i pułapki' }
      ],
      html: `
        <section class="lesson-section" id="m6-s1">
          <h2>1. Algorytm K-Means (k-średnich)</h2>
          <p>Najpopularniejszy i najszybszy algorytm grupowania podziałowego. Z góry podajesz mu liczbę klastrów <strong>k</strong>, a on szuka <em>k</em> punktów centralnych (<strong>centroidów</strong>).</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Gdzie postawić 3 pizzerie w mieście?</div>
            <ol>
              <li><strong>Inicjalizacja:</strong> Stawiasz 3 ciężarówki z pizzą (centroidy) w losowych punktach miasta (lepiej mądrze rozstrzelonych — to robi algorytm <strong>k-means++</strong>, żeby nie wylądowały obok siebie).</li>
              <li><strong>Krok przypisania:</strong> Każdy mieszkaniec idzie do tej ciężarówki, do której ma najbliżej (odległość euklidesowa).</li>
              <li><strong>Krok aktualizacji:</strong> Każda ciężarówka podjeżdża dokładnie na środek (średnią geometryczną) wszystkich swoich klientów.</li>
              <li><strong>Powtarzaj kroki 2 i 3</strong>, aż ciężarówki przestaną się ruszać (zbieżność).</li>
            </ol>
          </div>

          <h3>Jak dobrać optymalne <em>k</em>?</h3>
          <ul>
            <li><strong>Metoda łokcia (Elbow Method / WCSS / Inertia):</strong> Liczymy sumę kwadratów odległości punktów od ich centroidów: <code>WCSS = &sum; &sum; ||x − μⱼ||²</code>. Im większe <em>k</em>, tym mniejsze WCSS (przy <em>k = n</em> wynosi 0). Rysujemy wykres WCSS(k) i szukamy wyraźnego „zgięcia łokcia”, po którym spadek staje się płaski.</li>
            <li><strong>Współczynnik sylwetkowy (Silhouette Score):</strong> Dla każdego punktu <em>i</em> porównuje spójność z własnym klastrem (<code>a(i)</code> — średnia odległość do punktów we własnym klastrze) i separację od najbliższego sąsiedniego klastra (<code>b(i)</code>):
              <div class="math-block">
                s(i) = <span class="frac"><span class="num">b(i) &minus; a(i)</span><span class="den">max(a(i), b(i))</span></span>
                &nbsp;&nbsp;&isin; [-1, +1]
              </div>
              <code>s ≈ +1</code> oznacza idealnie zwarte i rozdzielone klastry; <code>s ≈ 0</code> to nakładające się klastry; <code>s &lt; 0</code> oznacza, że punkt trafił do złego klastra!
            </li>
          </ul>
          <p><strong>Ograniczenia K-Means:</strong> wymaga podania <em>k</em> z góry, zakłada klastry <strong>kuliste (wypukłe)</strong> i podobnej wielkości, jest wrażliwy na skalę cech, inicjalizację oraz <strong>outliery</strong> (jeden odległy punkt mocno ciągnie centroid do siebie — wariantem odpornym na outliery jest <strong>K-Medoids / PAM</strong>).</p>
        </section>

        <section class="lesson-section" id="m6-s2">
          <h2>2. Grupowanie hierarchiczne (Hierarchical Clustering)</h2>
          <p>Zamiast podawać <em>k</em> na starcie, buduje całe „drzewo pokrewieństwa” klastrów zwane <strong>dendrogramem</strong>. Najczęściej stosuje się podejście aglomeracyjne (<strong>bottom-up</strong>): każdy z <em>n</em> punktów zaczyna jako osobny klaster, po czym w każdym kroku łączymy dwa najbliższe klastry, aż wszystkie skleją się w jeden wielki klaster.</p>
          <p><strong>Jak mierzymy odległość między dwoma klastrami (Linkage)?</strong></p>
          <ul>
            <li><strong>Single linkage (najbliższy sąsiad):</strong> odległość między dwoma najbliższymi punktami z obu klastrów. Łapie wydłużone kształty, ale cierpi na tzw. <em>efekt łańcuchowy</em> (dwa różne klastry sklejają się przez jeden „mostek” z szumu).</li>
            <li><strong>Complete linkage (najdalszy sąsiad):</strong> odległość między dwoma najdalszymi punktami. Tworzy zwarte, równe kulki, ale nie lubi outlierów.</li>
            <li><strong>Average linkage:</strong> średnia odległość między wszystkimi parami punktów z obu klastrów.</li>
            <li><strong>Metoda Warda (Ward's linkage):</strong> łączy te dwa klastry, których sklejenie powoduje <strong>najmniejszy wzrost całkowitej wariancji wewnątrzklastrowej (WCSS)</strong>. Najczęściej daje najlepsze, bardzo zbalansowane klastry!</li>
          </ul>
          <p><strong>Jak odczytać liczbę klastrów z dendrogramu?</strong> Przecinamy dendrogram poziomą linią tam, gdzie pionowe gałęzie między łączeniami są <strong>najdłuższe</strong> (największy skok odległości łączenia). Liczba przeciętych pionowych linii to nasze <em>k</em>.</p>
        </section>

        <section class="lesson-section" id="m6-s3">
          <h2>3. DBSCAN — grupowanie oparte na gęstości</h2>
          <p>K-Means całkowicie wysiada, gdy klastry mają kształt półksiężyców, pierścieni lub liter, albo gdy w danych jest dużo szumu. Tutaj wchodzi bohater: <strong>DBSCAN (Density-Based Spatial Clustering of Applications with Noise)</strong>.</p>
          <p>Nie podajesz liczby klastrów <em>k</em>! Podajesz dwa parametry gęstości: promień sąsiedztwa <strong>&epsilon; (eps)</strong> oraz minimalną liczbę punktów w tym promieniu <strong>MinPts</strong> (zwykle ≥ <code>wymiary + 1</code>, np. 4 lub 5).</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Impreza i trzy typy punktów w DBSCAN</div>
            <p>Wyobraź sobie ludzi stojących w sali. Mówimy: „Tłum jest wtedy, gdy w promieniu 2 metrów (<code>&epsilon;</code>) od Ciebie stoją co najmniej 4 osoby (<code>MinPts</code>)”.</p>
            <ul>
              <li><strong>Punkt rdzeniowy (Core point):</strong> Ma w swoim promieniu &epsilon; co najmniej <code>MinPts</code> punktów (wliczając siebie). Stoi w środku gęstej grupy.</li>
              <li><strong>Punkt brzegowy (Border point):</strong> Sam ma za mało sąsiadów (&lt; MinPts), ale stoi na skraju i łapie się w promieniu &epsilon; jakiegoś punktu rdzeniowego. Należy do klastra, ale nie rozszerza go dalej.</li>
              <li><strong>Szum / Outlier (Noise):</strong> Nie jest ani rdzeniowy, ani brzegowy. Samotnik stojący na uboczu — DBSCAN oznacza go etykietą <strong>-1 (szum)</strong>!</li>
            </ul>
            <p>Klastry powstają przez łańcuchowe łączenie sąsiadujących punktów rdzeniowych — dlatego DBSCAN potrafi śledzić dowolnie poskręcane kształty (np. banany czy spirale)!</p>
          </div>
        </section>

        <section class="lesson-section" id="m6-s4">
          <h2>4. Interaktywne Laboratorium: K-Means vs DBSCAN na żywo</h2>
          <p>Przełączaj presety kształtów („Kuliste”, „Dwa półksiężyce”, „Pierścień z szumem”) i klikaj na płótno, aby dodawać własne punkty. Przekonaj się, dlaczego K-Means tnie półksiężyce w poprzek, a DBSCAN bez problemu je rozdziela i wyłapuje szum!</p>
          <div id="lab-clustering"></div>
        </section>

        <section class="lesson-section" id="m6-s5">
          <h2>5. Wielkie porównanie i pułapki kolokwialne</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cecha</th>
                  <th>K-Means</th>
                  <th>Hierarchiczne (Aglomeracyjne)</th>
                  <th>DBSCAN</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Czy trzeba podać <em>k</em> z góry?</td>
                  <td><strong>Tak</strong></td>
                  <td>Nie (tniesz dendrogram po fakcie)</td>
                  <td><strong>Nie</strong> (podajesz &epsilon; i MinPts)</td>
                </tr>
                <tr>
                  <td>Kształt klastrów</td>
                  <td>Tylko kuliste / wypukłe</td>
                  <td>Zależy od linkage (Ward &rarr; kuliste)</td>
                  <td><strong>Dowolne</strong> (półksiężyce, pierścienie)</td>
                </tr>
                <tr>
                  <td>Obsługa szumu / outlierów</td>
                  <td>Słaba (ciągną centroidy)</td>
                  <td>Słaba (wpychane do klastrów)</td>
                  <td><strong>Świetna</strong> (oznaczane jako -1)</td>
                </tr>
                <tr>
                  <td>Różne gęstości klastrów</td>
                  <td>Średnia (równa wariancja)</td>
                  <td>Średnia</td>
                  <td><strong>Słaba!</strong> (jedno globalne &epsilon; nie obsłuży gęstego i rzadkiego klastra naraz)</td>
                </tr>
                <tr>
                  <td>Skalowalność (duże N)</td>
                  <td>Bardzo szybki <code>O(n·k·i)</code></td>
                  <td>Wolny <code>O(n²)</code>–<code>O(n³)</code> pamięci i czasu</td>
                  <td>Średnia <code>O(n log n)</code> z indeksem przestrzennym</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Pułapki kolokwialne</div>
            <ul>
              <li><strong>Wszystkie trzy metody wymagają wcześniejszego skalowania cech!</strong> Opierają się na odległościach.</li>
              <li><strong>Słaby punkt DBSCAN:</strong> Nie radzi sobie, gdy jeden klaster jest bardzo gęsty, a drugi bardzo rzadki (bo jedno globalne <code>&epsilon;</code> albo połączy rzadki jako szum, albo zlepi gęste klastry). Wtedy używa się <em>HDBSCAN</em> lub do anomalii <em>LOF</em>!</li>
              <li><strong>Niedeterminizm K-Means:</strong> Różne losowe starty mogą dać różne klastry (minimum lokalne), dlatego uruchamia się go wielokrotnie (<code>n_init=10</code>) i wybiera najniższe WCSS.</li>
            </ul>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 7: Local Outlier Factor (LOF)
       ================================================================= */
    {
      id: 'm7-lof',
      number: '07',
      section: 'Dział III · Metody nienadzorowane',
      title: 'Local Outlier Factor (LOF)',
      readTime: '20 min czytania + Lab',
      lead: 'Zwykłe metody odległościowe widzą tylko anomalie globalne (bardzo daleko od wszystkiego). LOF jest genialny, bo patrzy lokalnie: porównuje gęstość wokół punktu z gęstością jego najbliższych sąsiadów. Dzięki temu wyłapuje anomalie ukryte tuż obok gęstego klastra!',
      labId: 'lab-lof',
      keywords: ['LOF', 'Local Outlier Factor', 'anomalia lokalna', 'k-distance', 'reachability distance', 'LRD', 'local reachability density', 'gęstość lokalna'],
      toc: [
        { id: 'm7-s1', label: '1. Idea anomalii lokalnej' },
        { id: 'm7-s2', label: '2. 5 kroków algorytmu LOF (Wzory)' },
        { id: 'm7-s3', label: '3. Pełny przykład liczbowy' },
        { id: 'm7-s4', label: '4. Laboratorium LOF' },
        { id: 'm7-s5', label: '5. Interpretacja i pułapki' }
      ],
      html: `
        <section class="lesson-section" id="m7-s1">
          <h2>1. Dlaczego zwykła odległość nie wystarcza?</h2>
          <p>Wyobraź sobie dwa osiedla na mapie: <strong>Centrum</strong> (domy stoją ściśnięte co 10 metrów) oraz <strong>Przedmieścia</strong> (domy stoją luźno na wielkich działkach co 200 metrów). Teraz ktoś stawia nową budkę 40 metrów od granicy Centrum. Patrząc <em>globalnie</em>, 40 metrów to znacznie mniej niż 200 metrów między domami na Przedmieściach — globalny detektor uzna więc budkę za zupełnie normalną, a wręcz uzna cały rzadki klaster Przedmieść za outliery! Tymczasem w kontekście ciasnego Centrum ta budka oddalona o 40 m ewidentnie jest <strong>anomalnią lokalną</strong>.</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Jak LOF wyczuwa „podejrzaną samotność”?</div>
            <p>LOF pyta każdego punktu: <em>„Jak gęsto stoją ludzie wokół Ciebie, w porównaniu do tego, jak gęsto stoją ludzie wokół Twoich k najbliższych kolegów?”</em></p>
            <ul>
              <li>Jeśli Ty masz dużo wolnego miejsca, a Twoi koledzy stoją w ścisku jak w metrze — jesteś <strong>lokalnym outlierem (LOF &gt; 1)</strong>!</li>
              <li>Jeśli Ty masz luźno (np. na wsi), ale Twoi koledzy też mają tak samo luźno — stosunek gęstości wynosi około <strong>1</strong> i wszystko jest w porządku!</li>
            </ul>
          </div>
        </section>

        <section class="lesson-section" id="m7-s2">
          <h2>2. Matematyka LOF w 5 krokach (Krok po kroku na egzamin!)</h2>
          <p>Ustalamy jeden hiperparametr: liczbę sąsiadów <strong>k</strong> (np. <code>k = 3</code> lub <code>k = 20</code>).</p>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: 5 definicji LOF</div>
            <ol>
              <li><strong>k-distance(A):</strong> Odległość od punktu <em>A</em> do jego <strong>k-tego najbliższego sąsiada</strong>.</li>
              <li><strong>k-sąsiedztwo N<sub>k</sub>(A):</strong> Zbiór wszystkich punktów w odległości &le; <code>k-distance(A)</code> (przy remisach może być więcej niż <em>k</em> punktów).</li>
              <li><strong>Odległość osiągalności (Reachability Distance):</strong>
                <div class="math-block">
                  reach-dist<sub>k</sub>(A, B) = max( k-distance(B), &nbsp; d(A, B) )
                </div>
                <em>Dlaczego to <code>max</code>?</em> Jeśli <em>A</em> wejdzie bardzo blisko <em>B</em> (w głąb gęstej chmury <em>B</em>), to nie bierzemy mikroskopijnej odległości 0.001, lecz wygładzamy ją co najmniej do <code>k-distance(B)</code>. To stabilizuje wynik i zapobiega dzieleniu przez zero przy duplikatach!
              </li>
              <li><strong>Lokalna gęstość osiągalności (LRD — Local Reachability Density):</strong> odwrotność średniej odległości osiągalności od <em>A</em> do jego <em>k</em> sąsiadów:
                <div class="math-block">
                  LRD<sub>k</sub>(A) = <span class="frac"><span class="num">|N<sub>k</sub>(A)|</span><span class="den">&sum;<sub>B &isin; N<sub>k</sub>(A)</sub> reach-dist<sub>k</sub>(A, B)</span></span>
                </div>
                Im <strong>większe LRD</strong>, tym <strong>gęściej</strong> wokół punktu A (bo sąsiedzi są blisko &rarr; mianownik mały).
              </li>
              <li><strong>Współczynnik LOF (Local Outlier Factor):</strong> stosunek średniego LRD sąsiadów do własnego LRD punktu A:
                <div class="math-block">
                  LOF<sub>k</sub>(A) = <span class="frac"><span class="num">&sum;<sub>B &isin; N<sub>k</sub>(A)</sub> LRD<sub>k</sub>(B)</span><span class="den">|N<sub>k</sub>(A)| &middot; LRD<sub>k</sub>(A)</span></span> = <span class="frac"><span class="num">&sbar;LRD<sub>sąsiadów</sub></span><span class="den">LRD<sub>k</sub>(A)</span></span>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section class="lesson-section" id="m7-s3">
          <h2>3. Pełny przykład liczbowy na osi 1D (Krok po kroku!)</h2>
          <div class="callout callout-example">
            <div class="callout-title">🧮 Policzmy LOF ręcznie dla <code>k = 2</code></div>
            <p>Mamy 4 punkty na osi liczbowej: <code>A = 0</code>, <code>B = 1</code>, <code>C = 2</code> (gęsta grupka) oraz punkt odstający <code>D = 6</code>.</p>
            <ol>
              <li><strong>Wyznaczamy <code>2-distance</code> (odległość do 2. najbliższego sąsiada):</strong>
                <ul>
                  <li>Dla <code>A(0)</code>: sąsiedzi w kolejności to B(1), C(2) &rarr; <code>2-dist(A) = 2</code>.</li>
                  <li>Dla <code>B(1)</code>: sąsiedzi to A(1), C(1) &rarr; <code>2-dist(B) = 1</code>.</li>
                  <li>Dla <code>C(2)</code>: sąsiedzi to B(1), A(2) &rarr; <code>2-dist(C) = 2</code>.</li>
                  <li>Dla <code>D(6)</code>: sąsiedzi to C(4), B(5) &rarr; <code>2-dist(D) = 5</code>.</li>
                </ul>
              </li>
              <li><strong>Liczymy <code>reach-dist(X, Y) = max(2-dist(Y), d(X, Y))</code> oraz <code>LRD</code>:</strong>
                <ul>
                  <li>Dla <code>A</code> (sąsiedzi B, C): <code>reach(A,B)=max(1, 1)=1</code>, <code>reach(A,C)=max(2, 2)=2</code> &rarr; <code>LRD(A) = 2 / (1+2) = 0.667</code>.</li>
                  <li>Dla <code>B</code> (sąsiedzi A, C): <code>reach(B,A)=max(2, 1)=2</code>, <code>reach(B,C)=max(2, 1)=2</code> &rarr; <code>LRD(B) = 2 / (2+2) = 0.500</code>.</li>
                  <li>Dla <code>C</code> (sąsiedzi B, A): <code>reach(C,B)=max(1, 1)=1</code>, <code>reach(C,A)=max(2, 2)=2</code> &rarr; <code>LRD(C) = 2 / (1+2) = 0.667</code>.</li>
                  <li>Dla <code>D</code> (sąsiedzi C, B): <code>reach(D,C)=max(2, 4)=4</code>, <code>reach(D,B)=max(1, 5)=5</code> &rarr; <code>LRD(D) = 2 / (4+5) = 0.222</code>.</li>
                </ul>
              </li>
              <li><strong>Liczymy wynikowe <code>LOF</code>:</strong>
                <ul>
                  <li><code>LOF(B) = ((0.667 + 0.667) / 2) / 0.500 = 1.33</code> (w normie, blisko 1).</li>
                  <li><code>LOF(A) = ((0.500 + 0.667) / 2) / 0.667 = 0.875</code> (brzeg, blisko 1).</li>
                  <li><code>LOF(D) = ((0.667 + 0.500) / 2) / 0.222 = 0.5835 / 0.222 ≈ 2.63</code> &rarr; <strong>wyraźny outlier!</strong></li>
                </ul>
              </li>
            </ol>
          </div>
        </section>

        <section class="lesson-section" id="m7-s4">
          <h2>4. Interaktywne Laboratorium: Algorytm LOF na żywo</h2>
          <p>Zobacz jak LOF bez problemu ignoruje niską gęstość w rzadkim klastrze (lewy dół), a mimo to bezlitośnie podświetla lokalnego outliera tuż obok gęstego klastra! Kliknij dowolny punkt, żeby zobaczyć jego <em>k</em> sąsiadów, własne LRD oraz LRD sąsiadów. Możesz też dodawać punkty klikając w tło.</p>
          <div id="lab-lof"></div>
        </section>

        <section class="lesson-section" id="m7-s5">
          <h2>5. Interpretacja wyników i pułapki kolokwialne</h2>
          <div class="cards-grid-2">
            <div class="mini-card">
              <h4>📊 Jak czytać wartość LOF?</h4>
              <ul>
                <li><strong>LOF &lt; 1:</strong> punkt leży w regionie <em>gęstszym</em> niż jego sąsiedzi (głęboki rdzeń klastra — zdecydowanie normalny).</li>
                <li><strong>LOF ≈ 1:</strong> gęstość podobna do sąsiadów — normalny punkt wewnątrz klastra (zarówno w gęstym, jak i w rzadkim!).</li>
                <li><strong>LOF &gt; 1 (zwłaszcza &gg; 1.5 lub &gt; 2):</strong> gęstość znacznie niższa niż u sąsiadów — <strong>kandydat na outliera!</strong></li>
              </ul>
            </div>
            <div class="mini-card">
              <h4>⚠️ Dobór parametru <em>k</em> i wady</h4>
              <ul>
                <li><strong>Za małe <em>k</em> (np. 1–2):</strong> bardzo wrażliwe na szum; dwie anomalie stojące blisko siebie (mały klaster anomalii!) oszukają LOF i dostaną LOF ≈ 1!</li>
                <li><strong>Za duże <em>k</em>:</strong> zaciera lokalność — małe klastry mogą zostać uznane za outliery.</li>
                <li><strong>Wady LOF:</strong> wynik to iloraz bez sztywnego progu (LOF=1.8 w jednym zbiorze to szum, w innym anomalia), koszt obliczeniowy <code>O(n²)</code> i spadek skuteczności przy bardzo dużej liczbie wymiarów (klątwa wymiarowości + wymóg skalowania cech!).</li>
              </ul>
            </div>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 8: Isolation Forest
       ================================================================= */
    {
      id: 'm8-iforest',
      number: '08',
      section: 'Dział III · Metody nienadzorowane',
      title: 'Isolation Forest (Las Izolacji)',
      readTime: '18 min czytania + Lab',
      lead: 'Zamiast żmudnie liczyć odległości między wszystkimi punktami i budować profil „normalności”, Isolation Forest odwraca problem: po prostu tnie dane losowymi prostymi na kawałki. Anomalie są nieliczne i inne, więc zostają odcięte w samotności już po 2–3 cięciach!',
      labId: 'lab-iforest',
      keywords: ['Isolation Forest', 'iTree', 'długość ścieżki', 'Anomaly Score', 'few and different', 'swamping', 'masking', 'podpróbkowanie', 'psi', '256'],
      toc: [
        { id: 'm8-s1', label: '1. Odwrócona intuicja: Few and Different' },
        { id: 'm8-s2', label: '2. Budowa drzewa iTree i wzór Score' },
        { id: 'm8-s3', label: '3. Podpróbkowanie (Swamping & Masking)' },
        { id: 'm8-s4', label: '4. Laboratorium Isolation Forest' },
        { id: 'm8-s5', label: '5. Porównanie LOF vs Isolation Forest' }
      ],
      html: `
        <section class="lesson-section" id="m8-s1">
          <h2>1. Genialny zwrot akcji: Nie modeluj normy — izoluj anomalie!</h2>
          <p>Większość metod (Z-score, K-Means, LOF) uczy się tego, co jest <em>normalne</em>, a resztę ogłasza anomalią. W 2008 roku Liu, Ting i Zhou zauważyli, że anomalie z definicji mają dwie cechy: są <strong>nieliczne (few)</strong> i <strong>odmienne (different)</strong>. A jeśli coś jest nieliczne i stoi z boku, to niezwykle łatwo jest odciąć je od reszty całkowicie losowymi cięciami!</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Gra w „Zgadnij kto to” na stole z kropkami</div>
            <p>Masz na stole 1000 kropek ściśniętych w jednym tłumie w centrum i jedną czerwoną kropkę stojącą w pustym rogu stołu. Grasz z zasłoniętymi oczami: losujesz kierunek (poziomo albo pionowo) i rysujesz na ślepo linię prostą przez stół, dzieląc go na pół.</p>
            <ul>
              <li>Żeby odizolować samotną <strong>czerwoną kropkę w rogu</strong>, wystarczą zaledwie <strong>1, 2 lub 3 losowe cięcia</strong> — bo wokół niej jest mnóstwo pustej przestrzeni!</li>
              <li>Żeby odizolować jedną <strong>zwykłą kropkę ze środka tłumu</strong>, musisz wykonać <strong>kilkanaście</strong> bardzo precyzyjnych cięć, żeby przecisnąć się między sąsiadami!</li>
            </ul>
            <p>Wniosek: <strong>krótka ścieżka w drzewie cięć = anomalia! Długa ścieżka = normalny punkt!</strong></p>
          </div>
        </section>

        <section class="lesson-section" id="m8-s2">
          <h2>2. Jak rośnie drzewo izolacji (iTree) i jak liczymy Anomaly Score?</h2>
          <ol>
            <li>Ze zbioru danych losujemy bez zwracania małą podpróbkę o rozmiarze <strong>&psi; (domyślnie &psi; = 256)</strong>.</li>
            <li>W każdym węźle drzewa <em>iTree</em> (całkowicie bez etykiet Y!):
              <ul>
                <li>Losujemy jedną cechę <em>q</em> (kolumnę).</li>
                <li>Losujemy próg cięcia <em>p</em> z przedziału <code>[min(q), max(q)]</code> w aktualnym węźle.</li>
                <li>Dzielimy punkty na <code>q &lt; p</code> (lewo) i <code>q &ge; p</code> (prawo).</li>
              </ul>
            </li>
            <li>Powtarzamy, aż punkt zostanie sam w liściu (albo drzewo osiągnie limit głębokości <code>ceil(log₂(&psi;)) = 8</code>).</li>
            <li>Budujemy las np. <code>t = 100</code> takich losowych drzew i dla każdego punktu <em>x</em> liczymy jego średnią długość ścieżki <strong>E(h(x))</strong> (ile krawędzi od korzenia do liścia).</li>
          </ol>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: Anomaly Score w Isolation Forest</div>
            <div class="math-block">
              s(x, &psi;) = 2<sup> &minus; <span class="frac"><span class="num">E(h(x))</span><span class="den">c(&psi;)</span></span> </sup>
            </div>
            <p class="math-legend">
              Gdzie <code>E(h(x))</code> to średnia głębokość punktu <em>x</em> w lesie drzew, a <code>c(&psi;)</code> to teoretyczna średnia długość ścieżki nieudanego wyszukiwania w drzewie BST o <code>&psi;</code> węzłach (stała normalizacyjna: <code>c(&psi;) = 2·H(&psi;−1) − 2(&psi;−1)/&psi;</code>, dla &psi;=256 wynosi ok. 10.24).
            </p>
            <ul>
              <li>Gdy <code>E(h(x)) &rarr; 0</code> (natychmiastowa izolacja): <code>s &rarr; 2⁰ = 1.0</code> &rarr; <strong>pewna anomalia!</strong></li>
              <li>Gdy <code>E(h(x)) &approx; c(&psi;)</code>: <code>s &approx; 2⁻¹ = 0.5</code> &rarr; przeciętny punkt, brak wyraźnej anomalii.</li>
              <li>Gdy <code>E(h(x)) &gg; c(&psi;)</code> (bardzo głęboko w tłumie): <code>s &lt; 0.5</code> (blisko 0) &rarr; <strong>zdecydowanie normalny punkt!</strong></li>
            </ul>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">🧮 Przykład liczbowy: Porównanie wyniku Score</div>
            <p>Załóżmy <code>&psi; = 256</code>, więc stała <code>c(256) ≈ 10.24</code>:</p>
            <ul>
              <li><strong>Punkt X (outlier na skraju):</strong> średnio izolowany w <code>E(h) = 2.0</code> cięciach.<br>
                <code>s = 2^(−2.0 / 10.24) = 2^(−0.195) ≈ 0.87</code> &rarr; bardzo blisko 1 &rarr; <strong>ANOMALIA!</strong></li>
              <li><strong>Punkt Y (w środku chmury):</strong> średnio wymaga <code>E(h) = 13.0</code> cięć.<br>
                <code>s = 2^(−13.0 / 10.24) = 2^(−1.27) ≈ 0.41</code> &rarr; poniżej 0.5 &rarr; <strong>NORMALNY!</strong></li>
            </ul>
          </div>
        </section>

        <section class="lesson-section" id="m8-s3">
          <h2>3. Dlaczego Isolation Forest bierze MAŁE próbki (&psi; = 256), a nie milion wierszy?</h2>
          <p>To jedno z najbardziej podchwytliwych pytań na kolokwiach! Wydawałoby się, że więcej danych = lepiej. W Isolation Forest jest odwrotnie, przez dwa zjawiska:</p>
          <ul>
            <li><strong>Swamping (Zalanie):</strong> Gdy danych jest za dużo, normalne punkty rozlewają się aż pod samą anomalię i robi się wokół niej „tłok”, przez co trudniej ją szybko odciąć.</li>
            <li><strong>Masking (Maskowanie):</strong> Gdy w dużym zbiorze grupa podobnych anomalii tworzy małą zbityą paczkę, w całym gąszczu trudno ją odizolować; na małej próbce 256 punktów z tej paczki wylosuje się tylko 1–2 sztuki i od razu zostaną odcięte!</li>
            <li>Dodatkowo stały rozmiar próbki <code>&psi; = 256</code> daje algorytmowi <strong>liniową złożoność czasową O(t·&psi;·log &psi;)</strong> (trening niezależny od miliona wierszy!) i znikome zużycie pamięci.</li>
          </ul>
        </section>

        <section class="lesson-section" id="m8-s4">
          <h2>4. Interaktywne Laboratorium: Cięcia Isolation Forest na żywo</h2>
          <p>Wybierz punkt (Outlier w rogu lub punkt w centrum klastra) i obserwuj krok po kroku, jak losowe pionowe i poziome cięcia zamykają go w pustym prostokącie. Uruchom cały las 30 drzew i porównaj histogramy długości ścieżek oraz Anomaly Score!</p>
          <div id="lab-iforest"></div>
        </section>

        <section class="lesson-section" id="m8-s5">
          <h2>5. LOF vs Isolation Forest — podsumowanie na test</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Kryterium</th>
                  <th>LOF (Local Outlier Factor)</th>
                  <th>Isolation Forest</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Główna zasada</td>
                  <td>Porównanie lokalnej gęstości z gęstością sąsiadów</td>
                  <td>Liczba losowych cięć potrzebnych do izolacji</td>
                </tr>
                <tr>
                  <td>Czy wymaga skalowania cech?</td>
                  <td><strong>TAK</strong> (liczy odległości!)</td>
                  <td><strong>NIE</strong> (losowe progi po jednej cesze naraz są niezmiennicze na skalę)</td>
                </tr>
                <tr>
                  <td>Anomalie lokalne (tuż przy gęstym klastrze obok rzadkiego)</td>
                  <td><strong>Świetny!</strong> (do tego powstał)</td>
                  <td>Słabszy na anomalie lokalne wewnątrz wklęsłych/złożonych struktur</td>
                </tr>
                <tr>
                  <td>Duże zbiory i wiele wymiarów</td>
                  <td>Wolny <code>O(n²)</code>, cierpi na klątwę wymiarowości</td>
                  <td><strong>Błyskawiczny <code>O(n)</code></strong> w predykcji, świetnie radzi sobie z dużym N i wieloma wymiarami</td>
                </tr>
                <tr>
                  <td>Zakres wyniku</td>
                  <td><code>~1</code> (norma), <code>&gg; 1</code> (anomalia)</td>
                  <td><code>&lt; 0.5</code> (norma), <code>&rarr; 1.0</code> (anomalia)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Pułapka: Cięcia równoległe do osi!</div>
            <p>Zwykły Isolation Forest tnie zawsze równolegle do osi X lub Y (prostopadle). Jeśli normalne dane tworzą ukośną chmurę (albo kształt litery L), to w rogach mogą pojawić się fałszywe „duchy” o długich lub krótkich ścieżkach (tzw. artefakty cięć osiowych — rozwiązuje je nowszy <em>Extended Isolation Forest</em> tnący skośnie).</p>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 9: Analiza głównych składowych (PCA)
       ================================================================= */
    {
      id: 'm9-pca',
      number: '09',
      section: 'Dział III · Metody nienadzorowane',
      title: 'Analiza głównych składowych (PCA)',
      readTime: '19 min czytania + Lab',
      lead: 'Jak ścisnąć 50 skorelowanych ze sobą kolumn do zaledwie 3 lub 5 nowych zmiennych, zachowując 95% informacji i jednocześnie pozbywając się współliniowości? PCA obraca układ współrzędnych tak, aby nowe osie patrzyły dokładnie tam, gdzie dane niosą najwięcej zmienności.',
      labId: 'lab-pca',
      keywords: ['PCA', 'Analiza głównych składowych', 'redukcja wymiarowości', 'ekstrakcja cech', 'wariancja', 'kowariancja', 'wartości własne', 'eigenvalues', 'wektory własne', 'loadings', 'Scree Plot', 'kryterium Kaisera', 'standaryzacja'],
      toc: [
        { id: 'm9-s1', label: '1. Intuicja geometryczna PCA' },
        { id: 'm9-s2', label: '2. Obowiązkowa standaryzacja i algorytm' },
        { id: 'm9-s3', label: '3. Ile składowych zostawić? (Scree Plot)' },
        { id: 'm9-s4', label: '4. Laboratorium PCA (Obrót osi 2D)' },
        { id: 'm9-s5', label: '5. Ograniczenia i pułapki' }
      ],
      html: `
        <section class="lesson-section" id="m9-s1">
          <h2>1. Co robi PCA? (Dwie równoważne definicje)</h2>
          <p><strong>PCA (Principal Component Analysis)</strong> to najpopularniejsza metoda <strong>liniowej redukcji wymiarowości</strong> (ekstrakcji cech). Nie wyrzuca starych kolumn jak selekcja cech — zamiast tego buduje nowy układ <strong>wzajemnie prostopadłych (ortogonalnych, nieskorelowanych!)</strong> osi zwanych <strong>głównymi składowymi (PC1, PC2, ...)</strong>.</p>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Zdjęcie czajnika z najlepszego kąta</div>
            <p>Wyobraź sobie, że masz trójwymiarowy czajnik i musisz zrobić mu płaskie zdjęcie 2D tak, by jak najlepiej było widać co to za przedmiot. Jeśli zrobisz zdjęcie idealnie z góry (patrząc w dół na pokrywkę) — zobaczysz tylko kółko i stracisz większość informacji! Jeśli ustawisz aparat z boku (z największym profilem: rączka, brzuszek, dzióbek) — na jednym zdjęciu 2D zachowasz 95% informacji o czajniku!</p>
            <p>Dokładnie to robi PCA matematycznie: szuka takiego kąta obrotu układu osi, żeby cień danych rzucony na nową oś miał <strong>jak największy rozrzut (wariancję)</strong> — a to jest matematycznie równoważne <strong>minimalizacji średniego kwadratowego błędu rekonstrukcji</strong> (odległości punktów od nowej osi)!</p>
          </div>
        </section>

        <section class="lesson-section" id="m9-s2">
          <h2>2. Kroki algorytmu PCA (i dlaczego standaryzacja to świętość)</h2>
          <ol>
            <li><strong>KROK 0 — Standaryzacja (Z-score)!</strong> To absolutnie krytyczne: jeśli zmienna A to metraż (<code>30–120</code>), a zmienna B to zarobki w groszach (<code>300 000–1 500 000</code>), to bez standaryzacji zmienna B ma miliard razy większą wariancję i PC1 pokryje się w 99.99% ze zmienną B! Po Z-score każda cecha ma średnią 0 i wariancję 1 (wszystkie startują na równych prawach).</li>
            <li><strong>Macierz kowariancji <code>&Sigma;</code></strong> (po standaryzacji jest ona identyczna z <strong>macierzą korelacji</strong>!).</li>
            <li><strong>Rozkład na wartości własne (eigenvalues &lambda;) i wektory własne (eigenvectors v):</strong>
              <ul>
                <li><strong>Wektor własny <code>vⱼ</code> (ładunki / loadings):</strong> mówi, w jakim kierunku biegnie j-ta nowa oś (jakie wagi mają oryginalne cechy w tej składowej, np. <code>PC1 = 0.71·Z_metraż + 0.71·Z_pokoje</code>).</li>
                <li><strong>Wartość własna <code>&lambda;ⱼ</code>:</strong> dokładnie równa <strong>wariancji wyjaśnianej</strong> przez j-tą składową! Sortujemy je malejąco: <code>&lambda;₁ &ge; &lambda;₂ &ge; ... &ge; &lambda;ₚ</code>.</li>
              </ul>
            </li>
            <li><strong>Rzutowanie (Projekcja):</strong> wybieramy pierwsze <em>k</em> wektorów i mnożymy przez nie dane: <code>Z_new = X_std · W_k</code>. Nowe kolumny <code>PC1, PC2, ..., PCk</code> są w 100% nieskorelowane ze sobą (korelacja = 0)!</li>
          </ol>

          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: Procent wyjaśnionej wariancji</div>
            <div class="math-block">
              EVR<sub>j</sub> = <span class="frac"><span class="num">&lambda;<sub>j</sub></span><span class="den">&sum;<sub>i=1..p</sub> &lambda;<sub>i</sub></span></span>
              &nbsp;&nbsp;(dla danych po Z-score: &nbsp; &sum;&lambda;<sub>i</sub> = p)
            </div>
            <p class="math-legend">Suma wszystkich wartości własnych dla <em>p</em> ustandaryzowanych zmiennych zawsze wynosi dokładnie <em>p</em>! Skoro każda oryginalna zmienna miała wariancję = 1, to wariancja całkowita całego zbioru wynosi <em>p</em>.</p>
          </div>

          <div class="callout callout-example">
            <div class="callout-title">🧮 Przykład liczbowy: Ile informacji zachowały 2 składowe?</div>
            <p>Mamy <code>p = 4</code> ustandaryzowane cechy. Wartości własne wyszły: <code>&lambda;₁ = 2.40</code>, <code>&lambda;₂ = 1.08</code>, <code>&lambda;₃ = 0.40</code>, <code>&lambda;₄ = 0.12</code> (suma = 4.00).</p>
            <ul>
              <li><code>PC1</code> wyjaśnia: <code>2.40 / 4.00 = 60%</code> wariancji.</li>
              <li><code>PC2</code> wyjaśnia: <code>1.08 / 4.00 = 27%</code> wariancji.</li>
              <li><strong>Łącznie (PC1 + PC2):</strong> redukujemy 4 wymiary do 2 i zachowujemy aż <strong>87% całej informacji</strong>!</li>
            </ul>
          </div>
        </section>

        <section class="lesson-section" id="m9-s3">
          <h2>3. Jak wybrać liczbę składowych <em>k</em>?</h2>
          <ul>
            <li><strong>Skumulowana wyjaśniona wariancja (Próg 80%–95%):</strong> bierzemy najmniejsze <em>k</em>, które pozwala zachować np. 90% wariancji.</li>
            <li><strong>Wykres osypiska (Scree Plot):</strong> wykres słupkowy/liniowy kolejnych wartości własnych <code>&lambda;₁, &lambda;₂, ...</code>. Szukamy „łokcia” — miejsca, po którym wartości stają się płaskim „osypiskiem kamieni” u podnóża góry.</li>
            <li><strong>Kryterium Kaisera (&lambda; &gt; 1):</strong> (tylko dla danych po standaryzacji!) Skoro pojedyncza oryginalna zmienna ma wariancję 1, to sensowne jest zostawienie tylko tych składowych głównych, które wyjaśniają więcej niż jedna pojedyncza zmienna, czyli <code>&lambda;ⱼ &gt; 1</code>. (W przykładzie powyżej: <code>&lambda;₁=2.40 &gt; 1</code> i <code>&lambda;₂=1.08 &gt; 1</code> &rarr; bierzemy 2 składowe!).</li>
            <li><strong>Wizualizacja danych:</strong> gdy chcemy narysować wielowymiarowe dane na płaskim ekranie, bierzemy na sztywno <code>k = 2</code> lub <code>k = 3</code>.</li>
          </ul>
        </section>

        <section class="lesson-section" id="m9-s4">
          <h2>4. Interaktywne Laboratorium: Obracaj oś PCA na własne oczy!</h2>
          <p>Przesuwaj suwak kąta projekcji &theta; i obserwuj dwa zjawiska naraz: jak rośnie niebieska wariancja (rozrzut punktów rzuconych na oś) i jak jednocześnie maleją czerwone linie błędu rekonstrukcji. Kliknij „Znajdź optymalne PCA!”, aby wskoczyć w idealny kąt PC1.</p>
          <div id="lab-pca"></div>
        </section>

        <section class="lesson-section" id="m9-s5">
          <h2>5. Ograniczenia PCA i pułapki kolokwialne</h2>
          <div class="callout callout-trap">
            <div class="callout-title">⚠️ Na czym wykładowcy łapią przy PCA?</div>
            <ul>
              <li><strong>PCA jest metodą NIENADZOROWANĄ:</strong> szuka kierunków największej <em>wariancji w X</em>, kompletnie nie patrząc na zmienną celu <em>Y</em>! Zdarza się, że kierunek najlepiej rozróżniający klasy (Y) ma małą wariancję i wpadnie do odrzuconego PC4! (Do redukcji nadzorowanej służy LDA).</li>
              <li><strong>PCA zakłada zależności LINIOWE:</strong> jeśli dane układają się w spiralę lub pierścień (rozkład nieliniowy), PCA go spłaszczy i zepsuje (tu trzeba Kernel PCA, t-SNE lub UMAP).</li>
              <li><strong>Utrata interpretowalności:</strong> po PCA nie mówisz już „cena rośnie od metrażu”, tylko „cena rośnie od <code>0.58·Z_metraż − 0.41·Z_wiek + 0.70·Z_piętro</code>” — trudniej to wytłumaczyć biznesowi.</li>
              <li><strong>Wrażliwość na outliery i skalę:</strong> zapomnienie o standaryzacji przed PCA oraz brak usunięcia ekstremalnych outlierów całkowicie przekrzywia kierunek PC1!</li>
            </ul>
          </div>
        </section>
      `
    },

    /* =================================================================
       MODUŁ 10: Reguły asocjacyjne
       ================================================================= */
    {
      id: 'm10-apriori',
      number: '10',
      section: 'Dział III · Metody nienadzorowane',
      title: 'Reguły asocjacyjne (Analiza koszykowa & Apriori)',
      readTime: '19 min czytania + Lab',
      lead: 'Skąd sklepy wiedzą, że obok pieluch warto postawić piwo, a na platformach streamingowych „skoro obejrzałeś A i B, to obejrzysz C”? Poznasz Support, asymetryczne Confidence, kluczowy Lift (bez którego wpadniesz w pułapkę!) oraz zasadę przycinania w algorytmie Apriori.',
      labId: 'lab-apriori',
      keywords: ['reguły asocjacyjne', 'analiza koszykowa', 'itemset', 'Support', 'wsparcie', 'Confidence', 'ufność', 'Lift', 'podniesienie', 'Apriori', 'antymonotoniczność', 'FP-Growth', 'Leverage', 'Conviction'],
      toc: [
        { id: 'm10-s1', label: '1. Zbiory i reguła X ⇒ Y' },
        { id: 'm10-s2', label: '2. Support, Confidence i Lift' },
        { id: 'm10-s3', label: '3. Przykład liczbowy (Pułapka Confidence!)' },
        { id: 'm10-s4', label: '4. Algorytm Apriori i antymonotoniczność' },
        { id: 'm10-s5', label: '5. Laboratorium Apriori' }
      ],
      html: `
        <section class="lesson-section" id="m10-s1">
          <h2>1. Analiza koszykowa: po co i jak zapisujemy reguły?</h2>
          <p>Mamy bazę transakcji (np. paragony ze sklepu, historię kliknięć, objawy pacjentów). Każdy paragon to <strong>koszyk (transakcja)</strong> zawierający podzbiór produktów (<strong>itemset</strong>).</p>
          <p>Szukamy reguł asocjacyjnych postaci <strong>X &rArr; Y</strong> (np. <code>{Chleb, Masło} &rArr; {Mleko}</code>), gdzie <code>X</code> to <strong>poprzednik (antecedent)</strong>, a <code>Y</code> to <strong>następnik (consequent)</strong> i oba zbiory są rozłączne (<code>X &cap; Y = &empty;</code>).</p>
          <p><em>Bardzo ważne:</em> strzałka <code>&rArr;</code> oznacza <strong>współwystępowanie</strong> w koszyku, a NIE związek przyczynowo-skutkowy ani kolejność czasową wkładania do koszyka!</p>
        </section>

        <section class="lesson-section" id="m10-s2">
          <h2>2. Trzy święte miary: Support, Confidence i Lift</h2>
          <div class="callout callout-math">
            <div class="callout-title">📐 Matematyka bez bólu: Wzory reguł asocjacyjnych</div>
            <p>Niech <em>N</em> będzie całkowitą liczbą transakcji w bazie:</p>
            <div class="math-block">
              <strong>Support(X)</strong> = <span class="frac"><span class="num">liczba transakcji z X</span><span class="den">N</span></span> = P(X)
              &nbsp;&nbsp;|&nbsp;&nbsp;
              <strong>Support(X &rArr; Y)</strong> = P(X &cup; Y)
            </div>
            <div class="math-block">
              <strong>Confidence(X &rArr; Y)</strong> = <span class="frac"><span class="num">Support(X &cup; Y)</span><span class="den">Support(X)</span></span> = P(Y | X)
            </div>
            <div class="math-block">
              <strong>Lift(X &rArr; Y)</strong> = <span class="frac"><span class="num">Confidence(X &rArr; Y)</span><span class="den">Support(Y)</span></span> = <span class="frac"><span class="num">P(X &cup; Y)</span><span class="den">P(X) &middot; P(Y)</span></span>
            </div>
            <p class="math-legend">
              <strong>Support (Wsparcie):</strong> jak często ten zestaw w ogóle pojawia się w sklepie? (Chroni przed wyławianiem jednorazowych przypadków).<br>
              <strong>Confidence (Ufność):</strong> jeśli ktoś kupił X, jaka jest szansa (prawdopodobieństwo warunkowe), że kupi też Y? <em>Uwaga: Confidence jest ASYMETRYCZNE!</em> <code>Conf(X&rArr;Y) &ne; Conf(Y&rArr;X)</code>.<br>
              <strong>Lift (Podniesienie):</strong> ile razy częściej kupują Y osoby mające X w porównaniu do losowego klienta? <em>Lift jest SYMETRYCZNY!</em> <code>Lift(X&rArr;Y) = Lift(Y&rArr;X)</code>.
            </p>
          </div>

          <div class="callout callout-eli5">
            <div class="callout-title">🧠 Jak dla idioty: Jak interpretować Lift? (Złota tabelka)</div>
            <ul>
              <li><strong>Lift = 1:</strong> X i Y są całkowicie <strong>niezależne</strong> (zakup X w ogóle nie zmienia szansy na Y — reguła bezwartościowa!).</li>
              <li><strong>Lift &gt; 1 (np. 2.4):</strong> <strong>zależność dodatnia!</strong> Klienci kupujący X kupują Y ponad dwukrotnie częściej niż przeciętny klient. Warto postawić na sąsiednich półkach!</li>
              <li><strong>Lift &lt; 1 (np. 0.4):</strong> <strong>zależność ujemna (substytucyjność)!</strong> Kto kupuje X, ten Rzadziej kupuje Y (np. <code>{Cola} &rArr; {Pepsi}</code> — jak wziąłeś jedno, nie bierzesz drugiego!).</li>
            </ul>
          </div>
        </section>

        <section class="lesson-section" id="m10-s3">
          <h2>3. Pułapka wysokiego Confidence! (Obowiązkowy przykład z herbatą i kawą)</h2>
          <div class="callout callout-example">
            <div class="callout-title">🧮 Przykład liczbowy: Dlaczego Confidence 75% może być kompletną bzdurą?</div>
            <p>Mamy <strong>1000</strong> paragonów w kawiarni. Wiemy, że:</p>
            <ul>
              <li><code>Kawa</code> występuje w <strong>800</strong> koszykach &rarr; <code>Support(Kawa) = 0.80</code> (80% wszystkich klientów pije kawę!).</li>
              <li><code>Herbata</code> występuje w <strong>200</strong> koszykach &rarr; <code>Support(Herbata) = 0.20</code>.</li>
              <li><code>Kawa i Herbata</code> razem występują w <strong>150</strong> koszykach &rarr; <code>Support({Herbata, Kawa}) = 0.15</code>.</li>
            </ul>
            <p>Sprawdźmy regułę <strong>{Herbata} &rArr; {Kawa}</strong>:</p>
            <ul>
              <li><strong>Confidence({Herbata} &rArr; {Kawa})</strong> = <code>150 / 200 = 0.75 (75%)</code>. Wygląda rewelacyjnie, prawda? „Aż 75% pijących herbatę kupuje kawę!”</li>
              <li><strong>Lift({Herbata} &rArr; {Kawa})</strong> = <code>0.75 / Support(Kawa) = 0.75 / 0.80 = 0.9375 &lt; 1</code>!</li>
            </ul>
            <p><strong>Szokujący wniosek:</strong> Przeciętny klient kupuje kawę w 80% przypadków, a klient kupujący herbatę tylko w 75%! Zatem zakup herbaty wręcz <em>obniża</em> szansę zakupu kawy (<code>Lift &lt; 1</code>). Samo <code>Confidence</code> oszukało nas tylko dlatego, że Kawa była bardzo popularna w całym sklepie! Zawsze weryfikuj reguły miarą <strong>Lift</strong> (albo Leverage / Conviction).</p>
          </div>
          <p><strong>Dwie dodatkowe miary (dla ambitnych na 5.0):</strong></p>
          <ul>
            <li><strong>Leverage:</strong> <code>P(X&cup;Y) − P(X)·P(Y)</code>. Różnica zamiast ilorazu (<code>0</code> = niezależność, <code>&gt; 0</code> = dodatnia asocjacja).</li>
            <li><strong>Conviction:</strong> <code>(1 − Support(Y)) / (1 − Confidence(X&rArr;Y))</code>. Mierzy, jak bardzo reguła pomyliłaby się, gdyby X i Y były niezależne (dla idealnej reguły z Confidence=1 dąży do &infin;; uwzględnia kierunek reguły!).</li>
          </ul>
        </section>

        <section class="lesson-section" id="m10-s4">
          <h2>4. Algorytm Apriori — jak nie przeliczyć miliarda kombinacji?</h2>
          <p>Gdyby sklep miał 1000 produktów, liczba możliwych podzbiorów to <code>2¹⁰⁰⁰</code> (więcej niż atomów we wszechświecie!). Algorytm <strong>Apriori</strong> rozwiązuje to w dwóch fazach dzięki sprytnej własności:</p>
          <p><strong>Zasada antymonotoniczności wsparcia (Apriori Principle):</strong></p>
          <blockquote style="border-left: 3px solid var(--accent-indigo); padding-left: 12px; color: #c7d2fe; margin: 10px 0;">
            „Jeśli zbiór produktów jest <strong>częsty</strong> (ma Support &ge; min_sup), to wszystkie jego podzbiory też muszą być częste. I na odwrót: jeśli zbiór (np. <code>{Kawior}</code>) jest <strong>rzadki</strong>, to żaden jego większy nadzbiór (np. <code>{Kawior, Chleb}</code>) NIGDY nie będzie częsty — możemy go bezpowrotnie wyrzucić (pruning) bez zaglądania do bazy!”
          </blockquote>
          <ol>
            <li><strong>Faza 1 (Szukanie zbiorów częstych):</strong> Liczymy 1-elementowe częste <code>L₁</code> &rarr; łączymy w kandydatów <code>C₂</code> i filtrujemy do <code>L₂</code> &rarr; budujemy <code>C₃</code>, przycinamy (jeśli którykolwiek 2-elementowy podzbiór nie jest w <code>L₂</code>, kandydat odpada od razu!) i liczymy <code>L₃</code>... aż brak nowych zbiorów.</li>
            <li><strong>Faza 2 (Generowanie reguł):</strong> Z każdego częstego zbioru (np. <code>{A, B, C}</code>) tworzymy wszystkie rozbicia <code>X &rArr; (Zbiór \ X)</code> i zostawiamy te o <code>Confidence &ge; min_conf</code> (pamiętając też o sprawdzaniu Lift!).</li>
          </ol>
          <p><em>Co szybszego niż Apriori?</em> <strong>FP-Growth (Frequent Pattern Growth)</strong> — kompresuje całą bazę transakcji w drzewiastą strukturę <em>FP-Tree</em>, dzięki czemu robi tylko <strong>2 skany bazy danych</strong> i w ogóle nie generuje ogromnych zbiorów kandydatów <code>C_k</code>!</p>
        </section>

        <section class="lesson-section" id="m10-s5">
          <h2>5. Interaktywne Laboratorium: Koszyki sklepowe & Apriori</h2>
          <p>Edytuj własne paragony, zmieniaj progi <code>min_support</code> i <code>min_confidence</code>, a zobaczysz krok po kroku generowanie zbiorów częstych <code>L₁, L₂, L₃</code> oraz wyliczone reguły z wartościami Support, Confidence i Lift!</p>
          <div id="lab-apriori"></div>

          <div class="callout callout-trap" style="margin-top:20px;">
            <div class="callout-title">⚠️ Pułapki kolokwialne z Reguł Asocjacyjnych</div>
            <ul>
              <li><strong>Symetria:</strong> <code>Support({A,B})</code> i <code>Lift(A&rArr;B)</code> są symetryczne (takie same w obie strony), ale <strong>Confidence(A&rArr;B) &ne; Confidence(B&rArr;A)</strong>!</li>
              <li><strong>Czy Lift jest antymonotoniczny jak Support?</strong> NIE! Przycinanie w Apriori działa wyłącznie dzięki antymonotoniczności <strong>Supportu</strong> (wsparcia).</li>
              <li><strong>Zmienne liczbowe w Apriori:</strong> Aby użyć wieku albo ceny w regułach asocjacyjnych, trzeba je najpierw <strong>zdyskretyzować</strong> (Moduł 3) na koszyki!</li>
            </ul>
          </div>
        </section>
      `
    }
  ];

  window.PSIUM.modules.push(...modulesModels);
})();
