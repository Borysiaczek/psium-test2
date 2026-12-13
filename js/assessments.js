/* =========================================================
   PSiUM · Test 2 Mastery — Baza Pytań (55), Fiszki (42) i Ściągawka
   ========================================================= */

(function () {
  const questions = [
    // --- MODUŁ 1: Profilowanie i wizualizacja (6 pytań) ---
    {
      id: 'q1-1', moduleId: 'm1-viz',
      q: 'W firmie 9 pracowników zarabia po 5 000 zł, a prezes zarabia 200 000 zł. Która miara najlepiej oddaje typowe zarobki w tej firmie?',
      options: ['Średnia arytmetyczna', 'Rozstęp (max − min)', 'Mediana', 'Wariancja'],
      correct: 2,
      explanation: 'Mediana wynosi 5 000 zł i jest odporna na pojedynczą ekstremalną wartość (200 000 zł), podczas gdy średnia wzrosłaby do 24 500 zł.'
    },
    {
      id: 'q1-2', moduleId: 'm1-viz',
      q: 'Co oznacza pozioma/pionowa kreska wewnątrz pudełka na klasycznym wykresie pudełkowym (Boxplot)?',
      options: ['Średnią arytmetyczną', 'Modę (dominantę)', 'Medianę (Q2 / 50. percentyl)', 'Odchylenie standardowe'],
      correct: 2,
      explanation: 'Kreska w pudełku to zawsze Mediana (Q2). Krawędzie pudełka to Q1 (25%) i Q3 (75%).'
    },
    {
      id: 'q1-3', moduleId: 'm1-viz',
      q: 'Dla zbioru danych Q1 = 20, Mediana = 25, Q3 = 40. Do jakiej maksymalnej wartości może sięgać górny wąs boxplota w konwencji Tukey’a?',
      options: ['55', '60', '70', '80'],
      correct: 2,
      explanation: 'IQR = Q3 − Q1 = 40 − 20 = 20. Górny płot to Q3 + 1.5·IQR = 40 + 1.5·20 = 40 + 30 = 70 (wąs sięga ostatniego rzeczywistego punktu ≤ 70).'
    },
    {
      id: 'q1-4', moduleId: 'm1-viz',
      q: 'Którego faktu NIE odczytasz ze standardowego wykresu pudełkowego (Boxplot)?',
      options: ['Rozstępu ćwiartkowego (IQR)', 'Obecności dwumodalności (dwóch szczytów) wewnątrz rozkładu', 'Wartości odstających poza 1.5·IQR', 'Kierunku asymetrii (skośności)'],
      correct: 1,
      explanation: 'Boxplot kompresuje środkowe 50% danych w jednolite pudełko, więc ukrywa ewentualną wielomodalność — do jej wykrycia służy histogram.'
    },
    {
      id: 'q1-5', moduleId: 'm1-viz',
      q: 'Chcesz na jednym wykresie obejrzeć profile 6 cech liczbowych naraz dla kilkudziesięciu obserwacji i zobaczyć czy tworzą grupy. Który wykres wybierzesz?',
      options: ['Histogram', 'Wykres słupkowy', 'Wykres współrzędnych równoległych (Parallel Coordinates)', 'Wykres kołowy'],
      correct: 2,
      explanation: 'Wykres współrzędnych równoległych ustawia p pionowych osi obok siebie, a każda obserwacja staje się łamaną linią przechodzącą przez wszystkie wymiary.'
    },
    {
      id: 'q1-6', moduleId: 'm1-viz',
      q: 'Na mapie ciepła macierzy korelacji między X i Y widnieje wartość r = 0.00. Co to oznacza?',
      options: ['X i Y są na pewno całkowicie niezależne', 'Brak zależności LINIOWEJ (ale może istnieć silna zależność nieliniowa, np. parabola)', 'X i Y mają identyczne średnie', 'Występuje silna współliniowość'],
      correct: 1,
      explanation: 'Korelacja Pearsona wykrywa wyłącznie zależność liniową. Np. dla y = x² na symetrycznym przedziale korelacja Pearsona wynosi 0.'
    },

    // --- MODUŁ 2: Czyszczenie danych (6 pytań) ---
    {
      id: 'q2-1', moduleId: 'm2-clean',
      q: 'W ankiecie osoby o bardzo wysokich dochodach celowo nie wpisują swojego zarobku. Jaki to mechanizm braku danych?',
      options: ['MCAR (Missing Completely At Random)', 'MAR (Missing At Random)', 'MNAR (Missing Not At Random)', 'LOCF'],
      correct: 2,
      explanation: 'Prawdopodobieństwo braku zależy bezpośrednio od samej brakującej (ukrywanej) wartości — to definicja MNAR. Samo usunięcie tych wierszy zaniży średnie dochody!'
    },
    {
      id: 'q2-2', moduleId: 'm2-clean',
      q: 'Gdy braki w kolumnie „Waga” zależą wyłącznie od innej obserwowanej kolumny w tabeli (np. „Płeć”), mówimy o mechanizmie:',
      options: ['MCAR', 'MAR', 'MNAR', 'MICE'],
      correct: 1,
      explanation: 'MAR (Missing At Random): brak zależy od innych obserwowanych zmiennych, ale nie od samej brakującej wartości po uwzględnieniu tamtych zmiennych.'
    },
    {
      id: 'q2-3', moduleId: 'm2-clean',
      q: 'Dlaczego klasyczny detektor outlierów Z-score (|z| > 3) potrafi przegapić dwa identyczne ekstremalne błędy w małym zbiorze danych?',
      options: ['Bo Z-score działa tylko na danych kategorycznych', 'Przez efekt maskowania — skrajne outliery sztucznie zawyżają średnią i odchylenie standardowe s', 'Bo Z-score wymaga przynajmniej 10 000 wierszy', 'Bo Z-score ignoruje wartości ujemne'],
      correct: 1,
      explanation: 'Efekt maskowania (masking effect): outliery pompują odchylenie standardowe s, przez co ich własny z-score spada poniżej progu 3. Metody IQR i MAD są na to odporne.'
    },
    {
      id: 'q2-4', moduleId: 'm2-clean',
      q: 'Czym jest Winsorizing (capping) w obsłudze wartości odstających?',
      options: ['Usunięciem całej kolumny z outlierami', 'Przycięciem skrajnych wartości do ustalonego progu (np. 1. i 99. percentyla) bez usuwania wiersza', 'Zamianą wszystkich wartości na zera', 'Losowym przemieszaniem wierszy'],
      correct: 1,
      explanation: 'Winsorizing zastępuje wartości powyżej górnego progu wartością tego progu (i analogicznie poniżej dolnego), zachowując obserwację w zbiorze.'
    },
    {
      id: 'q2-5', moduleId: 'm2-clean',
      q: 'Dlaczego w imputacji zmiennych liczbowych o skośnym rozkładzie z outlierami wolimy medianę niż średnią?',
      options: ['Bo mediana zwiększa wariancję próby', 'Bo mediana jest odporna na outliery i leży bliżej typowej gęstości rozkładu', 'Bo średnia nie istnieje dla liczb zmiennoprzecinkowych', 'Bo mediana automatycznie usuwa duplikaty'],
      correct: 1,
      explanation: 'Średnia zostanie przeciągnięta przez ogon i outliery, wstawiając w braki nierealistycznie wysokie liczby.'
    },
    {
      id: 'q2-6', moduleId: 'm2-clean',
      q: 'Kiedy warto dodać binarną kolumnę flagi `cecha_was_missing = 1` przed imputacją?',
      options: ['Nigdy, bo to zawsze psuje model', 'Gdy podejrzewamy mechanizm MNAR — sam fakt braku niesie informację predykcyjną', 'Tylko przed uruchomieniem PCA', 'Wyłącznie przy MCAR'],
      correct: 1,
      explanation: 'Przy MNAR brak sam w sobie ma znaczenie (np. brak wyniku testu medycznego oznacza, że lekarz uznał go za zbędny lub pacjent nie przyszedł). Flaga zachowuje ten sygnał.'
    },

    // --- MODUŁ 3: Przekształcanie danych (6 pytań) ---
    {
      id: 'q3-1', moduleId: 'm3-transform',
      q: 'Masz kolumnę „Kraj”: {Polska, Niemcy, Francja} i trenujesz regresję liniową. Jak najlepiej ją zakodować?',
      options: ['Label Encoding: Polska=0, Niemcy=1, Francja=2', 'One-Hot Encoding z usunięciem jednej kolumny bazowej (k−1 kolumn)', 'One-Hot Encoding bez usuwania żadnej kolumny', 'Dyskretyzacja Equal-Width'],
      correct: 1,
      explanation: 'Kraj to zmienna nominalna (brak porządku — Label Encoding wprowadziłoby fałszywą relację Francja > Polska). Zostawiamy k−1 kolumn OHE, aby uniknąć pułapki zmiennej fikcyjnej (dummy variable trap).'
    },
    {
      id: 'q3-2', moduleId: 'm3-transform',
      q: 'Policz przeskalowaną wartość x = 30 metodą Min-Max [0, 1] dla zbioru o min = 10 i max = 50:',
      options: ['0.25', '0.50', '0.60', '0.75'],
      correct: 1,
      explanation: '(30 − 10) / (50 − 10) = 20 / 40 = 0.50.'
    },
    {
      id: 'q3-3', moduleId: 'm3-transform',
      q: 'Co stanie się z wartościami normalnych obserwacji przy skalowaniu Min-Max [0, 1], jeśli w danych pojawi się jeden ekstremalny outlier równy 1000?',
      options: ['Zostaną równomiernie rozłożone między −1 a 1', 'Zostaną ściśnięte w bardzo wąski przedział blisko 0', 'Min-Max automatycznie zignoruje outliera', 'Rozkład zmieni się na normalny'],
      correct: 1,
      explanation: 'Ponieważ max = 1000 trafia do mianownika (max − min), wszystkie normalne punkty zostają zmiażdżone tuż przy 0. Lepiej użyć wtedy RobustScaler lub Z-score.'
    },
    {
      id: 'q3-4', moduleId: 'm3-transform',
      q: 'Dla których algorytmów skalowanie cech liczbowych jest ZBĘDNE (nie zmienia podziałów modelu)?',
      options: ['K-Means i DBSCAN', 'PCA i LOF', 'Drzewa decyzyjne, Random Forest i Isolation Forest', 'Regresja Ridge i Lasso'],
      correct: 2,
      explanation: 'Algorytmy drzewiaste (w tym Isolation Forest) dzielą pojedyncze cechy progami (x < t) i są niezmiennicze na monotoniczne przeskalowanie osi.'
    },
    {
      id: 'q3-5', moduleId: 'm3-transform',
      q: 'Kiedy należy wyznaczyć parametry skalowania (min/max lub średnią i odchylenie std)?',
      options: ['Na całym zbiorze danych przed podziałem train/test', 'Wyłącznie na zbiorze treningowym (fit na train, transform na train i test)', 'Wyłącznie na zbiorze testowym', 'Osobno na train (inne min/max) i osobno na test (inne min/max)'],
      correct: 1,
      explanation: 'Zasada braku Data Leakage: nigdy nie podglądamy statystyk zbioru testowego! Inne parametry dla testu przesunęłyby też punkty w inną skalę.'
    },
    {
      id: 'q3-6', moduleId: 'm3-transform',
      q: 'Która metoda dyskretyzacji gwarantuje, że w każdym koszyku znajdzie się zbliżona liczba obserwacji nawet przy silnie skośnym rozkładzie?',
      options: ['Równa szerokość (Equal-Width)', 'Równa liczebność / kwantylowa (Equal-Frequency)', 'Min-Max', 'One-Hot Encoding'],
      correct: 1,
      explanation: 'Equal-Frequency dzieli posortowane dane według kwantyli tak, by w każdym przedziale znalazło się tyle samo (np. po 20%) próbek.'
    },

    // --- MODUŁ 4: Selekcja cech (5 pytań) ---
    {
      id: 'q4-1', moduleId: 'm4-selection',
      q: 'Czym zasadniczo różni się selekcja cech (Feature Selection) od ekstrakcji cech (Feature Extraction, np. PCA)?',
      options: ['Selekcja tworzy nowe kombinacje liniowe, a ekstrakcja wyrzuca kolumny', 'Selekcja wybiera podzbiór oryginalnych cech, a ekstrakcja przekształca je w nowe sztuczne wymiary', 'Nie ma żadnej różnicy', 'Ekstrakcja działa tylko dla tekstu'],
      correct: 1,
      explanation: 'Selekcja zachowuje oryginalne kolumny (i pełną interpretowalność), ekstrakcja (np. PCA) buduje nowe osie z kombinacji starych.'
    },
    {
      id: 'q4-2', moduleId: 'm4-selection',
      q: 'Która metoda filtrująca potrafi wykryć silną nieliniową zależność typu y = x² (gdzie korelacja Pearsona wynosi 0)?',
      options: ['Korelacja Pearsona', 'Próg wariancji', 'Informacja wzajemna (Mutual Information)', 'Skalowanie Z-score'],
      correct: 2,
      explanation: 'Mutual Information bazuje na entropii i wykrywa dowolną zależność statystyczną (liniową i nieliniową), nie tylko prostoliniową.'
    },
    {
      id: 'q4-3', moduleId: 'm4-selection',
      q: 'Jak działa Selekcja Wstecz (Backward Elimination)?',
      options: ['Startuje od pustego modelu i dokłada po jednej najlepszej cesze', 'Startuje od pełnego modelu ze wszystkimi cechami i w każdym kroku usuwa najmniej istotną', 'Zawsze usuwa dokładnie połowę cech naraz', 'Działa wyłącznie w drzewach decyzyjnych'],
      correct: 1,
      explanation: 'Backward Elimination zaczyna z kompletem cech i iteracyjnie eliminuje najgorszą cechę (np. najwyższe p-value > 0.05), aż wszystkie pozostałe są istotne.'
    },
    {
      id: 'q4-4', moduleId: 'm4-selection',
      q: 'Jaką wadę ma ważność cech liczona przez drzewo decyzyjne jako spadek nieczystości (MDI / Gini Importance)?',
      options: ['Zawsze zwraca zera', 'Faworyzuje cechy ciągłe i kategoryczne o bardzo dużej liczbie unikalnych wartości', 'Działa tylko dla danych przeskalowanych Z-score', 'Wymaga danych bez zmiennej Y'],
      correct: 1,
      explanation: 'Cechy o wielu unikalnych wartościach (np. ID lub ciągłe z szumem) dają więcej punktów podziału i łatwiej przeuczają, sztucznie zawyżając MDI. Bezpieczniejsza jest Permutation Importance.'
    },
    {
      id: 'q4-5', moduleId: 'm4-selection',
      q: 'Na czym polega Permutation Importance?',
      options: ['Na losowym przemieszaniu wartości jednej kolumny na zbiorze walidacyjnym i zmierzeniu spadku jakości modelu', 'Na policzeniu korelacji Spearmana', 'Na usunięciu cechy o najniższej wariancji', 'Na zsumowaniu wag z PCA'],
      correct: 0,
      explanation: 'Jeśli przemieszanie kolumny niszczy wynik modelu na walidacji, to model bardzo na tej cesze polegał.'
    },

    // --- MODUŁ 5: Regresja wieloraka (6 pytań) ---
    {
      id: 'q5-1', moduleId: 'm5-regression',
      q: 'W modelu Cena = 100 + 12·Metraż − 20·Dystans co oznacza współczynnik +12 przy Metrażu?',
      options: ['Każdy metr podnosi cenę o 12 niezależnie od wszystkiego', 'Wzrost metrażu o 1 jednostkę zwiększa przewidywaną cenę średnio o 12, przy założeniu stałego Dystansu (ceteris paribus)', 'Metraż jest 12 razy ważniejszy od Dystansu', 'Model ma R² = 12%'],
      correct: 1,
      explanation: 'Współczynnik βⱼ interpretujemy zawsze w warunkach ceteris paribus — przy utrzymaniu pozostałych zmiennych na stałym poziomie.'
    },
    {
      id: 'q5-2', moduleId: 'm5-regression',
      q: 'Co się stanie ze zwykłym R² oraz ze skorygowanym R²_adj, gdy do modelu regresji dorzucimy całkowicie losową kolumnę (szum)?',
      options: ['Oba wzrosną', 'Zwykłe R² nigdy nie zmaleje (lekko wzrośnie), natomiast R²_adj spadnie', 'Oba spadną do zera', 'Zwykłe R² spadnie, a R²_adj wzrośnie'],
      correct: 1,
      explanation: 'Zwykłe R² ma wadę: dodanie dowolnej zmiennej nigdy nie pogarsza SSE na treningu. R²_adj nakłada karę za liczbę cech p, więc przy bezużytecznej cesze spada.'
    },
    {
      id: 'q5-3', moduleId: 'm5-regression',
      q: 'Współczynnik VIF (Variance Inflation Factor) dla jednej z cech w regresji wyniósł 25 (Rⱼ² = 0.96). Co to oznacza?',
      options: ['Idealną niezależność cechy', 'Bardzo silną współliniowość z innymi predyktorami — wagi β są niestabilne', 'Że reszty mają rozkład normalny', 'Że model ma 96% skuteczności na teście'],
      correct: 1,
      explanation: 'VIF > 5 (a szczególnie > 10) alarmuje o silnej współliniowości. Trzeba usunąć redundantną cechę albo zastosować regularyzację (np. Ridge).'
    },
    {
      id: 'q5-4', moduleId: 'm5-regression',
      q: 'Co oznacza „lejek” (rosnący rozrzut błędów wraz ze wzrostem ŷ) na wykresie reszt regresji?',
      options: ['Idealną homoskedastyczność', 'Heteroskedastyczność — niestałą wariancję błędów', 'Zero błędów modelu', 'Zbyt małą liczbę klastrów'],
      correct: 1,
      explanation: 'Homoskedastyczność wymaga równej szerokości pasma reszt. Lejek oznacza heteroskedastyczność (np. przy większych cenach błędy są dużo większe).'
    },
    {
      id: 'q5-5', moduleId: 'm5-regression',
      q: 'Dlaczego nie wolno porównywać ważności zmiennych w modelu na podstawie surowych wartości |βⱼ|, gdy X₁ to metraż (m²), a X₂ to dochód (zł)?',
      options: ['Bo współczynniki β zależą od jednostek (skali) zmiennych — trzeba je najpierw ustandaryzować', 'Bo βⱼ są zawsze ujemne', 'Bo w regresji wielorakiej wszystkie β muszą sumować się do 1', 'Bo OLS nie wylicza β dla dochodu'],
      correct: 0,
      explanation: 'Zmiana jednostki z metrów na centymetry zmniejsza β stukrotnie, choć wpływ cechy się nie zmienił! Do porównania ważności służą standaryzowane współczynniki beta.'
    },
    {
      id: 'q5-6', moduleId: 'm5-regression',
      q: 'Czym w praktyce różni się regularyzacja Lasso (L1) od Ridge (L2) w regresji?',
      options: ['Ridge zeruje wagi słabych cech, a Lasso nie', 'Lasso (L1) potrafi wyzerować wagi słabych cech (robi selekcję cech), a Ridge (L2) tylko je zmniejsza blisko zera', 'Obie działają identycznie', 'Lasso jest metodą nienadzorowaną'],
      correct: 1,
      explanation: 'Kara L1 (|β|) prowadzi do rzadkich rozwiązań i zeruje zbędne cechy; kara L2 (β²) kurczy wagi współliniowych cech równomiernie.'
    },

    // --- MODUŁ 6: Grupowanie danych (6 pytań) ---
    {
      id: 'q6-1', moduleId: 'm6-clustering',
      q: 'Masz dwa klastry ułożone w kształt dwóch splątanych półksiężyców (bananów) oraz trochę punktów szumu. Który algorytm poradzi sobie z nimi najlepiej?',
      options: ['K-Means z k=2', 'K-Means++ z k=2', 'DBSCAN', 'Grupowanie hierarchiczne metodą Warda'],
      correct: 2,
      explanation: 'K-Means (i Ward) szukają wypukłych, kulistych klastrów i przetną półksiężyce w poprzek. DBSCAN łączy gęste regiony dowolnego kształtu i wyłapuje szum jako −1.'
    },
    {
      id: 'q6-2', moduleId: 'm6-clustering',
      q: 'W algorytmie K-Means co dokładnie robimy w dwóch naprzemiennych krokach?',
      options: ['Dzielimy dendrogram i liczymy Lift', 'Przypisujemy punkty do najbliższego centroidu, a potem przesuwamy centroid na średnią przypisanych punktów', 'Losujemy cięcia pionowe i poziome', 'Usuwamy co drugi punkt'],
      correct: 1,
      explanation: 'K-Means naprzemiennie wykonuje krok przypisania (E) i krok aktualizacji centroidów jako średnich (M), minimalizując WCSS.'
    },
    {
      id: 'q6-3', moduleId: 'm6-clustering',
      q: 'Punkt w DBSCAN ma mniej niż MinPts sąsiadów w promieniu ε, ale leży w promieniu ε pewnego punktu rdzeniowego (Core). Jak go klasyfikujemy?',
      options: ['Szum (Noise, −1)', 'Punkt brzegowy (Border point) — należy do klastra, ale sam go nie rozszerza', 'Punkt rdzeniowy (Core)', 'Centroid'],
      correct: 1,
      explanation: 'To definicja punktu brzegowego (Border point): jest osiągalny z punktu rdzeniowego, więc dostaje etykietę jego klastra, lecz nie propaguje dalej.'
    },
    {
      id: 'q6-4', moduleId: 'm6-clustering',
      q: 'Współczynnik sylwetkowy (Silhouette Score) dla pewnego punktu wynosi −0.35. Co to oznacza?',
      options: ['Punkt leży idealnie w środku swojego klastra', 'Punkt ma średnio bliżej do sąsiedniego klastra niż do własnego — prawdopodobnie jest źle przypisany', 'Liczba klastrów jest maksymalna', 'Punkt ma zerową wariancję'],
      correct: 1,
      explanation: 'Silhouette = (b − a) / max(a, b). Wartość ujemna oznacza a > b, czyli punkt jest dalej od własnego klastra niż od sąsiedniego!'
    },
    {
      id: 'q6-5', moduleId: 'm6-clustering',
      q: 'Która metoda łączenia (linkage) w grupowaniu hierarchicznym cierpi na „efekt łańcuchowy” (sklejanie klastrów przez pojedynczy mostek z szumu)?',
      options: ['Complete linkage', 'Ward linkage', 'Single linkage (najbliższy sąsiad)', 'Centroid linkage'],
      correct: 2,
      explanation: 'Single linkage mierzy odległość najbliższej pary punktów między klastrami, więc kilka punktów pomostowych potrafi połączyć dwa odległe skupiska.'
    },
    {
      id: 'q6-6', moduleId: 'm6-clustering',
      q: 'Kiedy DBSCAN zawodzi i ma problem z poprawnym podziałem?',
      options: ['Gdy klastry mają kształt pierścienia', 'Gdy w zbiorze występują klastry o drastycznie różnej gęstości (np. jeden bardzo zbity i drugi bardzo rozproszony)', 'Gdy w danych jest szum', 'Gdy nie znamy z góry liczby klastrów k'],
      correct: 1,
      explanation: 'Globalne parametry ε i MinPts nie potrafią jednocześnie dopasować się do bardzo gęstego i bardzo rzadkiego klastra.'
    },

    // --- MODUŁ 7: LOF (5 pytań) ---
    {
      id: 'q7-1', moduleId: 'm7-lof',
      q: 'Jak interpretujemy wynik LOF(A) ≈ 1.0 dla badanego punktu A?',
      options: ['A jest skrajną anomalią', 'A ma podobną lokalną gęstość jak jego k najbliższych sąsiadów (punkt normalny)', 'A jest błędem pomiaru', 'A ma LRD równe nieskończoności'],
      correct: 1,
      explanation: 'LOF = średnie LRD sąsiadów / LRD(A). Gdy gęstość punktu i jego sąsiadów jest taka sama, iloraz wynosi ok. 1 (niezależnie czy to gęsty czy rzadki klaster!).'
    },
    {
      id: 'q7-2', moduleId: 'm7-lof',
      q: 'Co w algorytmie LOF oznacza wysoka wartość LRD(A) (Local Reachability Density)?',
      options: ['Punkt A stoi bardzo daleko od sąsiadów w pustce', 'Wokół punktu A jest bardzo gęsto (sąsiedzi są bardzo blisko)', 'Punkt A ma na pewno LOF > 5', 'Parametr k był równy 0'],
      correct: 1,
      explanation: 'LRD to odwrotność średniej odległości osiągalności — małe odległości do sąsiadów dają wysoką gęstość (duże LRD).'
    },
    {
      id: 'q7-3', moduleId: 'm7-lof',
      q: 'Po co w LOF stosujemy reach-dist_k(A, B) = max(k-distance(B), d(A, B)) zamiast zwykłej odległości euklidesowej d(A, B)?',
      options: ['Aby przyspieszyć K-Means', 'Aby wygładzić zbyt małe odległości w gęstych chmurach i uniknąć dzielenia przez 0 przy duplikatach', 'Aby zamienić dane kategoryczne na liczby', 'Aby zwiększyć wrażliwość na pojedyncze duplikaty'],
      correct: 1,
      explanation: 'Jeśli dwa punkty są niemal identyczne (d ≈ 0), zwykła odwrotność d dałaby nieskończoność. Podłoga k-distance(B) stabilizuje obliczenia LRD.'
    },
    {
      id: 'q7-4', moduleId: 'm7-lof',
      q: 'Jeśli w zbiorze pojawi się mała grupka 3 bardzo podobnych anomalii blisko siebie, a w LOF ustawimy k = 2, to jaki będzie ich wynik LOF?',
      options: ['Bardzo wysoki (> 10)', 'Bliski 1 (anomalie nawzajem ukryją się jako „normalni” sąsiedzi!)', 'Ujemny', 'Równy dokładnie 0'],
      correct: 1,
      explanation: 'Dla k = 2 każdy z 3 punktów anomalnych znajdzie 2 pozostałe tuż obok siebie w tej samej gęstości i LOF wyjdzie ~1! Dlatego k nie może być za małe.'
    },
    {
      id: 'q7-5', moduleId: 'm7-lof',
      q: 'Jaka jest główna przewaga LOF nad globalnymi metodami odległościowymi (np. zwykła odległość do k-tego sąsiada)?',
      options: ['Nie wymaga skalowania cech', 'Wykrywa anomalie lokalne obok gęstego klastra, nie karząc normalnych punktów z rzadkiego klastra', 'Działa w czasie O(1)', 'Nie ma żadnego parametru k'],
      correct: 1,
      explanation: 'LOF porównuje gęstość względnie (do sąsiadów), więc punkt w rzadkim klastrze ma LOF ≈ 1, a punkt lekko odsunięty od gęstego klastra ma duży LOF.'
    },

    // --- MODUŁ 8: Isolation Forest (5 pytań) ---
    {
      id: 'q8-1', moduleId: 'm8-iforest',
      q: 'Co w Isolation Forest świadczy o tym, że punkt x jest anomalią?',
      options: ['Bardzo długa średnia ścieżka E(h(x)) do liścia', 'Bardzo KRÓTKA średnia ścieżka E(h(x)) — punkt zostaje odizolowany już po kilku losowych cięciach', 'Największa wartość wariancji', 'Największa liczba sąsiadów w promieniu ε'],
      correct: 1,
      explanation: 'Anomalie są nieliczne i odmienne (few and different), więc losowe podziały błyskawicznie odcinają je w samotności na małej głębokości.'
    },
    {
      id: 'q8-2', moduleId: 'm8-iforest',
      q: 'Obliczono Anomaly Score s(x, ψ) dla dwóch punktów: Punkt P ma s = 0.88, a Punkt Q ma s = 0.39. Który jest anomalią?',
      options: ['Punkt Q (bo bliżej 0)', 'Punkt P (bo s bliskie 1 oznacza anomalie, a s < 0.5 to punkty normalne)', 'Oba są normalne', 'Oba są anomaliami'],
      correct: 1,
      explanation: 'We wzorze s = 2^(−E(h)/c): małe h daje s → 1 (anomalia), h ≈ c daje s ≈ 0.5, a duże h daje s < 0.5 (normalny punkt).'
    },
    {
      id: 'q8-3', moduleId: 'm8-iforest',
      q: 'Dlaczego Isolation Forest buduje pojedyncze drzewa na małych podpróbkach (domyślnie ψ = 256) zamiast na całym zbiorze milionów wierszy?',
      options: ['Bo kod Pythona nie obsługuje dużych tablic', 'Aby uniknąć efektów swamping i masking (tłum normalnych punktów utrudniałby izolację) oraz uzyskać stały, błyskawiczny czas treningu', 'Bo przy dużej próbce drzewa stają się deterministyczne', 'Aby wymusić normalizację Z-score'],
      correct: 1,
      explanation: 'Podpróbkowanie ψ=256 eliminuje zalewanie anomalii przez normalne punkty (swamping) i rozbija zbite grupy anomalii (masking), a przy tym przyspiesza algorytm.'
    },
    {
      id: 'q8-4', moduleId: 'm8-iforest',
      q: 'Czy przed uruchomieniem Isolation Forest trzeba przeskalować cechy liczbowe (np. Min-Max lub Z-score)?',
      options: ['Tak, bez tego algorytm zepsuje odległości', 'Nie — losowe progi cięcia na pojedynczej cesze są całkowicie niezmiennicze na liniowe przeskalowanie osi', 'Tak, wymaga wyłącznie RobustScaler', 'Tak, wymaga One-Hot Encoding dla liczb'],
      correct: 1,
      explanation: 'Isolation Forest nie liczy żadnych odległości! W każdym węźle losuje cechę i próg z jej przedziału [min, max], więc jednostki nie mają znaczenia.'
    },
    {
      id: 'q8-5', moduleId: 'm8-iforest',
      q: 'Jakie jest znane ograniczenie klasycznego Isolation Forest w przestrzeni 2D/wielowymiarowej?',
      options: ['Działa tylko dla jednej cechy', 'Cięcia są zawsze równoległe do osi (prostopadłe), co tworzy fałszywe „duchy” przy ukośnych lub wklęsłych chmurach danych', 'Nie działa dla danych powyżej 1000 wierszy', 'Zwraca ujemne długości ścieżek'],
      correct: 1,
      explanation: 'Standardowy Isolation Forest tnie wzdłuż osi współrzędnych (q < p), co tworzy prostokątne obszary ślepe na ukośne korelacje (naprawia to Extended Isolation Forest).'
    },

    // --- MODUŁ 9: PCA (5 pytań) ---
    {
      id: 'q9-1', moduleId: 'm9-pca',
      q: 'Dlaczego przed uruchomieniem PCA niemal zawsze obowiązkowo wykonujemy standaryzację (Z-score)?',
      options: ['Aby wymusić rozkład normalny na każdą cechę', 'Bo PCA szuka kierunków maksymalnej wariancji — bez standaryzacji cecha o największych liczbach (np. zarobki w groszach) zdominuje PC1', 'Aby zamienić wartości ujemne na dodatnie', 'PCA nie przyjmuje liczb zmiennoprzecinkowych'],
      correct: 1,
      explanation: 'Wariancja zależy od kwadratu skali! Zmienna w tysiącach ma milion razy większą wariancję niż zmienna w przedziale [0,1]. Z-score wyrównuje wariancję każdej cechy do 1.'
    },
    {
      id: 'q9-2', moduleId: 'm9-pca',
      q: 'Mamy 5 ustandaryzowanych cech. Wartości własne z PCA to: λ₁=2.5, λ₂=1.3, λ₃=0.7, λ₄=0.3, λ₅=0.2. Ile procent wariancji wyjaśniają 2 pierwsze składowe razem?',
      options: ['38%', '50%', '76%', '88%'],
      correct: 2,
      explanation: 'Suma wartości własnych = 2.5 + 1.3 + 0.7 + 0.3 + 0.2 = 5.0 (= liczba cech). (2.5 + 1.3) / 5.0 = 3.8 / 5.0 = 0.76 = 76%.'
    },
    {
      id: 'q9-3', moduleId: 'm9-pca',
      q: 'Ile składowych głównych zaleca zostawić kryterium Kaisera dla powyższych wartości własnych (2.5, 1.3, 0.7, 0.3, 0.2)?',
      options: ['1 składową', '2 składowe (tylko te z λ > 1)', '3 składowe', 'Wszystkie 5'],
      correct: 1,
      explanation: 'Kryterium Kaisera (dla danych po standaryzacji) mówi: zostawiamy składowe o wartości własnej λ > 1 (wyjaśniające więcej niż pojedyncza zmienna wejściowa). Tutaj 2.5 > 1 i 1.3 > 1.'
    },
    {
      id: 'q9-4', moduleId: 'm9-pca',
      q: 'Jaka jest korelacja między nowymi składowymi głównymi PC1, PC2 i PC3 wyznaczonymi przez PCA?',
      options: ['Bliska +1', 'Dokładnie 0 (są ortogonalne i nieskorelowane)', 'Bliska −1', 'Zależy od liczby wierszy'],
      correct: 1,
      explanation: 'Wektory własne symetrycznej macierzy kowariancji są wzajemnie prostopadłe (ortogonalne), więc nowe cechy PC1..PCk są nieskorelowane (eliminuje to współliniowość!).'
    },
    {
      id: 'q9-5', moduleId: 'm9-pca',
      q: 'Dlaczego redukcja wymiarowości przez PCA może czasem POGORSZYĆ klasyfikację (Y)?',
      options: ['Bo PCA zawsze zwiększa liczbę kolumn', 'Bo PCA jest metodą nienadzorowaną (nie patrzy na Y) i kierunek najlepiej rozróżniający klasy może mieć małą wariancję i zostać odrzucony', 'Bo PCA usuwa losowe wiersze', 'Bo PCA nie działa dla 2 wymiarów'],
      correct: 1,
      explanation: 'PCA maksymalizuje wariancję X, nie separację klas Y. Jeśli sygnał klasowy leży wzdłuż osi o małym rozrzucie, PCA może go uciąć.'
    },

    // --- MODUŁ 10: Reguły asocjacyjne (5 pytań) ---
    {
      id: 'q10-1', moduleId: 'm10-apriori',
      q: 'W 100 koszykach Chleb był w 50, Masło w 40, a oba naraz w 30 koszykach. Ile wynosi Confidence(Chleb ⇒ Masło)?',
      options: ['0.30 (30%)', '0.60 (60%)', '0.75 (75%)', '1.50'],
      correct: 1,
      explanation: 'Confidence(Chleb ⇒ Masło) = P(Chleb ∩ Masło) / P(Chleb) = 30 / 50 = 0.60 (60%). Uwaga: w drugą stronę Conf(Masło ⇒ Chleb) = 30/40 = 0.75!'
    },
    {
      id: 'q10-2', moduleId: 'm10-apriori',
      q: 'Dla tych samych danych (N=100, Chleb=50, Masło=40, oba=30) ile wynosi Lift(Chleb ⇒ Masło)?',
      options: ['0.60', '1.00', '1.50', '2.00'],
      correct: 2,
      explanation: 'Lift = Confidence(Chleb ⇒ Masło) / Support(Masło) = 0.60 / 0.40 = 1.50 (> 1, czyli pozytywna zależność!).'
    },
    {
      id: 'q10-3', moduleId: 'm10-apriori',
      q: 'Reguła {A} ⇒ {B} ma bardzo wysokie Confidence = 0.85, ale Lift = 0.89. Jak należy ją ocenić?',
      options: ['Jako rewelacyjną regułę do promocji w pakiecie', 'Jako pułapkę — B jest bardzo popularne ogólnie (Support(B) ≈ 0.95), a zakup A wręcz lekko obniża szansę na B!', 'Jako dowód przyczynowości A → B', 'Taka sytuacja jest matematycznie niemożliwa'],
      correct: 1,
      explanation: 'Lift < 1 oznacza ujemną asocjację (rzadziej razem niż przy niezależności). Wysokie Confidence wynikało wyłącznie z ogromnej popularności samego produktu B.'
    },
    {
      id: 'q10-4', moduleId: 'm10-apriori',
      q: 'Na czym polega zasada antymonotoniczności (Apriori Principle) przyspieszająca algorytm Apriori?',
      options: ['Jeśli zbiór X jest rzadki (Support < min_sup), to żaden jego nadzbiór nie może być częsty i można go od razu przyciąć', 'Jeśli Confidence(A⇒B) < 0.5, to Lift też < 0.5', 'Każdy zbiór 3-elementowy ma większy Support niż jego podzbiory', 'Algorytm sortuje transakcje alfabetycznie'],
      correct: 0,
      explanation: 'Support nigdy nie może wzrosnąć po dodaniu kolejnego produktu do zbioru: Sup(A∪B) ≤ Sup(A). Dzięki temu odrzucenie rzadkich podzbiorów przycina wykładniczo drzewo kandydatów.'
    },
    {
      id: 'q10-5', moduleId: 'm10-apriori',
      q: 'Która z poniższych miar reguł asocjacyjnych jest SYMETRYCZNA (taka sama dla X⇒Y oraz Y⇒X)?',
      options: ['Tylko Confidence', 'Confidence oraz Conviction', 'Support(X∪Y) oraz Lift(X⇒Y)', 'Żadna z powyższych'],
      correct: 2,
      explanation: 'Zarówno Support(X∪Y), jak i Lift = P(X∪Y)/(P(X)·P(Y)) nie zmieniają się po zamianie X i Y miejscami. Confidence jest asymetryczne!'
    }
  ];

  const flashcards = [
    { cat: 'Dział I · Wizualizacja', front: 'Kwartet Anscombe’a', back: '4 zupełnie różne zbiory danych o identycznej średniej, wariancji i korelacji (0.816) — dowód na to, że dane trzeba zawsze wizualizować, a nie tylko liczyć statystyki.' },
    { cat: 'Dział I · Wizualizacja', front: 'Korelacja Pearsona = 0 — co to znaczy?', back: 'Brak zależności LINIOWEJ między X i Y. Nadal może istnieć silna zależność nieliniowa (np. parabola y = x²).' },
    { cat: 'Dział I · Wizualizacja', front: 'Histogram vs Wykres słupkowy', back: 'Histogram: 1 zmienna ciągła pocięta na stykające się biny (kolejności nie wolno zmieniać). Wykres słupkowy: zmienna kategoryczna z przerwami między słupkami.' },
    { cat: 'Dział I · Wizualizacja', front: 'Elementy Boxplota (Tukey)', back: 'Pudełko: Q1 do Q3 (wysokość = IQR). Kreska w środku: MEDIANA (Q2). Wąsy: do najdalszego punktu w granicach [Q1 − 1.5·IQR, Q3 + 1.5·IQR]. Kropki poza wąsami: outliery.' },
    { cat: 'Dział I · Wizualizacja', front: 'Wykres współrzędnych równoległych', back: 'Pionowe osie ustawione równolegle obok siebie. Każda obserwacja to łamana linia. Pozwala widzieć klastry i korelacje w p > 3 wymiarach (wymaga skalowania osi!).' },
    { cat: 'Dział I · Wizualizacja', front: 'Skośność prawostronna (dodatnia)', back: 'Długi ogon ciągnie się w PRAWO (np. zarobki). Typowa kolejność miar: Moda < Mediana < Średnia.' },
    { cat: 'Dział I · Czyszczenie', front: 'MCAR vs MAR vs MNAR', back: 'MCAR: brak całkowicie losowy. MAR: brak zależy od INNEJ obserwowanej kolumny (np. Płeć). MNAR: brak zależy od samej brakującej wartości (np. ukrywanie wysokich zarobków).' },
    { cat: 'Dział I · Czyszczenie', front: 'Efekt maskowania (Masking Effect)', back: 'Gdy ekstremalne outliery (lub kilka naraz) tak mocno zawyżają średnią i odchylenie std s, że żaden z nich nie przekracza progu |Z| > 3. Rozwiązanie: użyj odpornych metod IQR lub MAD.' },
    { cat: 'Dział I · Czyszczenie', front: 'Wzór na zmodyfikowany Z-score (MAD)', back: 'MAD = median(|x − Me|); M_i = 0.6745 · (x_i − Me) / MAD. Próg outliera: |M_i| > 3.5. Całkowicie odporny na outliery.' },
    { cat: 'Dział I · Czyszczenie', front: 'Winsorizing (Capping)', back: 'Przycięcie wartości odstających do określonego progu (np. 1. i 99. percentyla) zamiast usuwania całych wierszy.' },
    { cat: 'Dział I · Czyszczenie', front: 'Imputacja KNN vs Średnia', back: 'Średnia zmniejsza wariancję i psuje korelacje. Imputacja KNN znajduje k najbardziej podobnych wierszy wg innych cech (po skalowaniu!) i zachowuje zależności między kolumnami.' },
    { cat: 'Dział I · Przekształcanie', front: 'One-Hot Encoding & Dummy Variable Trap', back: 'Tworzy kolumny 0/1 dla kategorii nominalnych. Aby uniknąć idealnej współliniowości w regresji (suma kolumn = 1), wyrzucamy 1 kolumnę (k − 1 kolumn).' },
    { cat: 'Dział I · Przekształcanie', front: 'Ordinal/Label Encoding — kiedy wolno?', back: 'Tylko dla zmiennych PORZĄDKOWYCH (S < M < L < XL) lub etykiety Y. Dla miast/kolorów wprowadza sztuczną matematyczną kolejność.' },
    { cat: 'Dział I · Przekształcanie', front: 'Skalowanie Min-Max vs Z-score vs Robust', back: 'Min-Max: (x−min)/(max−min) → [0,1], bardzo wrażliwy na outliery. Z-score: (x−x̄)/s → śr=0, sd=1. RobustScaler: (x−Me)/IQR → odporny na outliery.' },
    { cat: 'Dział I · Przekształcanie', front: 'Data Leakage przy skalowaniu/imputacji', back: 'Parametry (min, max, średnia, mediana) wyznaczamy ZAWSZE wyłącznie na zbiorze treningowym (fit na train, transform na train i test).' },
    { cat: 'Dział I · Przekształcanie', front: 'Algorytmy niewymagające skalowania', back: 'Drzewa decyzyjne, Random Forest, XGBoost, Isolation Forest, Naiwny Bayes, Apriori (nie opierają się na odległościach ani gradiencie).' },
    { cat: 'Dział I · Przekształcanie', front: 'Dyskretyzacja Equal-Width vs Equal-Freq', back: 'Equal-Width: równe szerokości przedziałów (wrażliwa na outliery). Equal-Freq (kwantylowa): równa liczba próbek w każdym przedziale.' },
    { cat: 'Dział I · Selekcja cech', front: 'Selekcja vs Ekstrakcja cech', back: 'Selekcja wybiera podzbiór istniejących kolumn (zachowuje interpretowalność). Ekstrakcja (np. PCA) tworzy nowe sztuczne cechy z kombinacji starych.' },
    { cat: 'Dział I · Selekcja cech', front: 'Filter vs Wrapper vs Embedded', back: 'Filter: szybkie testy statystyczne bez modelu (korelacja, MI, χ²). Wrapper: testuje podzbiory prawdziwym modelem (Forward/Backward/RFE). Embedded: wbudowane w trening (Drzewa, Lasso L1).' },
    { cat: 'Dział I · Selekcja cech', front: 'Forward Selection vs Backward Elimination', back: 'Forward: start od 0 cech, dokłada najlepszą. Backward: start od wszystkich p cech, wyrzuca najsłabszą (widzi interakcje od startu, ale nie działa gdy p > n).' },
    { cat: 'Dział I · Selekcja cech', front: 'MDI (Gini Importance) vs Permutation Importance', back: 'MDI liczy spadek nieczystości w drzewie (faworyzuje cechy o wielu unikalnych wartościach). Permutation Importance miesza kolumnę na walidacji i mierzy spadek metryki.' },
    { cat: 'Dział II · Regresja', front: 'Zasada ceteris paribus w regresji wielorakiej', back: 'βⱼ mówi o ile zmieni się przewidywane y przy wzroście xⱼ o 1, przy założeniu że WSZYSTKIE pozostałe cechy w modelu są stałe.' },
    { cat: 'Dział II · Regresja', front: 'OLS (Ordinary Least Squares)', back: 'Metoda Najmniejszych Kwadratów — dobiera wagi β tak, by zminimalizować SSE = Σ(yᵢ − ŷᵢ)².' },
    { cat: 'Dział II · Regresja', front: 'R² vs Skorygowane R²_adj', back: 'Zwykłe R² nigdy nie maleje po dodaniu nawet losowego szumu. R²_adj = 1 − (1−R²)·(n−1)/(n−p−1) karze za liczbę cech p i spada, gdy nowa cecha nie wnosi realnej poprawy.' },
    { cat: 'Dział II · Regresja', front: 'Test F vs Testy t w regresji', back: 'Test F sprawdza czy cały model jest lepszy niż brak cech (H₀: wszystkie βⱼ = 0). Test t bada pojedynczą cechę (H₀: βⱼ = 0).' },
    { cat: 'Dział II · Regresja', front: 'VIF (Variance Inflation Factor)', back: 'VIFⱼ = 1 / (1 − Rⱼ²). Mierzy współliniowość j-tej cechy z resztą cech. VIF > 5 lub 10 = alarm współliniowości (niestabilne wagi β).' },
    { cat: 'Dział II · Regresja', front: 'Homoskedastyczność', back: 'Założenie stałej wariancji reszt w całym zakresie predykcji ŷ. „Lejek” na wykresie reszt oznacza heteroskedastyczność.' },
    { cat: 'Dział III · Clustering', front: 'K-Means: kroki i ograniczenia', back: '1. Inicjalizacja (k-means++) 2. Przypisanie do najbliższego centroidu 3. Przesunięcie centroidu na średnią. Wady: wymaga k, tylko kuliste klastry, wrażliwy na outliery i skalę.' },
    { cat: 'Dział III · Clustering', front: 'Elbow Method (WCSS) i Silhouette Score', back: 'WCSS: suma kwadratów odległości do centroidów (szukamy zgięcia). Silhouette ∈ [−1, +1]: (b−a)/max(a,b), im bliżej +1 tym lepsza spójność i separacja.' },
    { cat: 'Dział III · Clustering', front: 'Linkage w grupowaniu hierarchicznym', back: 'Single: min odległość (efekt łańcuchowy). Complete: max odległość (zwarte kulki). Ward: minimalizuje wzrost WCSS (zwykle najrówniejsze klastry).' },
    { cat: 'Dział III · Clustering', front: 'DBSCAN: Core, Border, Noise', back: 'Core: ≥ MinPts w promieniu ε. Border: < MinPts, ale w ε od Core. Noise (−1): reszta. Radzi sobie z dowolnym kształtem klastrów i szumem, ale nie z różną gęstością!' },
    { cat: 'Dział III · LOF', front: 'Idea Local Outlier Factor (LOF)', back: 'Porównuje lokalną gęstość wokół punktu (LRD) ze średnią gęstością jego k najbliższych sąsiadów. Wykrywa anomalie lokalne obok gęstego klastra.' },
    { cat: 'Dział III · LOF', front: 'Reachability distance w LOF', back: 'reach-dist_k(A, B) = max(k-distance(B), d(A, B)). Wygładza bliskie odległości wewnątrz gęstych grup i zapobiega dzieleniu przez zero.' },
    { cat: 'Dział III · LOF', front: 'Interpretacja wyniku LOF', back: 'LOF < 1: punkt głęboko w gęstym rdzeniu. LOF ≈ 1: normalny punkt (gęstość jak u sąsiadów). LOF ≫ 1: lokalny outlier!' },
    { cat: 'Dział III · iForest', front: 'Zasada Isolation Forest („Few and Different”)', back: 'Zamiast modelować normalność, tnie dane losowo (losowa cecha i próg). Anomalie zostają odizolowane w niewielu cięciach (krótka ścieżka h(x)).' },
    { cat: 'Dział III · iForest', front: 'Anomaly Score s(x, ψ) w Isolation Forest', back: 's = 2^(−E(h(x))/c(ψ)). s → 1: pewna anomalia (krótka ścieżka). s ≈ 0.5: przeciętny. s < 0.5: normalny punkt (głęboko w klastrze).' },
    { cat: 'Dział III · iForest', front: 'Dlaczego ψ = 256 w Isolation Forest?', back: 'Mała podpróbka eliminuje zjawiska Swamping (normalne punkty zalewają anomalię) i Masking (grupa anomalii wzajemnie się zasłania) oraz daje liniową złożoność.' },
    { cat: 'Dział III · PCA', front: 'Co maksymalizuje PCA?', back: 'Kierunek nowej osi PC1 maksymalizuje wariancję rzutowanych danych (co jest równoważne minimalizacji sumy kwadratów błędów rekonstrukcji).' },
    { cat: 'Dział III · PCA', front: 'Kryterium Kaisera i Scree Plot', back: 'Scree Plot: szukamy „łokcia” wartości własnych λ. Kryterium Kaisera (po Z-score!): zostawiamy składowe główne z wartością własną λ > 1.' },
    { cat: 'Dział III · Asocjacje', front: 'Support, Confidence, Lift (wzory)', back: 'Sup(X∪Y) = P(X∩Y). Conf(X⇒Y) = P(X∩Y)/P(X) [niesymetryczne!]. Lift(X⇒Y) = Conf(X⇒Y)/P(Y) = P(X∩Y)/(P(X)P(Y)) [symetryczny!].' },
    { cat: 'Dział III · Asocjacje', front: 'Interpretacja miary Lift', back: 'Lift = 1: niezależność. Lift > 1: współwystępują częściej niż losowo (dobra reguła!). Lift < 1: ujemna zależność / substytucja (pułapka przy wysokim Confidence!).' },
    { cat: 'Dział III · Asocjacje', front: 'Zasada antymonotoniczności Apriori', back: 'Każdy podzbiór częstego zbioru też jest częsty; jeśli zbiór jest rzadki, żaden jego nadzbiór nie może być częsty (można go od razu przyciąć). FP-Growth unika generowania kandydatów C_k.' }
  ];

  const cheatsheetHTML = `
    <div class="module-hero">
      <div class="module-breadcrumbs"><span class="badge-section">⚡ Karta Powtórkowa na Test 2</span></div>
      <h1 class="module-title">Ściągawka & Wzory na 5.0</h1>
      <p class="module-lead">Wszystkie wzory, progi decyzyjne, wymagania skalowania i klasyczne pułapki z całego zakresu Testu 2 w jednym miejscu do powtórki na 15 minut przed kolokwium.</p>
    </div>

    <section class="lesson-section">
      <h2>1. Zbiór najważniejszych wzorów</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Pojęcie</th><th>Wzór</th><th>Progi / Interpretacja</th></tr></thead>
          <tbody>
            <tr><td><strong>IQR i Płoty Tukey’a</strong></td><td><code>IQR = Q3 − Q1</code><br><code>[Q1 − 1.5·IQR, Q3 + 1.5·IQR]</code></td><td>Odporne na outliery; poza płotami = outliery.</td></tr>
            <tr><td><strong>Min-Max [0, 1]</strong></td><td><code>(x − min) / (max − min)</code></td><td>Zamyka w [0, 1], bardzo wrażliwe na outliery!</td></tr>
            <tr><td><strong>Z-score (Standaryzacja)</strong></td><td><code>(x − x̄) / s</code></td><td>Średnia=0, std=1; jako detektor outliera: <code>|z| &gt; 3</code>.</td></tr>
            <tr><td><strong>MAD (Modified Z)</strong></td><td><code>0.6745 · (x − Me) / median(|x − Me|)</code></td><td>Odporny na maskowanie; outlier gdy <code>|M| &gt; 3.5</code>.</td></tr>
            <tr><td><strong>R² skorygowane</strong></td><td><code>1 − (1 − R²) · (n − 1) / (n − p − 1)</code></td><td>Rośnie tylko gdy nowa cecha realnie pomaga.</td></tr>
            <tr><td><strong>VIF (Współliniowość)</strong></td><td><code>1 / (1 − Rⱼ²)</code></td><td><code>VIF = 1</code> ideał; <code>&gt; 5..10</code> silna współliniowość.</td></tr>
            <tr><td><strong>Silhouette Score</strong></td><td><code>(b − a) / max(a, b)</code></td><td><code>+1</code> ideał; <code>0</code> na granicy; <code>&lt; 0</code> zły klaster.</td></tr>
            <tr><td><strong>LOF (Local Outlier Factor)</strong></td><td><code>śr_LRD(sąsiadów) / LRD(A)</code></td><td><code>≈ 1</code> normalny; <code>&lt; 1</code> gęsty rdzeń; <code>&gg; 1</code> anomalia.</td></tr>
            <tr><td><strong>Isolation Forest Score</strong></td><td><code>s = 2^(−E(h(x)) / c(ψ))</code></td><td><code>&rarr; 1</code> anomalia; <code>≈ 0.5</code> niejasny; <code>&lt; 0.5</code> normalny.</td></tr>
            <tr><td><strong>PCA Wyjaśniona Wariancja</strong></td><td><code>&lambda;ⱼ / &sum;&lambda;ᵢ</code> (po Z-score: <code>&sum;&lambda;ᵢ = p</code>)</td><td>Kryterium Kaisera: zostaw <code>&lambda; &gt; 1</code>.</td></tr>
            <tr><td><strong>Reguły asocjacyjne</strong></td><td><code>Sup(X∪Y) = P(X∩Y)</code><br><code>Conf(X⇒Y) = P(X∩Y)/P(X)</code><br><code>Lift = Conf / P(Y)</code></td><td>Conf asymetryczne; Lift symetryczny.<br><code>Lift &gt; 1</code> pozytywna, <code>= 1</code> brak, <code>&lt; 1</code> ujemna.</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="lesson-section">
      <h2>2. Ściągawka decyzyjna: Czy wymaga skalowania? Co wybrać?</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Algorytm / Metoda</th><th>Typ</th><th>Wymaga skalowania?</th><th>Wrażliwy na outliery?</th><th>Główna pułapka</th></tr></thead>
          <tbody>
            <tr><td><strong>Regresja wieloraka (OLS)</strong></td><td>Nadzorowana</td><td>Nie (dla prognoz), TAK (dla Ridge/Lasso/porównania β)</td><td>Tak (dźwignia)</td><td>Współliniowość (VIF), heteroskedastyczność, R² rośnie od szumu</td></tr>
            <tr><td><strong>K-Means</strong></td><td>Klasteryzacja</td><td><strong>TAK!</strong></td><td>Tak (ciągną centroid)</td><td>Tylko kuliste klastry, wymaga k z góry</td></tr>
            <tr><td><strong>Hierarchiczne (Ward)</strong></td><td>Klasteryzacja</td><td><strong>TAK!</strong></td><td>Tak</td><td>Złożoność O(n²–n³); Single linkage = efekt łańcuchowy</td></tr>
            <tr><td><strong>DBSCAN</strong></td><td>Klasteryzacja</td><td><strong>TAK!</strong></td><td><strong>NIE</strong> (oznacza jako −1)</td><td>Słaby przy klastrach o różnej gęstości!</td></tr>
            <tr><td><strong>LOF</strong></td><td>Anomalie</td><td><strong>TAK!</strong></td><td>Szuka lokalnych</td><td>Za małe k ukrywa mini-klastry anomalii; wolny O(n²)</td></tr>
            <tr><td><strong>Isolation Forest</strong></td><td>Anomalie</td><td><strong>NIE!</strong></td><td>Szuka szybkim cięciem</td><td>Cięcia równoległe do osi; podpróbka ψ=256 przeciw swamping/masking</td></tr>
            <tr><td><strong>PCA</strong></td><td>Redukcja wym.</td><td><strong>TAK (Z-score)!</strong></td><td>Tak</td><td>Nienadzorowane (ignoruje Y), tylko liniowe zależności</td></tr>
            <tr><td><strong>Drzewa / Random Forest</strong></td><td>Selekcja / ML</td><td><strong>NIE!</strong></td><td>Mało wrażliwe</td><td>MDI faworyzuje cechy o wielu unikalnych wartościach</td></tr>
            <tr><td><strong>Apriori</strong></td><td>Asocjacje</td><td>Nie (wymaga dyskretyzacji!)</td><td>Filtruje przez min_sup</td><td>Wysokie Confidence przy niskim Lift (< 1) to pułapka!</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  `;

  window.PSIUM.questions = questions;
  window.PSIUM.flashcards = flashcards;
  window.PSIUM.cheatsheet = cheatsheetHTML;
})();
