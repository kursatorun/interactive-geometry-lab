"use strict";

(() => {
  const M = window.GeometryMath;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const SVG_NS = "http://www.w3.org/2000/svg";
  const GRAPH = { width: 560, height: 440, left: 90, right: 90, top: 30, bottom: 30, range: 10 };
  const STORAGE = { settings: "geometry-lab-settings-v2", progress: "geometry-lab-progress-v2" };
  let language = "en";
  let theme = "dark";
  let toastTimer;

  const text = {
    en: {
      skip: "Skip to content", course: "LEARNING PATH", navHome: "Overview", navCoordinates: "Coordinates", navLines: "Lines", navCircles: "Circles", navConics: "Conic sections", navVectors: "Vectors", navQuiz: "Knowledge check", progressLabel: "YOUR PROGRESS", progressEmpty: "Complete a quiz to start tracking.", courseFooter: "FIRST-YEAR CS · ANALYTICAL GEOMETRY", breadcrumbCourse: "Analytical geometry", languageLabel: "Language", darkTheme: "Dark", lightTheme: "Light", switchLight: "Switch to light theme", switchDark: "Switch to dark theme", menuOpen: "Open navigation", menuClose: "Close navigation", overviewEyebrow: "VIZJA UNIVERSITY · COMPUTER SCIENCE", heroTitle: "See the math.<br><span>Move the ideas.</span>", heroLede: "A visual, hands-on guide to analytical geometry. Explore points, lines, curves, and vectors—and build an intuition you can use in code.", startLearning: "Start learning", interactiveModels: "5 INTERACTIVE MODULES", freeOpen: "FREE & OPEN", learningGoals: "WHAT YOU’LL LEARN", objectivesTitle: "From coordinates to curves", objectiveOneTitle: "Read a coordinate plane", objectiveOneText: "Locate points, identify quadrants, and calculate distance and midpoint.", objectiveTwoTitle: "Understand relationships", objectiveTwoText: "Compare lines, classify intersections, and explore circle geometry.", objectiveThreeTitle: "Model mathematical objects", objectiveThreeText: "Explore conic sections and perform vector operations visually.", studyPath: "STUDY PATH", chooseModule: "Choose a module to begin", moduleCoordDesc: "Position, distance & midpoint", moduleLinesDesc: "Slope, equations & intersections", moduleCircleDesc: "Center, radius & position", moduleConicDesc: "Parabola, ellipse & hyperbola", moduleVectorDesc: "Magnitude, products & angles", coordinateOverline: "THE CARTESIAN PLANE", coordinateTitle: "Where is the point?", coordinateTheory: "A Cartesian plane uses two number lines that meet at the origin. A point (x, y) moves x units horizontally, then y units vertically. The signs of x and y identify its quadrant.", liveGraph: "LIVE GRAPH", coordinateGraphTitle: "Drag a point to explore", zoomOut: "Zoom out", zoomIn: "Zoom in", resetView: "Reset view", coordinateSvgTitle: "Interactive Cartesian coordinate plane", coordinateSvgDesc: "Drag point A or B with a mouse or touch. Drag the background to pan, or use the controls to zoom.", snapGrid: "Snap to grid", graphHint: "Drag points · drag empty space to pan · scroll to zoom", pointCoordinates: "POINT COORDINATES", adjustPoints: "Adjust the points", reset: "Reset", distance: "DISTANCE", midpoint: "MIDPOINT", calculationSteps: "CALCULATION STEPS", keyFormulas: "KEY FORMULAS", coordinateExample: "Example: A(−3, 1), B(4, 5) → d = √65 ≈ 8.06 and M = (0.5, 3).", lineOverline: "SLOPE & INTERSECTIONS", lineTitle: "How do lines relate?", lineTheory: "A line through two distinct points has slope rise/run. Two non-vertical lines are parallel when their slopes match, and perpendicular when their slopes multiply to −1. Vertical lines have undefined slope.", lineGraphTitle: "Compare two lines", lineHint: "Enter two points for L₁ and slope/intercept for L₂", lineParameters: "LINE PARAMETERS", lineOneHeading: "Line 1 through A and B", lineTwoHeading: "LINE 2 · SLOPE-INTERCEPT FORM", vertical: "Vertical", lineOneEquation: "L₁ EQUATION", lineTwoEquation: "L₂ EQUATION", relationship: "RELATIONSHIP", lineExample: "Example: through (0, 1) with slope 2 → y = 2x + 1.", circleOverline: "CENTER & RADIUS", circleTitle: "Every point, equally close.", circleTheory: "A circle is the set of points a fixed distance r from its center (h, k). Compare any test point’s distance from the center with r to tell if it lies inside, on, or outside.", circleGraphTitle: "Explore the radius", circleParameters: "CIRCLE PARAMETERS", setCenterRadius: "Set center, radius & test point", testPoint: "TEST POINT P", circleEquation: "STANDARD EQUATION", pointPosition: "POINT POSITION", distanceFromCenter: "Distance to center", circleArea: "Area", circumference: "Circumference", circleAndPoint: "Circle and test point", circleHint: "All distances use the same scale.", circleExample: "Example: center (2, −1), r = 3 → (x − 2)² + (y + 1)² = 9.", conicOverline: "CURVES DEFINED BY DISTANCE", conicTitle: "One focus, two foci, or a difference.", conicTheory: "Conic sections are curves described by second-degree equations. A parabola tracks equal distance from a focus and a directrix; an ellipse has a constant sum of distances to two foci; a hyperbola has a constant absolute difference.", conicGraphTitle: "See the curve take shape", conicParameters: "CONIC PARAMETERS", chooseConic: "Choose a curve and parameters", curveType: "Curve type", parabola: "Parabola", ellipse: "Ellipse", hyperbola: "Hyperbola", orientation: "Orientation", horizontal: "Horizontal", conicHint: "Graph window: −10 to 10 on each axis.", equation: "EQUATION", standardForms: "STANDARD FORMS", conicExample: "Example: y = (x − 1)² + 2 has vertex (1, 2) and opens upward.", vectorOverline: "DIRECTION & MAGNITUDE", vectorTitle: "Arrows that do arithmetic.", vectorTheory: "A vector has both magnitude and direction. Add vectors component by component. The dot product connects components to the angle: A · B = |A||B| cos θ. A zero vector has no defined angle.", vectorGraphTitle: "See the resultant vector", vectorComponents: "VECTOR COMPONENTS", setVectors: "Set vectors A and B", displayOperation: "Show resultant", addition: "A + B (addition)", subtraction: "A − B (subtraction)", magnitudeA: "|A| MAGNITUDE", magnitudeB: "|B| MAGNITUDE", resultantVector: "Resultant", resultant: "resultant", vectorHint: "Vector tails share the origin.", vectorExample: "Example: A = (3, 2), B = (1, 4) → A + B = (4, 6), A · B = 11.", quizOverline: "PRACTICE & REFLECT", quizTitle: "Check your understanding", quizIntro: "Choose a difficulty and topic, then try a fresh set of questions. Feedback explains the reasoning, not just the answer.", difficulty: "Difficulty", allLevels: "All levels", easy: "Easy", medium: "Medium", hard: "Hard", topic: "Topic", allTopics: "All topics", startQuiz: "Start 10-question quiz", savedLocally: "SAVED ON THIS DEVICE", learningProgress: "Learning progress", progressPrivacy: "Your quiz history stays in this browser. No account needed.", quizzesCompleted: "Quizzes completed", bestScore: "Best score", topicPerformance: "TOPIC PERFORMANCE", clearProgress: "Clear saved progress", nextQuestion: "Next question", tryAgain: "Try another set", footerCourse: "· VIZJA UNIVERSITY · COMPUTER SCIENCE", aboutProject: "About this project", footerTagline: "LEARN BY MOVING THE MATH", noAttempts: "No completed quizzes yet.", noTopicResults: "Answer a quiz to see topic results.", selectedQuestions: "{count} questions will be selected from {available} available.", questionCount: "QUESTION {current} OF {total}", quizScore: "Score: {score}", correct: "Correct!", notQuite: "Not quite.", finalScore: "You scored {score} out of {total} ({percent}%).", topicResult: "{topic}: {correct}/{total}", perfect: "Excellent work!", keepPracticing: "Good progress—keep practising.", retryPrompt: "Choose a new difficulty or topic to try another set.", progressCleared: "Saved learning progress cleared.", storageError: "Browser storage is unavailable. Progress will not persist after closing this page.", invalidValue: "{field} must be a finite number between {min} and {max}.", identicalPoints: "These points are identical. The distance is zero; a line through one point is not unique.", axisOrigin: "Origin", xAxis: "x-axis", yAxis: "y-axis", quadrant: "Quadrant {value}", pointOnAxis: "On the {axis}", circleInside: "Inside", circleOn: "On the circle", circleOutside: "Outside", radiusZero: "Radius zero: the circle is a single point.", lineNeedPoints: "Choose two distinct points for the first line.", relationParallel: "Parallel — no intersection", relationCoincident: "Coincident — infinitely many common points", relationPerpendicular: "Perpendicular", relationIntersecting: "Intersecting", relationUndefined: "A unique line needs two distinct points.", intersectionAt: "Intersection at ({x}, {y}).", noIntersection: "No single intersection point.", slopeUndefined: "undefined", verticalLine: "Vertical line x = {x}", lineFormula: "y = {slope}x {sign} {intercept}", lineFormulaNoIntercept: "y = {slope}x", slopeStep: "m₁ = (y₂ − y₁)/(x₂ − x₁) = ({y2} − ({y1}))/({x2} − ({x1})) = {slope}.", lineInterceptStep: "b₁ = y₁ − m₁x₁ = {intercept}.", relationStep: "Compare slopes and intercepts. {relation}", invalidCircle: "Radius must be non-negative; all values must be finite and within the displayed bounds.", zeroVectorAngle: "undefined (a zero vector has no direction)", zeroVectorSteps: "At least one vector has zero magnitude, so the angle is undefined.", conicInvalid: "Use finite values in the allowed range; a and b must be greater than zero.", conicNotVisible: "The selected curve does not cross the visible graph window.", conicParabolaEquation: "y = {a}(x − {h})² + {k}", conicEllipseEquation: "(x − {h})²/{a2} + (y − {k})²/{b2} = 1", conicHyperbolaEquation: "(x − {h})²/{a2} − (y − {k})²/{b2} = 1", parabolaSteps: "Vertex is ({h}, {k}); coefficient a = {a}. Substitute the values in y = a(x − h)² + k.", ellipseSteps: "Center ({h}, {k}); semi-axes a = {a}, b = {b}. The normalized squared terms sum to 1.", hyperbolaSteps: "Center ({h}, {k}); transverse semi-axis a = {a}, conjugate semi-axis b = {b}. The squared terms have opposite signs.", vectorSteps: "A = ({ax}, {ay}), B = ({bx}, {by}). |A| = √({ax}² + {ay}²) = {ma}; |B| = √({bx}² + {by}²) = {mb}.", vectorProductStep: "A · B = ({ax})({bx}) + ({ay})({by}) = {dot}.", vectorAngleStep: "cos θ = (A · B)/(|A||B|) = {ratio}; θ = {angle}°.", vectorResultStep: "A {operation} B = ({x}, {y}).", distanceSteps: "Δx = {dx}; Δy = {dy}. d = √({dx}² + {dy}²) = {distance}. Midpoint = (({ax} + {bx})/2, ({ay} + {by})/2) = ({mx}, {my}).", mobileNavLabel: "Learning modules", clearConfirm: "Clear saved quiz scores and topic statistics from this browser?", conicVertex: "Vertex ({h}, {k})", ellipseCenter: "Center ({h}, {k})", hyperbolaCenter: "Center ({h}, {k})", pageError: "The geometry calculations could not start because the math module did not load."
    },
    tr: {
      skip: "İçeriğe geç", course: "ÖĞRENME YOLU", navHome: "Genel Bakış", navCoordinates: "Koordinatlar", navLines: "Doğrular", navCircles: "Çemberler", navConics: "Konik kesitler", navVectors: "Vektörler", navQuiz: "Bilgi testi", progressLabel: "İLERLEMENİZ", progressEmpty: "İlerlemenizi görmek için bir testi tamamlayın.", courseFooter: "1. SINIF BİLGİSAYAR BİLİMİ · ANALİTİK GEOMETRİ", breadcrumbCourse: "Analitik geometri", languageLabel: "Dil", darkTheme: "Koyu", lightTheme: "Açık", switchLight: "Açık temaya geç", switchDark: "Koyu temaya geç", menuOpen: "Gezinmeyi aç", menuClose: "Gezinmeyi kapat", overviewEyebrow: "VIZJA ÜNİVERSİTESİ · BİLGİSAYAR BİLİMİ", heroTitle: "Matematiği gör.<br><span>Fikirleri hareket ettir.</span>", heroLede: "Analitik geometriye görsel ve uygulamalı bir giriş. Noktaları, doğruları, eğrileri ve vektörleri keşfedin; kodlamada kullanabileceğiniz bir sezgi geliştirin.", startLearning: "Öğrenmeye başla", interactiveModels: "5 ETKİLEŞİMLİ MODÜL", freeOpen: "ÜCRETSİZ VE AÇIK", learningGoals: "NELER ÖĞRENECEKSİNİZ", objectivesTitle: "Koordinatlardan eğrilere", objectiveOneTitle: "Koordinat düzlemini okuyun", objectiveOneText: "Noktaları bulun, bölgeleri belirleyin; uzaklık ve orta noktayı hesaplayın.", objectiveTwoTitle: "İlişkileri anlayın", objectiveTwoText: "Doğruları karşılaştırın, kesişimleri sınıflandırın ve çemberleri keşfedin.", objectiveThreeTitle: "Matematiksel nesneleri modelleyin", objectiveThreeText: "Konik kesitleri ve vektör işlemlerini görsel olarak inceleyin.", studyPath: "ÖĞRENME YOLU", chooseModule: "Başlamak için bir modül seçin", moduleCoordDesc: "Konum, uzaklık ve orta nokta", moduleLinesDesc: "Eğim, denklemler ve kesişimler", moduleCircleDesc: "Merkez, yarıçap ve konum", moduleConicDesc: "Parabol, elips ve hiperbol", moduleVectorDesc: "Büyüklük, çarpımlar ve açılar", coordinateOverline: "KARTEZYEN DÜZLEM", coordinateTitle: "Nokta nerede?", coordinateTheory: "Kartezyen düzlem, başlangıç noktasında kesişen iki sayı doğrusundan oluşur. (x, y) noktası yatayda x, dikeyde y birim ilerler. x ve y işaretleri bulunduğu bölgeyi belirler.", liveGraph: "CANLI GRAFİK", coordinateGraphTitle: "Keşfetmek için noktayı sürükleyin", zoomOut: "Uzaklaştır", zoomIn: "Yakınlaştır", resetView: "Görünümü sıfırla", coordinateSvgTitle: "Etkileşimli Kartezyen koordinat düzlemi", coordinateSvgDesc: "A veya B noktasını fareyle ya da dokunarak sürükleyin. Kaydırmak için boş alanı sürükleyin veya yakınlaştırma kontrollerini kullanın.", snapGrid: "Izgaraya yasla", graphHint: "Noktaları sürükleyin · boş alanı kaydırın · tekerlekle yakınlaştırın", pointCoordinates: "NOKTA KOORDİNATLARI", adjustPoints: "Noktaları ayarlayın", reset: "Sıfırla", distance: "UZAKLIK", midpoint: "ORTA NOKTA", calculationSteps: "HESAPLAMA ADIMLARI", keyFormulas: "TEMEL FORMÜLLER", coordinateExample: "Örnek: A(−3, 1), B(4, 5) → d = √65 ≈ 8,06 ve M = (0,5, 3).", lineOverline: "EĞİM VE KESİŞİMLER", lineTitle: "Doğrular nasıl ilişkilidir?", lineTheory: "İki farklı noktadan geçen doğrunun eğimi dikey değişimin yatay değişime oranıdır. Eğimleri eşit doğrular paralel, çarpımları −1 ise diktir. Dikey doğruların eğimi tanımsızdır.", lineGraphTitle: "İki doğruyu karşılaştırın", lineHint: "L₁ için iki nokta, L₂ için eğim ve y-kesişimi girin", lineParameters: "DOĞRU PARAMETRELERİ", lineOneHeading: "A ve B'den geçen 1. doğru", lineTwoHeading: "2. DOĞRU · EĞİM-KESİŞİM FORMU", vertical: "Dikey", lineOneEquation: "L₁ DENKLEMİ", lineTwoEquation: "L₂ DENKLEMİ", relationship: "İLİŞKİ", lineExample: "Örnek: (0, 1) noktasından, eğim 2 ile geçen doğru → y = 2x + 1.", circleOverline: "MERKEZ VE YARIÇAP", circleTitle: "Her nokta eşit uzaklıkta.", circleTheory: "Çember, merkezinden (h, k) sabit r uzaklıktaki noktaların kümesidir. Bir test noktasının merkeze uzaklığını r ile karşılaştırarak çemberin içinde, üzerinde veya dışında olduğunu bulun.", circleGraphTitle: "Yarıçapı keşfedin", circleParameters: "ÇEMBER PARAMETRELERİ", setCenterRadius: "Merkezi, yarıçapı ve test noktasını ayarlayın", testPoint: "P TEST NOKTASI", circleEquation: "STANDART DENKLEM", pointPosition: "NOKTA KONUMU", distanceFromCenter: "Merkeze uzaklık", circleArea: "Alan", circumference: "Çevre", circleAndPoint: "Çember ve test noktası", circleHint: "Tüm uzaklıklar aynı ölçektedir.", circleExample: "Örnek: merkez (2, −1), r = 3 → (x − 2)² + (y + 1)² = 9.", conicOverline: "UZAKLIKLA TANIMLANAN EĞRİLER", conicTitle: "Bir odak, iki odak veya fark.", conicTheory: "Konik kesitler ikinci dereceden denklemlerle tanımlanan eğrilerdir. Parabol, odak ve doğrultmana eşit uzaklıktaki noktaları; elips iki odağa uzaklıkları toplamı sabit noktaları; hiperbol ise mutlak uzaklık farkı sabit noktaları içerir.", conicGraphTitle: "Eğrinin oluşumunu görün", conicParameters: "KONİK PARAMETRELERİ", chooseConic: "Eğriyi ve parametreleri seçin", curveType: "Eğri türü", parabola: "Parabol", ellipse: "Elips", hyperbola: "Hiperbol", orientation: "Yön", horizontal: "Yatay", conicHint: "Grafik aralığı: her eksende −10 ile 10.", equation: "DENKLEM", standardForms: "STANDART BİÇİMLER", conicExample: "Örnek: y = (x − 1)² + 2 parabolünün tepesi (1, 2), açılışı yukarıdır.", vectorOverline: "YÖN VE BÜYÜKLÜK", vectorTitle: "İşlem yapan oklar.", vectorTheory: "Vektörün hem büyüklüğü hem yönü vardır. Vektörleri bileşen bazında toplayın. Skaler çarpım bileşenleri açıya bağlar: A · B = |A||B| cos θ. Sıfır vektörün açısı tanımsızdır.", vectorGraphTitle: "Bileşke vektörü görün", vectorComponents: "VEKTÖR BİLEŞENLERİ", setVectors: "A ve B vektörlerini ayarlayın", displayOperation: "Bileşkeyi göster", addition: "A + B (toplama)", subtraction: "A − B (çıkarma)", magnitudeA: "|A| BÜYÜKLÜĞÜ", magnitudeB: "|B| BÜYÜKLÜĞÜ", resultantVector: "Bileşke", resultant: "bileşke", vectorHint: "Vektörlerin başlangıcı orijindedir.", vectorExample: "Örnek: A = (3, 2), B = (1, 4) → A + B = (4, 6), A · B = 11.", quizOverline: "ALIŞTIRMA VE DEĞERLENDİRME", quizTitle: "Anladıklarınızı kontrol edin", quizIntro: "Zorluk ve konu seçip yeni sorular çözün. Geri bildirim yalnızca cevabı değil, düşünme yolunu da açıklar.", difficulty: "Zorluk", allLevels: "Tüm seviyeler", easy: "Kolay", medium: "Orta", hard: "Zor", topic: "Konu", allTopics: "Tüm konular", startQuiz: "10 soruluk testi başlat", savedLocally: "BU CİHAZDA KAYITLI", learningProgress: "Öğrenme ilerlemesi", progressPrivacy: "Test geçmişiniz bu tarayıcıda kalır. Hesap gerekmez.", quizzesCompleted: "Tamamlanan testler", bestScore: "En iyi puan", topicPerformance: "KONU BAŞARISI", clearProgress: "Kayıtlı ilerlemeyi sil", nextQuestion: "Sonraki soru", tryAgain: "Yeni soru seti dene", footerCourse: "· VIZJA ÜNİVERSİTESİ · BİLGİSAYAR BİLİMİ", aboutProject: "Proje hakkında", footerTagline: "MATEMATİĞİ HAREKET ETTİREREK ÖĞREN", noAttempts: "Henüz tamamlanmış test yok.", noTopicResults: "Konu sonuçlarını görmek için testi yanıtlayın.", selectedQuestions: "{available} sorudan {count} soru seçilecek.", questionCount: "SORU {current} / {total}", quizScore: "Puan: {score}", correct: "Doğru!", notQuite: "Tam değil.", finalScore: "{total} soruda {score} doğru (%{percent}).", topicResult: "{topic}: {correct}/{total}", perfect: "Harika iş!", keepPracticing: "İyi ilerleme—alıştırmaya devam edin.", retryPrompt: "Yeni bir set için zorluk veya konu seçin.", progressCleared: "Kayıtlı öğrenme ilerlemesi silindi.", storageError: "Tarayıcı depolaması kullanılamıyor. Sayfa kapatıldığında ilerleme kaydedilmeyecek.", invalidValue: "{field}, {min} ile {max} arasında sonlu bir sayı olmalıdır.", identicalPoints: "Bu noktalar aynı. Uzaklık sıfırdır; tek bir noktadan geçen doğru benzersiz değildir.", axisOrigin: "Orijin", xAxis: "x ekseni", yAxis: "y ekseni", quadrant: "{value}. bölge", pointOnAxis: "{axis} üzerinde", circleInside: "İçinde", circleOn: "Çember üzerinde", circleOutside: "Dışında", radiusZero: "Yarıçap sıfır: çember tek bir noktadır.", lineNeedPoints: "İlk doğru için birbirinden farklı iki nokta seçin.", relationParallel: "Paralel — kesişim yok", relationCoincident: "Çakışık — sonsuz ortak nokta", relationPerpendicular: "Dik", relationIntersecting: "Kesişiyor", relationUndefined: "Tek bir doğru iki farklı nokta gerektirir.", intersectionAt: "Kesişim noktası ({x}, {y}).", noIntersection: "Tek bir kesişim noktası yok.", slopeUndefined: "tanımsız", verticalLine: "Dikey doğru x = {x}", lineFormula: "y = {slope}x {sign} {intercept}", lineFormulaNoIntercept: "y = {slope}x", slopeStep: "m₁ = (y₂ − y₁)/(x₂ − x₁) = ({y2} − ({y1}))/({x2} − ({x1})) = {slope}.", lineInterceptStep: "b₁ = y₁ − m₁x₁ = {intercept}.", relationStep: "Eğim ve y-kesişimlerini karşılaştırın. {relation}", invalidCircle: "Yarıçap negatif olamaz; tüm değerler sonlu ve gösterilen aralıkta olmalıdır.", zeroVectorAngle: "tanımsız (sıfır vektörün yönü yoktur)", zeroVectorSteps: "En az bir vektörün büyüklüğü sıfır olduğundan açı tanımsızdır.", conicInvalid: "İzin verilen aralıkta sonlu değerler girin; a ve b sıfırdan büyük olmalıdır.", conicNotVisible: "Seçilen eğri görünür grafik aralığına ulaşmıyor.", conicParabolaEquation: "y = {a}(x − {h})² + {k}", conicEllipseEquation: "(x − {h})²/{a2} + (y − {k})²/{b2} = 1", conicHyperbolaEquation: "(x − {h})²/{a2} − (y − {k})²/{b2} = 1", parabolaSteps: "Tepe noktası ({h}, {k}); katsayı a = {a}. Değerleri y = a(x − h)² + k denklemine yerleştirin.", ellipseSteps: "Merkez ({h}, {k}); yarı eksenler a = {a}, b = {b}. Normalize edilmiş kareli terimlerin toplamı 1'dir.", hyperbolaSteps: "Merkez ({h}, {k}); enine yarı eksen a = {a}, eşlenik yarı eksen b = {b}. Kareli terimlerin işaretleri zıttır.", vectorSteps: "A = ({ax}, {ay}), B = ({bx}, {by}). |A| = √({ax}² + {ay}²) = {ma}; |B| = √({bx}² + {by}²) = {mb}.", vectorProductStep: "A · B = ({ax})({bx}) + ({ay})({by}) = {dot}.", vectorAngleStep: "cos θ = (A · B)/(|A||B|) = {ratio}; θ = {angle}°.", vectorResultStep: "A {operation} B = ({x}, {y}).", distanceSteps: "Δx = {dx}; Δy = {dy}. d = √({dx}² + {dy}²) = {distance}. Orta nokta = (({ax} + {bx})/2, ({ay} + {by})/2) = ({mx}, {my}).", conicVertex: "Tepe ({h}, {k})", ellipseCenter: "Merkez ({h}, {k})", hyperbolaCenter: "Merkez ({h}, {k})", mobileNavLabel: "Öğrenme modülleri", clearConfirm: "Bu tarayıcıdaki test puanları ve konu istatistikleri silinsin mi?", storageErrorTitle: "Uyarı", conicExampleUnused: "Örnek"
    }
  };

  Object.assign(text.en, {
    allTopics: "Mixed quiz — all topics",
    reviewIncorrect: "Incorrect answers",
    yourAnswer: "Your answer: {answer}",
    correctAnswer: "Correct answer: {answer}",
    incorrectCount: "Incorrect answers: {count}",
    retryIncorrect: "Retry incorrect questions ({count})"
  });
  Object.assign(text.tr, {
    allTopics: "Karışık sınav — tüm konular",
    reviewIncorrect: "Yanlış cevaplar",
    yourAnswer: "Cevabınız: {answer}",
    correctAnswer: "Doğru cevap: {answer}",
    incorrectCount: "Yanlış cevap sayısı: {count}",
    retryIncorrect: "Yanlış soruları tekrar çöz ({count})"
  });
  Object.assign(text.en, {
    pageTitle: "Geometry Lab — Interactive analytical geometry",
    pageDescription: "Interactive analytical geometry lessons for first-year Computer Science students.",
    brandHome: "Geometry Lab home",
    sideNavLabel: "Learning modules",
    lineGraphAria: "Graph of two lines",
    circleGraphAria: "Circle and test point on a coordinate plane",
    conicGraphAria: "Adjustable conic section graph",
    vectorGraphAria: "Vector diagram on a coordinate plane",
    quizHint: "Choose an answer to see the reasoning.",
    seeResults: "See results",
    pointKeyboardHint: "Use arrow keys to move.",
    pauseMotion: "Pause animation",
    playMotion: "Play animation",
    sliderValue: "Current value: {value}"
  });
  Object.assign(text.tr, {
    pageTitle: "Geometry Lab — Etkileşimli analitik geometri",
    pageDescription: "Bilgisayar Bilimleri birinci sınıf öğrencileri için etkileşimli analitik geometri dersleri.",
    brandHome: "Geometry Lab ana sayfa",
    sideNavLabel: "Öğrenme modülleri",
    lineGraphAria: "İki doğrunun grafiği",
    circleGraphAria: "Koordinat düzleminde çember ve test noktası",
    conicGraphAria: "Ayarlanabilir konik kesit grafiği",
    vectorGraphAria: "Koordinat düzleminde vektör diyagramı",
    quizHint: "Açıklamayı görmek için bir yanıt seçin.",
    seeResults: "Sonuçları gör",
    pointKeyboardHint: "Ok tuşlarıyla hareket ettirin.",
    pageError: "Matematik modülü yüklenemediği için geometri hesaplamaları başlatılamadı.",
    pauseMotion: "Animasyonu duraklat",
    playMotion: "Animasyonu oynat",
    sliderValue: "Geçerli değer: {value}"
  });

  text.pl = {
    skip: "Przejdź do treści",
    course: "ŚCIEŻKA NAUKI",
    navHome: "Przegląd",
    navCoordinates: "Współrzędne",
    navLines: "Proste",
    navCircles: "Okręgi",
    navConics: "Krzywe stożkowe",
    navVectors: "Wektory",
    navQuiz: "Sprawdź wiedzę",
    progressLabel: "TWÓJ POSTĘP",
    progressEmpty: "Ukończ quiz, aby rozpocząć śledzenie postępów.",
    courseFooter: "I ROK INFORMATYKI · GEOMETRIA ANALITYCZNA",
    breadcrumbCourse: "Geometria analityczna",
    languageLabel: "Język",
    darkTheme: "Ciemny",
    lightTheme: "Jasny",
    switchLight: "Przełącz na jasny motyw",
    switchDark: "Przełącz na ciemny motyw",
    menuOpen: "Otwórz nawigację",
    menuClose: "Zamknij nawigację",
    overviewEyebrow: "UCZELNIA VIZJA · INFORMATYKA",
    heroTitle: "Zobacz matematykę.<br><span>Wpraw pojęcia w ruch.</span>",
    heroLede: "Interaktywny przewodnik po geometrii analitycznej. Odkrywaj punkty, proste, krzywe i wektory, a następnie wykorzystuj tę intuicję w programowaniu.",
    startLearning: "Rozpocznij naukę",
    interactiveModels: "5 MODUŁÓW INTERAKTYWNYCH",
    freeOpen: "BEZPŁATNA I OTWARTA",
    learningGoals: "CZEGO SIĘ NAUCZYSZ",
    objectivesTitle: "Od współrzędnych do krzywych",
    objectiveOneTitle: "Odczytuj układ współrzędnych",
    objectiveOneText: "Wyznaczaj położenie punktów, rozpoznawaj ćwiartki oraz obliczaj odległość i środek odcinka.",
    objectiveTwoTitle: "Rozumiej zależności",
    objectiveTwoText: "Porównuj proste, określaj rodzaj ich przecięć i poznawaj geometrię okręgu.",
    objectiveThreeTitle: "Modeluj obiekty matematyczne",
    objectiveThreeText: "Poznawaj krzywe stożkowe i wykonuj działania na wektorach za pomocą wizualizacji.",
    studyPath: "ŚCIEŻKA NAUKI",
    chooseModule: "Wybierz moduł, aby rozpocząć",
    moduleCoordDesc: "Położenie, odległość i środek odcinka",
    moduleLinesDesc: "Współczynnik kierunkowy, równania i przecięcia",
    moduleCircleDesc: "Środek, promień i położenie punktu",
    moduleConicDesc: "Parabola, elipsa i hiperbola",
    moduleVectorDesc: "Długość, iloczyny i kąty",
    coordinateOverline: "UKŁAD KARTEZJAŃSKI",
    coordinateTitle: "Gdzie znajduje się punkt?",
    coordinateTheory: "Układ współrzędnych kartezjańskich tworzą dwie osie liczbowe przecinające się w początku układu. Punkt (x, y) wyznaczamy, przesuwając się o x jednostek poziomo, a następnie o y jednostek pionowo. Znaki x i y określają jego ćwiartkę.",
    liveGraph: "WYKRES NA ŻYWO",
    coordinateGraphTitle: "Przeciągnij punkt i odkrywaj",
    zoomOut: "Oddal",
    zoomIn: "Przybliż",
    resetView: "Przywróć widok",
    coordinateSvgTitle: "Interaktywny kartezjański układ współrzędnych",
    coordinateSvgDesc: "Przeciągaj punkty A i B myszą lub dotykiem. Przeciągnij tło, aby przesunąć widok, lub użyj przycisków powiększania.",
    snapGrid: "Przyciągaj do siatki",
    graphHint: "Przeciągaj punkty · przeciągnij tło, aby przesunąć widok · przewijaj, aby zmienić powiększenie",
    pointCoordinates: "WSPÓŁRZĘDNE PUNKTÓW",
    adjustPoints: "Zmień położenie punktów",
    reset: "Resetuj",
    distance: "ODLEGŁOŚĆ",
    midpoint: "ŚRODEK ODCINKA",
    calculationSteps: "KOLEJNE KROKI OBLICZEŃ",
    keyFormulas: "NAJWAŻNIEJSZE WZORY",
    coordinateExample: "Przykład: A(−3; 1), B(4; 5) → d = √65 ≈ 8,06, a M = (0,5; 3).",
    lineOverline: "WSPÓŁCZYNNIK KIERUNKOWY I PRZECIĘCIA",
    lineTitle: "Jakie zależności łączą proste?",
    lineTheory: "Prosta przechodząca przez dwa różne punkty ma współczynnik kierunkowy równy ilorazowi przyrostu y i przyrostu x. Dwie niepionowe proste są równoległe, gdy mają równe współczynniki kierunkowe, a prostopadłe, gdy ich iloczyn wynosi −1. Prosta pionowa ma nieokreślony współczynnik kierunkowy.",
    lineGraphTitle: "Porównaj dwie proste",
    lineHint: "Podaj dwa punkty prostej L₁ oraz współczynnik kierunkowy i wyraz wolny prostej L₂",
    lineParameters: "PARAMETRY PROSTYCH",
    lineOneHeading: "Prosta 1 przechodząca przez A i B",
    lineTwoHeading: "PROSTA 2 · POSTAĆ KIERUNKOWA",
    vertical: "Pionowa",
    lineOneEquation: "RÓWNANIE L₁",
    lineTwoEquation: "RÓWNANIE L₂",
    relationship: "ZALEŻNOŚĆ",
    lineExample: "Przykład: prosta o współczynniku kierunkowym 2 przechodząca przez (0, 1) ma równanie y = 2x + 1.",
    circleOverline: "ŚRODEK I PROMIEŃ",
    circleTitle: "Każdy punkt jest tak samo oddalony.",
    circleTheory: "Okrąg to zbiór punktów odległych o stałą wartość r od jego środka (h, k). Porównaj odległość wybranego punktu od środka z r, aby ustalić, czy punkt leży wewnątrz okręgu, na nim, czy na zewnątrz.",
    circleGraphTitle: "Poznaj promień",
    circleParameters: "PARAMETRY OKRĘGU",
    setCenterRadius: "Ustaw środek, promień i punkt testowy",
    testPoint: "PUNKT TESTOWY P",
    circleEquation: "RÓWNANIE OKRĘGU",
    pointPosition: "POŁOŻENIE PUNKTU",
    distanceFromCenter: "Odległość od środka",
    circleArea: "Pole koła",
    circumference: "Obwód okręgu",
    circleAndPoint: "Okrąg i punkt testowy",
    circleHint: "Wszystkie odległości są mierzone w tej samej skali.",
    circleExample: "Przykład: środek (2; −1), r = 3 → (x − 2)² + (y + 1)² = 9.",
    conicOverline: "KRZYWE OPISANE ODLEGŁOŚCIĄ",
    conicTitle: "Jedno ognisko, dwa ogniska albo ich różnica.",
    conicTheory: "Krzywe stożkowe opisują równania drugiego stopnia. Każdy punkt paraboli jest jednakowo oddalony od ogniska i kierownicy; suma odległości punktu elipsy od dwóch ognisk jest stała, a w hiperboli stała jest wartość bezwzględna różnicy tych odległości.",
    conicGraphTitle: "Obserwuj kształt krzywej",
    conicParameters: "PARAMETRY KRZYWYCH STOŻKOWYCH",
    chooseConic: "Wybierz krzywą i ustaw jej parametry",
    curveType: "Rodzaj krzywej",
    parabola: "Parabola",
    ellipse: "Elipsa",
    hyperbola: "Hiperbola",
    orientation: "Orientacja",
    horizontal: "Pozioma",
    conicHint: "Widoczny zakres wykresu: od −10 do 10 na każdej osi.",
    equation: "RÓWNANIE",
    standardForms: "POSTACIE KANONICZNE",
    conicExample: "Przykład: y = (x − 1)² + 2 ma wierzchołek (1, 2) i ramiona skierowane ku górze.",
    vectorOverline: "KIERUNEK I DŁUGOŚĆ",
    vectorTitle: "Strzałki, na których można wykonywać działania.",
    vectorTheory: "Wektor ma długość i kierunek. Dodawaj wektory, dodając odpowiadające sobie składowe. Iloczyn skalarny łączy składowe z kątem: A · B = |A||B| cos θ. Wektor zerowy nie ma określonego kąta.",
    vectorGraphTitle: "Zobacz wektor wypadkowy",
    vectorComponents: "SKŁADOWE WEKTORÓW",
    setVectors: "Ustaw wektory A i B",
    displayOperation: "Pokaż wektor wypadkowy",
    addition: "A + B (dodawanie)",
    subtraction: "A − B (odejmowanie)",
    magnitudeA: "DŁUGOŚĆ |A|",
    magnitudeB: "DŁUGOŚĆ |B|",
    resultantVector: "Wektor wypadkowy",
    resultant: "wypadkowa",
    vectorHint: "Początki obu wektorów znajdują się w początku układu.",
    vectorExample: "Przykład: A = (3, 2), B = (1, 4) → A + B = (4, 6), A · B = 11.",
    quizOverline: "ĆWICZ I SPRAWDŹ WIEDZĘ",
    quizTitle: "Sprawdź, co już wiesz",
    quizIntro: "Wybierz poziom trudności i temat, a następnie rozwiąż zestaw pytań. Informacja zwrotna wyjaśnia tok rozumowania, a nie tylko podaje odpowiedź.",
    difficulty: "Poziom trudności",
    allLevels: "Wszystkie poziomy",
    easy: "Łatwy",
    medium: "Średni",
    hard: "Trudny",
    topic: "Temat",
    allTopics: "Quiz mieszany — wszystkie tematy",
    startQuiz: "Rozpocznij quiz: {count}",
    savedLocally: "ZAPISANO NA TYM URZĄDZENIU",
    learningProgress: "Postępy w nauce",
    progressPrivacy: "Historia quizów pozostaje w tej przeglądarce. Nie potrzebujesz konta.",
    quizzesCompleted: "Ukończone quizy",
    bestScore: "Najlepszy wynik",
    topicPerformance: "WYNIKI WEDŁUG TEMATU",
    clearProgress: "Usuń zapisane postępy",
    nextQuestion: "Następne pytanie",
    tryAgain: "Spróbuj ponownie",
    footerCourse: "· UCZELNIA VIZJA · INFORMATYKA",
    aboutProject: "O projekcie",
    footerTagline: "UCZ SIĘ, WPRAWIAJĄC MATEMATYKĘ W RUCH",
    noAttempts: "Nie ukończono jeszcze żadnego quizu.",
    noTopicResults: "Rozwiąż quiz, aby zobaczyć wyniki dla poszczególnych tematów.",
    selectedQuestions: "Wybrano {count} z {available} dostępnych pytań.",
    questionCount: "PYTANIE {current} Z {total}",
    quizScore: "Wynik: {score}",
    correct: "Dobrze!",
    notQuite: "Niestety, to nie ta odpowiedź.",
    finalScore: "Twój wynik: {score} z {total} ({percent}%).",
    topicResult: "{topic}: {correct}/{total}",
    perfect: "Świetna robota!",
    keepPracticing: "Robisz postępy — ćwicz dalej.",
    retryPrompt: "Wybierz inny poziom trudności lub temat, aby rozwiązać kolejny zestaw.",
    progressCleared: "Zapisane postępy w nauce zostały usunięte.",
    storageError: "Pamięć przeglądarki jest niedostępna. Postępy nie zostaną zachowane po zamknięciu strony.",
    invalidValue: "Wartość pola „{field}” musi być skończoną liczbą z zakresu od {min} do {max}.",
    identicalPoints: "Punkty są identyczne. Odległość wynosi zero, a jeden punkt nie wyznacza jednoznacznie prostej.",
    axisOrigin: "początek układu",
    xAxis: "osi x",
    yAxis: "osi y",
    quadrant: "Ćwiartka {value}",
    pointOnAxis: "Na {axis}",
    circleInside: "wewnątrz okręgu",
    circleOn: "na okręgu",
    circleOutside: "na zewnątrz okręgu",
    radiusZero: "Promień równy zero: okrąg jest pojedynczym punktem.",
    lineNeedPoints: "Wybierz dwa różne punkty, aby wyznaczyć pierwszą prostą.",
    relationParallel: "Proste równoległe — brak punktu przecięcia",
    relationCoincident: "Proste pokrywają się — mają nieskończenie wiele punktów wspólnych",
    relationPerpendicular: "Proste prostopadłe",
    relationIntersecting: "Proste przecinają się",
    relationUndefined: "Jednoznaczną prostą wyznaczają dwa różne punkty.",
    intersectionAt: "Punkt przecięcia: ({x}; {y}).",
    noIntersection: "Brak jednego punktu przecięcia.",
    slopeUndefined: "nieokreślony",
    verticalLine: "Prosta pionowa x = {x}",
    lineFormula: "y = {slope}x {sign} {intercept}",
    lineFormulaNoIntercept: "y = {slope}x",
    slopeStep: "m₁ = (y₂ − y₁)/(x₂ − x₁) = ({y2} − ({y1}))/({x2} − ({x1})) = {slope}.",
    lineInterceptStep: "b₁ = y₁ − m₁x₁ = {intercept}.",
    relationStep: "Porównaj współczynniki kierunkowe i wyrazy wolne. {relation}",
    invalidCircle: "Promień nie może być ujemny; wszystkie wartości muszą być skończone i mieścić się w podanych zakresach.",
    zeroVectorAngle: "nieokreślony (wektor zerowy nie ma kierunku)",
    zeroVectorSteps: "Co najmniej jeden wektor ma zerową długość, dlatego kąt nie jest określony.",
    conicInvalid: "Podaj skończone wartości z dozwolonego zakresu; a i b muszą być większe od zera.",
    conicNotVisible: "Wybrana krzywa nie przecina widocznego obszaru wykresu.",
    conicParabolaEquation: "y = {a}(x − {h})² + {k}",
    conicEllipseEquation: "(x − {h})²/{a2} + (y − {k})²/{b2} = 1",
    conicHyperbolaEquation: "(x − {h})²/{a2} − (y − {k})²/{b2} = 1",
    parabolaSteps: "Wierzchołek ma współrzędne ({h}; {k}), a współczynnik a = {a}. Podstaw wartości do wzoru y = a(x − h)² + k.",
    ellipseSteps: "Środek: ({h}; {k}); półosie: a = {a}, b = {b}. Suma znormalizowanych kwadratów wynosi 1.",
    hyperbolaSteps: "Środek: ({h}; {k}); półoś poprzeczna a = {a}, półoś sprzężona b = {b}. Kwadraty występują ze znakami przeciwnymi.",
    vectorSteps: "A = ({ax}; {ay}), B = ({bx}; {by}). |A| = √({ax}² + {ay}²) = {ma}; |B| = √({bx}² + {by}²) = {mb}.",
    vectorProductStep: "A · B = ({ax})({bx}) + ({ay})({by}) = {dot}.",
    vectorAngleStep: "cos θ = (A · B)/(|A||B|) = {ratio}; θ = {angle}°.",
    vectorResultStep: "A {operation} B = ({x}; {y}).",
    distanceSteps: "Δx = {dx}; Δy = {dy}. d = √({dx}² + {dy}²) = {distance}. Środek odcinka = (({ax} + {bx})/2; ({ay} + {by})/2) = ({mx}; {my}).",
    mobileNavLabel: "Moduły nauki",
    clearConfirm: "Czy usunąć zapisane wyniki quizów i statystyki tematów z tej przeglądarki?",
    conicVertex: "Wierzchołek ({h}; {k})",
    ellipseCenter: "Środek ({h}; {k})",
    hyperbolaCenter: "Środek ({h}; {k})",
    pageError: "Nie można rozpocząć obliczeń geometrycznych, ponieważ moduł matematyczny nie został załadowany.",
    reviewIncorrect: "Błędne odpowiedzi",
    yourAnswer: "Twoja odpowiedź: {answer}",
    correctAnswer: "Prawidłowa odpowiedź: {answer}",
    incorrectCount: "Liczba błędnych odpowiedzi: {count}",
    retryIncorrect: "Powtórz błędne odpowiedzi ({count})",
    pageTitle: "Geometry Lab — interaktywna geometria analityczna",
    pageDescription: "Interaktywne lekcje geometrii analitycznej dla studentów pierwszego roku informatyki.",
    brandHome: "Strona główna Geometry Lab",
    sideNavLabel: "Moduły nauki",
    lineGraphAria: "Wykres dwóch prostych",
    circleGraphAria: "Okrąg i punkt testowy w układzie współrzędnych",
    conicGraphAria: "Wykres krzywej stożkowej z regulowanymi parametrami",
    vectorGraphAria: "Wektory w układzie współrzędnych",
    quizHint: "Wybierz odpowiedź, aby zobaczyć wyjaśnienie.",
    seeResults: "Zobacz wyniki",
    pointKeyboardHint: "Użyj klawiszy strzałek, aby przesunąć punkt.",
    pauseMotion: "Wstrzymaj animację",
    playMotion: "Odtwórz animację",
    sliderValue: "Bieżąca wartość: {value}"
  };

  const polishQuizTranslations = {
    coordinates: [
      { prompt: "Jaka jest odległość między punktami (0, 0) i (3, 4)?", options: ["3", "5", "7", "12"], explanation: "Z twierdzenia Pitagorasa: d = √(3² + 4²) = √25 = 5." },
      { prompt: "W której ćwiartce leży punkt (−2, 5)?", options: ["I", "II", "III", "IV"], explanation: "Współrzędna x jest ujemna, a y dodatnia, więc punkt leży w II ćwiartce." },
      { prompt: "Jaki jest środek odcinka o końcach (−2, 4) i (6, 0)?", options: ["(2, 2)", "(4, 2)", "(2, 4)", "(−4, 2)"], explanation: "Oblicz średnią współrzędnych osobno: ((−2 + 6)/2, (4 + 0)/2) = (2, 2)." },
      { prompt: "Jaka jest odległość między punktami (−1, −2) i (2, 2)?", options: ["3", "4", "√7", "5"], explanation: "Przyrosty współrzędnych wynoszą 3 i 4, więc odległość to √(3² + 4²) = 5." },
      { prompt: "Punkt leży 5 jednostek bezpośrednio nad punktem (1, 2). Jakie ma współrzędne?", options: ["(6, 2)", "(1, 7)", "(1, −3)", "(4, 6)"], explanation: "Położenie bezpośrednio nad punktem zachowuje x i zwiększa y o 5: (1, 2 + 5) = (1, 7)." },
      { prompt: "Środek odcinka AB ma współrzędne (2, 3). Jeśli A = (−1, 5), jakie są współrzędne B?", options: ["(3, 1)", "(4, 6)", "(5, 1)", "(5, 6)"], explanation: "B = 2M − A = (4 − (−1), 6 − 5) = (5, 1)." },
      { prompt: "W której ćwiartce leży punkt (3, −4)?", options: ["I", "II", "III", "IV"], explanation: "Krok 1: x = 3 jest dodatnie, a y = −4 jest ujemne. Krok 2: Znaki (+, −) wskazują IV ćwiartkę." },
      { prompt: "Jaka jest odległość od punktu (−2, 1) do punktu (4, 9)?", options: ["8", "9", "√52", "10"], explanation: "Krok 1: Δx = 4 − (−2) = 6, a Δy = 9 − 1 = 8. Krok 2: d = √(6² + 8²) = √100 = 10." },
      { prompt: "Jaki jest środek odcinka o końcach (3, −5) i (−1, 7)?", options: ["(2, 1)", "(1, 1)", "(1, −1)", "(−2, 6)"], explanation: "Krok 1: Średnia współrzędnych x wynosi (3 + (−1))/2 = 1. Krok 2: Średnia współrzędnych y wynosi (−5 + 7)/2 = 1, więc środek to (1, 1)." },
      { prompt: "Punkt leży 10 jednostek bezpośrednio nad punktem (2, 1). Jakie ma współrzędne?", options: ["(12, 1)", "(2, −9)", "(2, 11)", "(8, 7)"], explanation: "Krok 1: Punkt leżący bezpośrednio nad nim ma tę samą współrzędną x, czyli 2. Krok 2: Do y dodaj 10: 1 + 10 = 11, zatem punkt to (2, 11)." }
    ],
    lines: [
      { prompt: "Jaki jest współczynnik kierunkowy prostej y = 3x − 2?", options: ["−2", "3", "2", "−3"], explanation: "W równaniu y = mx + b współczynnik przy x, czyli m, jest równy 3." },
      { prompt: "Które równanie opisuje prostą pionową x = −4?", options: ["x = −4", "y = −4", "y = −4x", "x + y = −4"], explanation: "Wszystkie punkty prostej pionowej mają tę samą współrzędną x, dlatego jej równanie to x = −4." },
      { prompt: "Jaki jest współczynnik kierunkowy prostej przechodzącej przez punkty (1, 2) i (4, 8)?", options: ["1", "3", "2", "6"], explanation: "m = (8 − 2)/(4 − 1) = 6/3 = 2." },
      { prompt: "W jakim punkcie przecinają się proste y = x + 1 i y = −x + 5?", options: ["(1, 2)", "(3, 4)", "(4, 1)", "(2, 3)"], explanation: "Przyrównaj równania: x + 1 = −x + 5, więc 2x = 4, x = 2, a y = 3." },
      { prompt: "Prosta ma współczynnik kierunkowy 2. Jaki współczynnik kierunkowy ma prosta do niej prostopadła?", options: ["−1/2", "1/2", "−2", "2"], explanation: "Współczynniki kierunkowe prostych prostopadłych mają iloczyn −1, zatem drugi współczynnik wynosi −1/2." },
      { prompt: "Która prosta jest równoległa do y = −3x + 2 i przechodzi przez punkt (0, 5)?", options: ["y = 3x + 5", "y = −3x − 5", "y = −3x + 5", "y = ⅓x + 5"], explanation: "Proste równoległe mają równe współczynniki kierunkowe. Zachowaj współczynnik −3 i użyj podanego wyrazu wolnego 5." },
      { prompt: "Jaki jest współczynnik kierunkowy prostej y = −2x + 7?", options: ["7", "−2", "2", "−7"], explanation: "Krok 1: Porównaj równanie z postacią y = mx + b. Krok 2: Współczynnik przy x to m = −2, więc współczynnik kierunkowy wynosi −2." },
      { prompt: "Jakie jest równanie prostej o współczynniku kierunkowym −4, przechodzącej przez punkt (2, 3)?", options: ["y = −4x + 3", "y = 4x − 5", "y = −4x + 11", "y = −4x − 5"], explanation: "Krok 1: Zapisz y = mx + b dla m = −4. Krok 2: Podstaw punkt (2, 3): 3 = −4(2) + b, więc b = 11, a równanie to y = −4x + 11." },
      { prompt: "Jakie jest równanie poziomej prostej przechodzącej przez punkt (−3, 5)?", options: ["y = 5", "x = −3", "y = −3", "x = 5"], explanation: "Krok 1: Na prostej poziomej współrzędna y jest stała. Krok 2: Dla tego punktu y = 5, więc równanie to y = 5, a współczynnik kierunkowy wynosi 0." },
      { prompt: "W jakim punkcie proste x = 3 i y = 2x − 1 się przecinają?", options: ["(3, 2)", "(1, 3)", "(3, 4)", "(3, 5)"], explanation: "Krok 1: Prosta pionowa ustala x = 3. Krok 2: Podstaw tę wartość do drugiego równania: y = 2(3) − 1 = 5, więc punkt przecięcia to (3, 5)." }
    ],
    circles: [
      { prompt: "Jaki jest promień okręgu, jeśli r² = 25?", options: ["25", "−5", "5", "10"], explanation: "Promień jest nieujemny, zatem r = √25 = 5." },
      { prompt: "Jaki jest środek okręgu opisanego równaniem (x − 2)² + (y + 3)² = 16?", options: ["(2, −3)", "(−2, 3)", "(2, 3)", "(−2, −3)"], explanation: "Porównaj z równaniem (x − h)² + (y − k)² = r²: h = 2 i k = −3." },
      { prompt: "Jaki jest obwód okręgu o promieniu 3?", options: ["3π", "6π", "9π", "12π"], explanation: "Obwód okręgu wynosi C = 2πr = 2π(3) = 6π." },
      { prompt: "Czy punkt (1, 1) leży wewnątrz okręgu o środku (0, 0) i promieniu r = 2, na nim czy na zewnątrz?", options: ["Na okręgu", "Na zewnątrz", "W środku", "Wewnątrz"], explanation: "Odległość punktu od środka wynosi √2, czyli mniej niż 2, więc punkt leży wewnątrz okręgu." },
      { prompt: "Okrąg o środku (2, −1) przechodzi przez punkt (5, 3). Ile wynosi r²?", options: ["7", "16", "25", "49"], explanation: "r² = (5 − 2)² + (3 − (−1))² = 9 + 16 = 25." },
      { prompt: "Jakie jest pole koła o promieniu 0?", options: ["0", "π", "Nieokreślone", "1"], explanation: "Pole koła wynosi A = πr², więc dla r = 0 pole jest równe 0. Okrąg redukuje się do jednego punktu." },
      { prompt: "Jaki jest promień okręgu, gdy r² = 49?", options: ["49", "−7", "14", "7"], explanation: "Krok 1: Wyciągnij pierwiastek: |r| = √49 = 7. Krok 2: Promień nie może być ujemny, więc r = 7." },
      { prompt: "Które równanie opisuje okrąg o środku (−2, 3) i promieniu 4?", options: ["(x + 2)² + (y − 3)² = 16", "(x − 2)² + (y + 3)² = 4", "(x + 2)² + (y − 3)² = 4", "(x − 2)² + (y − 3)² = 16"], explanation: "Krok 1: Użyj wzoru (x − h)² + (y − k)² = r². Krok 2: Podstaw h = −2, k = 3 i r = 4, aby otrzymać (x + 2)² + (y − 3)² = 16." },
      { prompt: "Jakie jest pole koła o promieniu 5?", options: ["10π", "25π", "5π", "50π"], explanation: "Krok 1: Użyj wzoru A = πr². Krok 2: Dla r = 5 otrzymujemy A = π(5²) = 25π jednostek kwadratowych." },
      { prompt: "Okrąg o środku (1, 3) przechodzi przez punkt (4, 7). Ile wynosi r²?", options: ["16", "20", "25", "49"], explanation: "Krok 1: Przyrosty współrzędnych to Δx = 4 − 1 = 3 i Δy = 7 − 3 = 4. Krok 2: r² = Δx² + Δy² = 9 + 16 = 25." }
    ],
    conics: [
      { prompt: "Jakie współrzędne ma wierzchołek paraboli y = (x − 2)² + 1?", options: ["(−2, 1)", "(2, −1)", "(−2, −1)", "(2, 1)"], explanation: "W postaci wierzchołkowej y = a(x − h)² + k wierzchołek ma współrzędne (h, k), czyli tutaj (2, 1)." },
      { prompt: "Które równanie opisuje elipsę o środku w początku układu współrzędnych?", options: ["x²/9 + y²/4 = 1", "x²/9 − y²/4 = 1", "y = x²", "x² + y² = 0"], explanation: "W równaniu elipsy dwa dodatnie wyrażenia kwadratowe sumują się do 1." },
      { prompt: "Jakie są długości półosi elipsy x²/9 + y²/4 = 1?", options: ["9 i 4", "3 i 4", "3 i 2", "√3 i √2"], explanation: "Mianowniki to a² = 9 i b² = 4, więc długości półosi wynoszą 3 i 2." },
      { prompt: "W której postaci kanonicznej wyrażenia kwadratowe występują ze znakami przeciwnymi?", options: ["Elipsa", "Hiperbola", "Okrąg", "Parabola"], explanation: "W równaniu hiperboli różnica wyrażeń kwadratowych jest równa 1." },
      { prompt: "Jakie są wierzchołki hiperboli x²/25 − y²/9 = 1?", options: ["(0, ±3)", "(±5, ±3)", "(±3, 0)", "(±5, 0)"], explanation: "Oś poprzeczna jest pozioma, a = √25 = 5, zatem wierzchołki to (±5, 0)." },
      { prompt: "Jaka jest odległość środka elipsy od ogniska c, gdy a = 5 i b = 3?", options: ["2", "4", "8", "√34"], explanation: "Dla elipsy, w której a ≥ b, c² = a² − b² = 25 − 9 = 16, więc c = 4." },
      { prompt: "Jakie współrzędne ma wierzchołek paraboli y = −2(x + 1)² + 3?", options: ["(−1, 3)", "(1, 3)", "(−1, −3)", "(2, 1)"], explanation: "Krok 1: Porównaj z postacią y = a(x − h)² + k. Krok 2: Ponieważ x + 1 = x − (−1), h = −1 i k = 3, więc wierzchołek to (−1, 3)." },
      { prompt: "Jaka jest długość dużej półosi elipsy x²/16 + y²/9 = 1?", options: ["3", "4", "9", "16"], explanation: "Krok 1: Długości półosi wynoszą √16 = 4 i √9 = 3. Krok 2: Większa z nich, czyli długość dużej półosi, wynosi 4." },
      { prompt: "Jakie są wierzchołki hiperboli (y − 1)²/9 − (x + 2)²/4 = 1?", options: ["(−5, 1) i (1, 1)", "(−2, −2) i (−2, 2)", "(−2, 4) i (−2, −2)", "(−2, 1) i (−2, 4)"], explanation: "Krok 1: Dodatni składnik z y oznacza pionową oś poprzeczną i środek (−2, 1). Krok 2: a = √9 = 3, więc przesuń się o 3 jednostki w górę i w dół: wierzchołki to (−2, 4) i (−2, −2)." },
      { prompt: "Ile wynosi y dla x = 3 w równaniu paraboli y = 2(x − 1)² − 3?", options: ["1", "3", "4", "5"], explanation: "Krok 1: Podstaw x = 3: y = 2(3 − 1)² − 3. Krok 2: Oblicz: y = 2(4) − 3 = 5." }
    ],
    vectors: [
      { prompt: "Jaka jest długość (norma) wektora (3, 4)?", options: ["4", "6", "5", "7"], explanation: "√(3² + 4²) = √25 = 5." },
      { prompt: "Ile wynosi suma wektorów (1, 2) + (3, −1)?", options: ["(4, 1)", "(2, 3)", "(4, 3)", "(3, −2)"], explanation: "Dodaj odpowiadające sobie składowe: (1 + 3, 2 + (−1)) = (4, 1)." },
      { prompt: "Ile wynosi iloczyn skalarny wektorów (2, 1) i (3, 4)?", options: ["10", "12", "11", "14"], explanation: "2·3 + 1·4 = 6 + 4 = 10." },
      { prompt: "Jaki jest kąt między wektorami (1, 0) i (0, 1)?", options: ["0°", "45°", "60°", "90°"], explanation: "Ich iloczyn skalarny wynosi 0, więc cos θ = 0 i θ = 90°." },
      { prompt: "Ile wynosi różnica wektorów (4, 3) − (1, 5)?", options: ["(5, 8)", "(3, 8)", "(3, −2)", "(−3, 2)"], explanation: "Odejmij odpowiadające sobie składowe: (4 − 1, 3 − 5) = (3, −2)." },
      { prompt: "Jaki jest kąt między wektorami (1, 1) i (1, −1)?", options: ["90°", "0°", "45°", "180°"], explanation: "Ich iloczyn skalarny wynosi 1 − 1 = 0. Niezerowe wektory o iloczynie skalarnym równym 0 są prostopadłe." },
      { prompt: "Jaka jest długość (norma) wektora (−3, 4)?", options: ["1", "4", "5", "7"], explanation: "Krok 1: Kwadraty składowych to (−3)² = 9 i 4² = 16. Krok 2: |v| = √(9 + 16) = 5." },
      { prompt: "Ile wynosi iloczyn skalarny wektorów (1, −2) i (4, 3)?", options: ["−2", "2", "10", "−10"], explanation: "Krok 1: Pomnóż odpowiadające sobie składowe: 1·4 = 4 i (−2)·3 = −6. Krok 2: Dodaj wyniki: 4 + (−6) = −2." },
      { prompt: "Ile wynosi suma wektorów (−2, 5) + (4, −3)?", options: ["(2, 8)", "(−6, 2)", "(2, −2)", "(2, 2)"], explanation: "Krok 1: Dodaj składowe x: −2 + 4 = 2. Krok 2: Dodaj składowe y: 5 + (−3) = 2. Suma wynosi (2, 2)." },
      { prompt: "Jaki jest kąt między wektorami (1, 0) i (√3, 1)?", options: ["60°", "30°", "45°", "90°"], explanation: "Krok 1: Iloczyn skalarny wynosi √3, a długości wektorów to 1 i 2. Krok 2: cos θ = √3/(1·2) = √3/2, zatem θ = 30°." }
    ]
  };

  const topics = ["coordinates", "lines", "circles", "conics", "vectors"];
  const topicKey = { coordinates: "navCoordinates", lines: "navLines", circles: "navCircles", conics: "navConics", vectors: "navVectors" };
  const quizBank = [
    { topic: "coordinates", difficulty: "easy", answer: 1, prompt: ["What is the distance from (0, 0) to (3, 4)?", "(0, 0) ile (3, 4) arasındaki uzaklık nedir?"], options: [["3", "5", "7", "12"], ["3", "5", "7", "12"]], explanation: ["√(3² + 4²) = √25 = 5.", "√(3² + 4²) = √25 = 5."] },
    { topic: "coordinates", difficulty: "easy", answer: 1, prompt: ["In which quadrant is (−2, 5)?", "(−2, 5) hangi bölgededir?"], options: [["I", "II", "III", "IV"], ["I", "II", "III", "IV"]], explanation: ["A negative x and positive y place the point in Quadrant II.", "Negatif x ve pozitif y, noktayı II. bölgeye yerleştirir."] },
    { topic: "coordinates", difficulty: "medium", answer: 0, prompt: ["What is the midpoint of (−2, 4) and (6, 0)?", "(−2, 4) ve (6, 0) noktalarının orta noktası nedir?"], options: [["(2, 2)", "(4, 2)", "(2, 4)", "(−4, 2)"], ["(2, 2)", "(4, 2)", "(2, 4)", "(−4, 2)"]], explanation: ["Average coordinates separately: ((−2 + 6)/2, (4 + 0)/2) = (2, 2).", "Koordinatların ayrı ayrı ortalaması: ((−2 + 6)/2, (4 + 0)/2) = (2, 2)."] },
    { topic: "coordinates", difficulty: "medium", answer: 3, prompt: ["What is the distance between (−1, −2) and (2, 2)?", "(−1, −2) ile (2, 2) arasındaki uzaklık nedir?"], options: [["3", "4", "√7", "5"], ["3", "4", "√7", "5"]], explanation: ["The changes are 3 and 4, so the distance is √(9 + 16) = 5.", "Değişimler 3 ve 4'tür; uzaklık √(9 + 16) = 5 olur."] },
    { topic: "coordinates", difficulty: "hard", answer: 1, prompt: ["A point is 5 units from (1, 2) and lies directly above it. What is the point?", "Bir nokta (1, 2)'den 5 birim uzakta ve tam üzerindedir. Nokta nedir?"], options: [["(6, 2)", "(1, 7)", "(1, −3)", "(4, 6)"], ["(6, 2)", "(1, 7)", "(1, −3)", "(4, 6)"]], explanation: ["Directly above preserves x and adds 5 to y: (1, 2 + 5) = (1, 7).", "Tam üzerinde olduğundan x değişmez, y'ye 5 eklenir: (1, 2 + 5) = (1, 7)."] },
    { topic: "coordinates", difficulty: "hard", answer: 2, prompt: ["The midpoint of A and B is (2, 3). If A = (−1, 5), what is B?", "A ve B'nin orta noktası (2, 3). A = (−1, 5) ise B nedir?"], options: [["(3, 1)", "(4, 6)", "(5, 1)", "(5, 6)"], ["(3, 1)", "(4, 6)", "(5, 1)", "(5, 6)"]], explanation: ["B = 2M − A = (4 − (−1), 6 − 5) = (5, 1).", "B = 2M − A = (4 − (−1), 6 − 5) = (5, 1)."] },
    { topic: "lines", difficulty: "easy", answer: 1, prompt: ["What is the slope of y = 3x − 2?", "y = 3x − 2 doğrusunun eğimi nedir?"], options: [["−2", "3", "2", "−3"], ["−2", "3", "2", "−3"]], explanation: ["In y = mx + b, the coefficient m of x is the slope: 3.", "y = mx + b biçiminde x'in katsayısı m eğimdir: 3."] },
    { topic: "lines", difficulty: "easy", answer: 0, prompt: ["Which equation represents the vertical line x = −4?", "Denklemi x = −4 olan dikey doğru hangisidir?"], options: [["x = −4", "y = −4", "y = −4x", "x + y = −4"], ["x = −4", "y = −4", "y = −4x", "x + y = −4"]], explanation: ["Every point on a vertical line has the same x-coordinate, so x = −4.", "Dikey doğru üzerindeki tüm noktaların x koordinatı aynıdır: x = −4."] },
    { topic: "lines", difficulty: "medium", answer: 2, prompt: ["What is the slope through (1, 2) and (4, 8)?", "(1, 2) ve (4, 8) noktalarından geçen doğrunun eğimi nedir?"], options: [["1", "3", "2", "6"], ["1", "3", "2", "6"]], explanation: ["m = (8 − 2)/(4 − 1) = 6/3 = 2.", "m = (8 − 2)/(4 − 1) = 6/3 = 2."] },
    { topic: "lines", difficulty: "medium", answer: 3, prompt: ["What is the intersection of y = x + 1 and y = −x + 5?", "y = x + 1 ve y = −x + 5 doğrularının kesişimi nedir?"], options: [["(1, 2)", "(3, 4)", "(4, 1)", "(2, 3)"], ["(1, 2)", "(3, 4)", "(4, 1)", "(2, 3)"]], explanation: ["Set x + 1 = −x + 5: 2x = 4, so x = 2 and y = 3.", "x + 1 = −x + 5 eşitliğinden 2x = 4, x = 2 ve y = 3 bulunur."] },
    { topic: "lines", difficulty: "hard", answer: 0, prompt: ["A line has slope 2. What is the slope of a perpendicular line?", "Bir doğrunun eğimi 2'dir. Ona dik doğrunun eğimi nedir?"], options: [["−1/2", "1/2", "−2", "2"], ["−1/2", "1/2", "−2", "2"]], explanation: ["Perpendicular non-vertical slopes have product −1, so the other slope is −1/2.", "Dik doğruların eğim çarpımı −1'dir; diğer eğim −1/2 olur."] },
    { topic: "lines", difficulty: "hard", answer: 2, prompt: ["Which line is parallel to y = −3x + 2 and passes through (0, 5)?", "y = −3x + 2 doğrusuna paralel ve (0, 5)'ten geçen doğru hangisidir?"], options: [["y = 3x + 5", "y = −3x − 5", "y = −3x + 5", "y = ⅓x + 5"], ["y = 3x + 5", "y = −3x − 5", "y = −3x + 5", "y = ⅓x + 5"]], explanation: ["Parallel lines have equal slopes. Keep slope −3 and use the given y-intercept 5.", "Paralel doğruların eğimleri eşittir. −3 eğimini koruyup y-kesişimini 5 alın."] },
    { topic: "circles", difficulty: "easy", answer: 2, prompt: ["What is the radius if r² = 25?", "r² = 25 ise yarıçap kaçtır?"], options: [["25", "−5", "5", "10"], ["25", "−5", "5", "10"]], explanation: ["A radius is non-negative, so r = √25 = 5.", "Yarıçap negatif olamaz; r = √25 = 5."] },
    { topic: "circles", difficulty: "easy", answer: 0, prompt: ["What is the center of (x − 2)² + (y + 3)² = 16?", "(x − 2)² + (y + 3)² = 16 çemberinin merkezi nedir?"], options: [["(2, −3)", "(−2, 3)", "(2, 3)", "(−2, −3)"], ["(2, −3)", "(−2, 3)", "(2, 3)", "(−2, −3)"]], explanation: ["Compare with (x − h)² + (y − k)² = r²: h = 2 and k = −3.", "(x − h)² + (y − k)² = r² ile karşılaştırın: h = 2 ve k = −3."] },
    { topic: "circles", difficulty: "medium", answer: 1, prompt: ["A circle has radius 3. What is its circumference?", "Yarıçapı 3 olan çemberin çevresi nedir?"], options: [["3π", "6π", "9π", "12π"], ["3π", "6π", "9π", "12π"]], explanation: ["C = 2πr = 2π(3) = 6π.", "C = 2πr = 2π(3) = 6π."] },
    { topic: "circles", difficulty: "medium", answer: 3, prompt: ["Is (1, 1) inside, on, or outside the circle centered at (0, 0) with r = 2?", "(0, 0) merkezli ve r = 2 olan çembere göre (1, 1) içeride, üzerinde mi dışarıda mı?"], options: [["On", "Outside", "At the center", "Inside"], ["Üzerinde", "Dışında", "Merkezde", "İçinde"]], explanation: ["Its distance is √2, which is less than 2, so it is inside.", "Merkeze uzaklığı √2 < 2 olduğundan çemberin içindedir."] },
    { topic: "circles", difficulty: "hard", answer: 2, prompt: ["A circle is centered at (2, −1) and passes through (5, 3). What is r²?", "(2, −1) merkezli çember (5, 3)'ten geçiyor. r² kaçtır?"], options: [["7", "16", "25", "49"], ["7", "16", "25", "49"]], explanation: ["r² = (5 − 2)² + (3 − (−1))² = 9 + 16 = 25.", "r² = (5 − 2)² + (3 − (−1))² = 9 + 16 = 25."] },
    { topic: "circles", difficulty: "hard", answer: 0, prompt: ["What is the area of a circle with radius 0?", "Yarıçapı 0 olan çemberin alanı nedir?"], options: [["0", "π", "Undefined", "1"], ["0", "π", "Tanımsız", "1"]], explanation: ["A = πr², so when r = 0 the area is 0. The circle is a single point.", "A = πr² olduğundan r = 0 için alan 0'dır. Çember tek noktaya indirgenir."] },
    { topic: "conics", difficulty: "easy", answer: 3, prompt: ["What is the vertex of y = (x − 2)² + 1?", "y = (x − 2)² + 1 parabolünün tepesi nedir?"], options: [["(−2, 1)", "(2, −1)", "(−2, −1)", "(2, 1)"], ["(−2, 1)", "(2, −1)", "(−2, −1)", "(2, 1)"]], explanation: ["Vertex form y = a(x − h)² + k has vertex (h, k), here (2, 1).", "y = a(x − h)² + k tepe biçiminde tepe noktası (h, k), yani (2, 1)'dir."] },
    { topic: "conics", difficulty: "easy", answer: 0, prompt: ["Which equation is an ellipse centered at the origin?", "Orijinde merkezli elips denklemi hangisidir?"], options: [["x²/9 + y²/4 = 1", "x²/9 − y²/4 = 1", "y = x²", "x² + y² = 0"], ["x²/9 + y²/4 = 1", "x²/9 − y²/4 = 1", "y = x²", "x² + y² = 0"]], explanation: ["An ellipse has two positive squared terms that add to 1.", "Elipste iki pozitif kareli terimin toplamı 1'dir."] },
    { topic: "conics", difficulty: "medium", answer: 2, prompt: ["For x²/9 + y²/4 = 1, what are the semi-axis lengths?", "x²/9 + y²/4 = 1 için yarı eksen uzunlukları nedir?"], options: [["9 and 4", "3 and 4", "3 and 2", "√3 and √2"], ["9 ve 4", "3 ve 4", "3 ve 2", "√3 ve √2"]], explanation: ["The denominators are a² = 9 and b² = 4, so the semi-axes are 3 and 2.", "Paydalar a² = 9 ve b² = 4 olduğundan yarı eksenler 3 ve 2'dir."] },
    { topic: "conics", difficulty: "medium", answer: 1, prompt: ["Which standard form has squared terms with opposite signs?", "Hangi standart biçimde kareli terimlerin işaretleri zıttır?"], options: [["Ellipse", "Hyperbola", "Circle", "Parabola"], ["Elips", "Hiperbol", "Çember", "Parabol"]], explanation: ["A hyperbola has a difference of squared terms equal to 1.", "Hiperbolde kareli terimlerin farkı 1'e eşittir."] },
    { topic: "conics", difficulty: "hard", answer: 3, prompt: ["For x²/25 − y²/9 = 1, what are the vertices?", "x²/25 − y²/9 = 1 hiperbolünün köşeleri nedir?"], options: [["(0, ±3)", "(±5, ±3)", "(±3, 0)", "(±5, 0)"], ["(0, ±3)", "(±5, ±3)", "(±3, 0)", "(±5, 0)"]], explanation: ["The transverse axis is horizontal and a = √25 = 5, so vertices are (±5, 0).", "Enine eksen yatay ve a = √25 = 5 olduğundan köşeler (±5, 0)'dır."] },
    { topic: "conics", difficulty: "hard", answer: 1, prompt: ["What is the focus distance c for an ellipse with a = 5 and b = 3?", "a = 5 ve b = 3 olan elips için odak uzaklığı c nedir?"], options: [["2", "4", "8", "√34"], ["2", "4", "8", "√34"]], explanation: ["For an ellipse with a ≥ b, c² = a² − b² = 25 − 9 = 16, so c = 4.", "a ≥ b olan elipste c² = a² − b² = 25 − 9 = 16, dolayısıyla c = 4."] },
    { topic: "vectors", difficulty: "easy", answer: 2, prompt: ["What is the magnitude of vector (3, 4)?", "(3, 4) vektörünün büyüklüğü nedir?"], options: [["4", "6", "5", "7"], ["4", "6", "5", "7"]], explanation: ["√(3² + 4²) = √25 = 5.", "√(3² + 4²) = √25 = 5."] },
    { topic: "vectors", difficulty: "easy", answer: 0, prompt: ["What is (1, 2) + (3, −1)?", "(1, 2) + (3, −1) nedir?"], options: [["(4, 1)", "(2, 3)", "(4, 3)", "(3, −2)"], ["(4, 1)", "(2, 3)", "(4, 3)", "(3, −2)"]], explanation: ["Add corresponding components: (1 + 3, 2 + (−1)) = (4, 1).", "Karşılık gelen bileşenleri toplayın: (1 + 3, 2 + (−1)) = (4, 1)."] },
    { topic: "vectors", difficulty: "medium", answer: 0, prompt: ["What is the dot product of (2, 1) and (3, 4)?", "(2, 1) ve (3, 4) vektörlerinin skaler çarpımı nedir?"], options: [["10", "12", "11", "14"], ["10", "12", "11", "14"]], explanation: ["2·3 + 1·4 = 6 + 4 = 10.", "2·3 + 1·4 = 6 + 4 = 10."] },
    { topic: "vectors", difficulty: "medium", answer: 3, prompt: ["What is the angle between (1, 0) and (0, 1)?", "(1, 0) ile (0, 1) arasındaki açı nedir?"], options: [["0°", "45°", "60°", "90°"], ["0°", "45°", "60°", "90°"]], explanation: ["Their dot product is 0, so cos θ = 0 and θ = 90°.", "Skaler çarpımları 0 olduğundan cos θ = 0 ve θ = 90° olur."] },
    { topic: "vectors", difficulty: "hard", answer: 2, prompt: ["What is (4, 3) − (1, 5)?", "(4, 3) − (1, 5) nedir?"], options: [["(5, 8)", "(3, 8)", "(3, −2)", "(−3, 2)"], ["(5, 8)", "(3, 8)", "(3, −2)", "(−3, 2)"]], explanation: ["Subtract components: (4 − 1, 3 − 5) = (3, −2).", "Bileşenleri çıkarın: (4 − 1, 3 − 5) = (3, −2)."] },
    { topic: "vectors", difficulty: "hard", answer: 0, prompt: ["What is the angle between vectors (1, 1) and (1, −1)?", "(1, 1) ve (1, −1) vektörleri arasındaki açı nedir?"], options: [["90°", "0°", "45°", "180°"], ["90°", "0°", "45°", "180°"]], explanation: ["Their dot product is 1 − 1 = 0. Non-zero vectors with dot product 0 are perpendicular.", "Skaler çarpım 1 − 1 = 0'dır. Skaler çarpımı 0 olan sıfır olmayan vektörler diktir."] },
    { topic: "coordinates", difficulty: "easy", answer: 2, prompt: ["In which quadrant is (3, −4)?", "(3, −4) hangi bölgededir?"], options: [["I", "II", "III", "IV"], ["I", "II", "III", "IV"]], explanation: ["Step 1: x = 3 is positive and y = −4 is negative. Step 2: (+, −) identifies Quadrant IV.", "Adım 1: x = 3 pozitif, y = −4 negatiftir. Adım 2: (+, −) işaretleri IV. bölgeyi gösterir."] },
    { topic: "coordinates", difficulty: "medium", answer: 3, prompt: ["What is the distance from (−2, 1) to (4, 9)?", "(−2, 1) ile (4, 9) arasındaki uzaklık nedir?"], options: [["8", "9", "√52", "10"], ["8", "9", "√52", "10"]], explanation: ["Step 1: Δx = 4 − (−2) = 6 and Δy = 9 − 1 = 8. Step 2: d = √(6² + 8²) = √100 = 10.", "Adım 1: Δx = 4 − (−2) = 6 ve Δy = 9 − 1 = 8. Adım 2: d = √(6² + 8²) = √100 = 10."] },
    { topic: "coordinates", difficulty: "medium", answer: 1, prompt: ["What is the midpoint of (3, −5) and (−1, 7)?", "(3, −5) ve (−1, 7) noktalarının orta noktası nedir?"], options: [["(2, 1)", "(1, 1)", "(1, −1)", "(−2, 6)"], ["(2, 1)", "(1, 1)", "(1, −1)", "(−2, 6)"]], explanation: ["Step 1: Average the x-values: (3 + (−1))/2 = 1. Step 2: Average the y-values: (−5 + 7)/2 = 1. The midpoint is (1, 1).", "Adım 1: x değerlerinin ortalaması (3 + (−1))/2 = 1'dir. Adım 2: y değerlerinin ortalaması (−5 + 7)/2 = 1'dir. Orta nokta (1, 1)'dir."] },
    { topic: "coordinates", difficulty: "hard", answer: 2, prompt: ["A point is 10 units from (2, 1) and lies directly above it. What are its coordinates?", "Bir nokta (2, 1)'den 10 birim uzakta ve tam üzerindedir. Koordinatları nedir?"], options: [["(12, 1)", "(2, −9)", "(2, 11)", "(8, 7)"], ["(12, 1)", "(2, −9)", "(2, 11)", "(8, 7)"]], explanation: ["Step 1: Directly above means the x-coordinate stays 2. Step 2: Add 10 to y: 1 + 10 = 11. The point is (2, 11).", "Adım 1: Tam üzerinde olduğundan x koordinatı 2 kalır. Adım 2: y değerine 10 ekleyin: 1 + 10 = 11. Nokta (2, 11)'dir."] },
    { topic: "lines", difficulty: "easy", answer: 1, prompt: ["What is the slope of y = −2x + 7?", "y = −2x + 7 doğrusunun eğimi nedir?"], options: [["7", "−2", "2", "−7"], ["7", "−2", "2", "−7"]], explanation: ["Step 1: Compare with y = mx + b. Step 2: The coefficient of x is m = −2, so the slope is −2.", "Adım 1: Denklemi y = mx + b biçimiyle karşılaştırın. Adım 2: x'in katsayısı m = −2 olduğundan eğim −2'dir."] },
    { topic: "lines", difficulty: "medium", answer: 2, prompt: ["What is the equation of the line with slope −4 through (2, 3)?", "Eğimi −4 olan ve (2, 3)'ten geçen doğrunun denklemi nedir?"], options: [["y = −4x + 3", "y = 4x − 5", "y = −4x + 11", "y = −4x − 5"], ["y = −4x + 3", "y = 4x − 5", "y = −4x + 11", "y = −4x − 5"]], explanation: ["Step 1: Use y = mx + b with m = −4. Step 2: Substitute (2, 3): 3 = −4(2) + b, so b = 11. Therefore y = −4x + 11.", "Adım 1: m = −4 ile y = mx + b kullanın. Adım 2: (2, 3)'ü yerine koyun: 3 = −4(2) + b, buradan b = 11. Denklem y = −4x + 11 olur."] },
    { topic: "lines", difficulty: "medium", answer: 0, prompt: ["What is the equation of the horizontal line through (−3, 5)?", "(−3, 5)'ten geçen yatay doğrunun denklemi nedir?"], options: [["y = 5", "x = −3", "y = −3", "x = 5"], ["y = 5", "x = −3", "y = −3", "x = 5"]], explanation: ["Step 1: A horizontal line keeps the same y-coordinate. Step 2: The point has y = 5, so the equation is y = 5 (slope 0).", "Adım 1: Yatay doğru aynı y koordinatını korur. Adım 2: Noktanın y değeri 5 olduğundan denklem y = 5'tir (eğim 0)."] },
    { topic: "lines", difficulty: "hard", answer: 3, prompt: ["Where does x = 3 intersect y = 2x − 1?", "x = 3 doğrusu y = 2x − 1 doğrusunu nerede keser?"], options: [["(3, 2)", "(1, 3)", "(3, 4)", "(3, 5)"], ["(3, 2)", "(1, 3)", "(3, 4)", "(3, 5)"]], explanation: ["Step 1: The vertical line fixes x = 3. Step 2: Substitute into the other line: y = 2(3) − 1 = 5. The intersection is (3, 5).", "Adım 1: Dikey doğru x = 3 değerini sabitler. Adım 2: Diğer denklemde yerine koyun: y = 2(3) − 1 = 5. Kesişim (3, 5)'tir."] },
    { topic: "circles", difficulty: "easy", answer: 3, prompt: ["What is the radius of a circle when r² = 49?", "r² = 49 olduğunda çemberin yarıçapı nedir?"], options: [["49", "−7", "14", "7"], ["49", "−7", "14", "7"]], explanation: ["Step 1: Take the square root: |r| = √49 = 7. Step 2: A radius cannot be negative, so r = 7.", "Adım 1: Karekök alın: |r| = √49 = 7. Adım 2: Yarıçap negatif olamayacağından r = 7'dir."] },
    { topic: "circles", difficulty: "medium", answer: 0, prompt: ["Which equation has center (−2, 3) and radius 4?", "Merkezi (−2, 3), yarıçapı 4 olan çemberin denklemi hangisidir?"], options: [["(x + 2)² + (y − 3)² = 16", "(x − 2)² + (y + 3)² = 4", "(x + 2)² + (y − 3)² = 4", "(x − 2)² + (y − 3)² = 16"], ["(x + 2)² + (y − 3)² = 16", "(x − 2)² + (y + 3)² = 4", "(x + 2)² + (y − 3)² = 4", "(x − 2)² + (y − 3)² = 16"]], explanation: ["Step 1: Use (x − h)² + (y − k)² = r². Step 2: Substitute h = −2, k = 3, r = 4 to get (x + 2)² + (y − 3)² = 16.", "Adım 1: (x − h)² + (y − k)² = r² formülünü kullanın. Adım 2: h = −2, k = 3, r = 4 değerleriyle (x + 2)² + (y − 3)² = 16 elde edilir."] },
    { topic: "circles", difficulty: "medium", answer: 1, prompt: ["What is the area of a circle with radius 5?", "Yarıçapı 5 olan çemberin alanı nedir?"], options: [["10π", "25π", "5π", "50π"], ["10π", "25π", "5π", "50π"]], explanation: ["Step 1: Use A = πr². Step 2: Substitute r = 5: A = π(5²) = 25π square units.", "Adım 1: A = πr² formülünü kullanın. Adım 2: r = 5 için A = π(5²) = 25π birim karedir."] },
    { topic: "circles", difficulty: "hard", answer: 2, prompt: ["A circle centered at (1, 3) passes through (4, 7). What is r²?", "(1, 3) merkezli çember (4, 7)'den geçiyor. r² kaçtır?"], options: [["16", "20", "25", "49"], ["16", "20", "25", "49"]], explanation: ["Step 1: The coordinate changes are Δx = 4 − 1 = 3 and Δy = 7 − 3 = 4. Step 2: r² = Δx² + Δy² = 9 + 16 = 25.", "Adım 1: Koordinat değişimleri Δx = 4 − 1 = 3 ve Δy = 7 − 3 = 4'tür. Adım 2: r² = Δx² + Δy² = 9 + 16 = 25."] },
    { topic: "conics", difficulty: "easy", answer: 0, prompt: ["What is the vertex of y = −2(x + 1)² + 3?", "y = −2(x + 1)² + 3 parabolünün tepesi nedir?"], options: [["(−1, 3)", "(1, 3)", "(−1, −3)", "(2, 1)"], ["(−1, 3)", "(1, 3)", "(−1, −3)", "(2, 1)"]], explanation: ["Step 1: Match y = −2(x + 1)² + 3 to y = a(x − h)² + k. Step 2: x + 1 = x − (−1), so h = −1 and k = 3; the vertex is (−1, 3).", "Adım 1: Denklemi y = a(x − h)² + k biçimiyle karşılaştırın. Adım 2: x + 1 = x − (−1) olduğundan h = −1 ve k = 3'tür; tepe noktası (−1, 3)'tür."] },
    { topic: "conics", difficulty: "medium", answer: 1, prompt: ["For x²/16 + y²/9 = 1, what is the semi-major axis length?", "x²/16 + y²/9 = 1 elipsinin büyük yarı eksen uzunluğu nedir?"], options: [["3", "4", "9", "16"], ["3", "4", "9", "16"]], explanation: ["Step 1: The semi-axis lengths are √16 = 4 and √9 = 3. Step 2: The larger length is 4.", "Adım 1: Yarı eksen uzunlukları √16 = 4 ve √9 = 3'tür. Adım 2: Büyük olan uzunluk 4'tür."] },
    { topic: "conics", difficulty: "medium", answer: 2, prompt: ["What are the vertices of (y − 1)²/9 − (x + 2)²/4 = 1?", "(y − 1)²/9 − (x + 2)²/4 = 1 hiperbolünün köşeleri nedir?"], options: [["(−5, 1) and (1, 1)", "(−2, −2) and (−2, 2)", "(−2, 4) and (−2, −2)", "(−2, 1) and (−2, 4)"], ["(−5, 1) ve (1, 1)", "(−2, −2) ve (−2, 2)", "(−2, 4) ve (−2, −2)", "(−2, 1) ve (−2, 4)"]], explanation: ["Step 1: The positive y-term makes the transverse axis vertical, with center (−2, 1). Step 2: a = √9 = 3, so move 3 units up and down: vertices (−2, 4) and (−2, −2).", "Adım 1: Pozitif y terimi enine eksenin dikey olduğunu ve merkezin (−2, 1) olduğunu gösterir. Adım 2: a = √9 = 3 olduğundan merkezden 3 birim yukarı ve aşağı gidin: köşeler (−2, 4) ve (−2, −2)."] },
    { topic: "conics", difficulty: "hard", answer: 3, prompt: ["For y = 2(x − 1)² − 3, what is y when x = 3?", "y = 2(x − 1)² − 3 denkleminde x = 3 ise y kaçtır?"], options: [["1", "3", "4", "5"], ["1", "3", "4", "5"]], explanation: ["Step 1: Substitute x = 3: y = 2(3 − 1)² − 3. Step 2: Evaluate: y = 2(4) − 3 = 5.", "Adım 1: x = 3 değerini yerine koyun: y = 2(3 − 1)² − 3. Adım 2: Hesaplayın: y = 2(4) − 3 = 5."] },
    { topic: "vectors", difficulty: "easy", answer: 2, prompt: ["What is the magnitude of vector (−3, 4)?", "(−3, 4) vektörünün büyüklüğü nedir?"], options: [["1", "4", "5", "7"], ["1", "4", "5", "7"]], explanation: ["Step 1: Square the components: (−3)² = 9 and 4² = 16. Step 2: |v| = √(9 + 16) = 5.", "Adım 1: Bileşenlerin kareleri (−3)² = 9 ve 4² = 16'dır. Adım 2: |v| = √(9 + 16) = 5."] },
    { topic: "vectors", difficulty: "medium", answer: 0, prompt: ["What is the dot product of (1, −2) and (4, 3)?", "(1, −2) ve (4, 3) vektörlerinin skaler çarpımı nedir?"], options: [["−2", "2", "10", "−10"], ["−2", "2", "10", "−10"]], explanation: ["Step 1: Multiply matching components: 1·4 = 4 and (−2)·3 = −6. Step 2: Add them: 4 + (−6) = −2.", "Adım 1: Karşılık gelen bileşenleri çarpın: 1·4 = 4 ve (−2)·3 = −6. Adım 2: Toplayın: 4 + (−6) = −2."] },
    { topic: "vectors", difficulty: "medium", answer: 3, prompt: ["What is (−2, 5) + (4, −3)?", "(−2, 5) + (4, −3) nedir?"], options: [["(2, 8)", "(−6, 2)", "(2, −2)", "(2, 2)"], ["(2, 8)", "(−6, 2)", "(2, −2)", "(2, 2)"]], explanation: ["Step 1: Add x-components: −2 + 4 = 2. Step 2: Add y-components: 5 + (−3) = 2. The sum is (2, 2).", "Adım 1: x bileşenlerini toplayın: −2 + 4 = 2. Adım 2: y bileşenlerini toplayın: 5 + (−3) = 2. Toplam (2, 2)'dir."] },
    { topic: "vectors", difficulty: "hard", answer: 1, prompt: ["What is the angle between (1, 0) and (√3, 1)?", "(1, 0) ve (√3, 1) vektörleri arasındaki açı nedir?"], options: [["60°", "30°", "45°", "90°"], ["60°", "30°", "45°", "90°"]], explanation: ["Step 1: The dot product is √3 and the magnitudes are 1 and 2. Step 2: cos θ = √3/(1·2) = √3/2, so θ = 30°.", "Adım 1: Skaler çarpım √3, büyüklükler 1 ve 2'dir. Adım 2: cos θ = √3/(1·2) = √3/2 olduğundan θ = 30°'dir."] }
  ];

  const quizTopicCounts = Object.create(null);
  quizBank.forEach((question) => {
    quizTopicCounts[question.topic] = (quizTopicCounts[question.topic] || 0) + 1;
    question.id = `${question.topic}-${quizTopicCounts[question.topic]}`;
    const polish = polishQuizTranslations[question.topic][quizTopicCounts[question.topic] - 1];
    question.prompt.push(polish.prompt);
    question.options.push(polish.options);
    question.explanation.push(polish.explanation);
  });

  window.GeometryQuiz = Object.freeze({
    questions: quizBank,
    selectQuestions: (filters, random) => selectQuizQuestions(filters, random),
    prepareQuestion: (question, random) => randomizeQuestionAnswers(question, random),
    formatExplanation: formatQuizExplanation,
    translationCoverage
  });

  let coordinateView = { centerX: 0, centerY: 0, zoom: 1 };
  let activeQuiz = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizSelectedIndex = null;
  let incorrectQuestions = [];
  let quizTopicResults = {};
  let savedProgress = { attempts: 0, best: 0, byTopic: {} };

  function tr(key, values = {}) {
    const source = text[language][key] || text.en[key] || key;
    return source.replace(/\{(\w+)\}/g, (match, name) => values[name] === undefined ? match : String(values[name]));
  }

  function localeIndex() {
    return language === "tr" ? 1 : language === "pl" ? 2 : 0;
  }

  function translationCoverage(locale) {
    const catalog = text[locale];
    const keys = Object.keys(text.en);
    const missing = keys.filter((key) => !catalog || typeof catalog[key] !== "string" || !catalog[key].trim());
    return { total: keys.length, translated: keys.length - missing.length, missing };
  }

  function number(value, places = 2) {
    if (!Number.isFinite(value)) return "—";
    return M.round(value, places).toFixed(Number.isInteger(M.round(value, places)) ? 0 : places);
  }

  function localizedNumber(value, places = 2) {
    const formatted = number(value, places);
    return language === "en" ? formatted : formatted.replace(".", ",");
  }

  function rangeValueText(input) {
    const decimalPlaces = (input.step.split(".")[1] || "").length;
    return Number(input.value).toLocaleString(
      language === "pl" ? "pl-PL" : language === "tr" ? "tr-TR" : "en",
      { maximumFractionDigits: Math.min(decimalPlaces, 4) }
    );
  }

  function updateRangeReadout(input) {
    const output = input.parentElement.querySelector("output");
    if (!output) return;
    const value = rangeValueText(input);
    output.value = value;
    output.textContent = value;
    input.setAttribute("aria-valuetext", tr("sliderValue", { value }));
  }

  function updateRangeReadouts() {
    $$('input[type="range"]').forEach(updateRangeReadout);
  }

  function initializeRangeControls() {
    $$('#main-content input[type="number"]').forEach((input) => {
      input.type = "range";
      const wrapper = document.createElement("span");
      wrapper.className = "range-control";
      const output = document.createElement("output");
      output.setAttribute("aria-hidden", "true");
      input.replaceWith(wrapper);
      wrapper.append(input, output);
      updateRangeReadout(input);
      input.addEventListener("input", () => updateRangeReadout(input));
    });
  }

  function svgNode(tag, attrs = {}, content) {
    const element = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, String(value)));
    if (content !== undefined) element.textContent = content;
    return element;
  }

  function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value;
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn("Geometry Lab could not read local storage:", error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("Geometry Lab could not save local storage:", error);
      showToast(tr("storageError"));
      return false;
    }
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.title = tr("pageTitle");
    const description = $('meta[name="description"]');
    if (description) description.content = tr("pageDescription");
    $$("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (text[language][key]) element.innerHTML = text[language][key];
    });
    $$("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = tr(element.dataset.i18nPlaceholder);
    });
    $$("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", tr(element.dataset.i18nAriaLabel));
    });
    [
      ["#zoom-out", "zoomOut"],
      ["#zoom-in", "zoomIn"],
      ["#line-graph", "lineGraphAria"],
      ["#circle-graph", "circleGraphAria"],
      ["#conic-graph", "conicGraphAria"],
      ["#vector-graph", "vectorGraphAria"]
    ].forEach(([selector, key]) => $(selector).setAttribute("aria-label", tr(key)));
    $("#language-select").value = language;
    $("#current-section").textContent = tr($("#current-section").dataset.i18n || "navHome");
    $("#mobile-menu").setAttribute("aria-label", tr($("#mobile-menu").getAttribute("aria-expanded") === "true" ? "menuClose" : "menuOpen"));
    $("#theme-toggle").setAttribute("aria-label", tr(theme === "dark" ? "switchLight" : "switchDark"));
    updateHeroMotionControl();
    updateRangeReadouts();
    updateCoordinate();
    updateLines();
    updateCircle();
    updateConic();
    updateVectors();
    updateQuizAvailability();
    renderSavedProgress();
    if (activeQuiz.length && !$("#quiz-active").hidden) renderQuizQuestion(true);
    else if (activeQuiz.length && !$("#quiz-results").hidden) renderQuizOutcome();
  }

  function saveSettings() {
    writeStorage(STORAGE.settings, { language, theme });
  }

  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    $("#theme-icon").textContent = theme === "dark" ? "☼" : "☾";
    $("#theme-toggle").querySelector(".theme-text").textContent = tr(theme === "dark" ? "darkTheme" : "lightTheme");
    $("#theme-toggle").setAttribute("aria-label", tr(theme === "dark" ? "switchLight" : "switchDark"));
    saveSettings();
  }

  function chartMap(x, y, range = GRAPH.range) {
    const plotSize = GRAPH.width - GRAPH.left - GRAPH.right;
    const scale = plotSize / (2 * range);
    return {
      x: GRAPH.width / 2 + x * scale,
      y: GRAPH.height / 2 - y * scale
    };
  }

  function chartUnmap(pixelX, pixelY, range = GRAPH.range) {
    const plotSize = GRAPH.width - GRAPH.left - GRAPH.right;
    const scale = plotSize / (2 * range);
    return { x: (pixelX - GRAPH.width / 2) / scale, y: (GRAPH.height / 2 - pixelY) / scale };
  }

  function graphValueToPixel(x, y, view = coordinateView) {
    const halfRange = GRAPH.range / view.zoom;
    const plotSize = GRAPH.width - GRAPH.left - GRAPH.right;
    const scale = plotSize / (2 * halfRange);
    return {
      x: GRAPH.width / 2 + (x - view.centerX) * scale,
      y: GRAPH.height / 2 - (y - view.centerY) * scale
    };
  }

  function graphPixelToValue(pixelX, pixelY, view = coordinateView) {
    const halfRange = GRAPH.range / view.zoom;
    const plotSize = GRAPH.width - GRAPH.left - GRAPH.right;
    const scale = plotSize / (2 * halfRange);
    return {
      x: view.centerX + (pixelX - GRAPH.width / 2) / scale,
      y: view.centerY - (pixelY - GRAPH.height / 2) / scale
    };
  }

  function axisRange(view = null) {
    if (!view) return { minX: -GRAPH.range, maxX: GRAPH.range, minY: -GRAPH.range, maxY: GRAPH.range };
    const half = GRAPH.range / view.zoom;
    return { minX: view.centerX - half, maxX: view.centerX + half, minY: view.centerY - half, maxY: view.centerY + half };
  }

  function drawGrid(svgId, gridId, axesId, view = null) {
    const grid = document.getElementById(gridId);
    const axes = document.getElementById(axesId);
    grid.replaceChildren();
    axes.replaceChildren();
    const bounds = axisRange(view);
    const span = bounds.maxX - bounds.minX;
    const step = !view ? 1 : span > 28 ? 2 : span > 14 ? 1 : span > 7 ? 0.5 : 0.25;
    const minX = Math.ceil(bounds.minX / step) * step;
    const minY = Math.ceil(bounds.minY / step) * step;
    const maxX = bounds.maxX;
    const maxY = bounds.maxY;
    const map = (x, y) => view ? graphValueToPixel(x, y, view) : chartMap(x, y);
    const x0 = map(0, 0).x;
    const y0 = map(0, 0).y;
    for (let x = minX; x <= maxX + step / 100; x += step) {
      const p1 = map(x, bounds.minY);
      const p2 = map(x, bounds.maxY);
      grid.append(svgNode("line", { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, class: "grid-line" }));
      if (Math.abs(x) > 1e-8 && Math.abs(x / step - Math.round(x / step)) < 1e-6 && step >= 0.5) {
        axes.append(svgNode("text", { x: p1.x, y: Math.min(GRAPH.height - 9, Math.max(12, y0 + 14)), "text-anchor": "middle", class: "tick-label" }, number(x, 2)));
      }
    }
    for (let y = minY; y <= maxY + step / 100; y += step) {
      const p1 = map(bounds.minX, y);
      const p2 = map(bounds.maxX, y);
      grid.append(svgNode("line", { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, class: "grid-line" }));
      if (Math.abs(y) > 1e-8 && Math.abs(y / step - Math.round(y / step)) < 1e-6 && step >= 0.5) {
        axes.append(svgNode("text", { x: Math.min(GRAPH.width - 6, Math.max(28, x0 - 8)), y: p1.y + 3, "text-anchor": "end", class: "tick-label" }, number(y, 2)));
      }
    }
    if (bounds.minY <= 0 && bounds.maxY >= 0) axes.append(svgNode("line", { x1: GRAPH.left, y1: y0, x2: GRAPH.width - GRAPH.right, y2: y0, class: "axis-line" }));
    if (bounds.minX <= 0 && bounds.maxX >= 0) axes.append(svgNode("line", { x1: x0, y1: GRAPH.top, x2: x0, y2: GRAPH.height - GRAPH.bottom, class: "axis-line" }));
    if (bounds.minX <= 0 && bounds.maxX >= 0 && bounds.minY <= 0 && bounds.maxY >= 0) axes.append(svgNode("circle", { cx: x0, cy: y0, r: 2.5, class: "origin-dot" }));
    axes.append(
      svgNode("text", { x: GRAPH.width - GRAPH.right + 4, y: y0 - 8, class: "axis-label" }, "x"),
      svgNode("text", { x: x0 + 7, y: GRAPH.top + 10, class: "axis-label" }, "y")
    );
    const svg = document.getElementById(svgId);
    svg.setAttribute("viewBox", `0 0 ${GRAPH.width} ${GRAPH.height}`);
  }

  function setError(selector, message) {
    setText(selector, message);
  }

  function valuesFrom(inputs, min, max) {
    const values = inputs.map((input) => input.valueAsNumber);
    const invalidIndex = values.findIndex((value) => !Number.isFinite(value) || value < min || value > max);
    if (invalidIndex !== -1) return { values: null, invalid: inputs[invalidIndex] };
    return { values };
  }

  function showValidation(input, min, max) {
    const field = input.labels && input.labels.length ? input.labels[0].textContent : input.id;
    return tr("invalidValue", { field, min, max });
  }

  function hideGraphElements(selectors) {
    selectors.forEach((selector) => {
      const element = $(selector);
      if (element) element.setAttribute("visibility", "hidden");
    });
  }

  function formatPoint(point) {
    const separator = language === "pl" ? "; " : ", ";
    return `(${localizedNumber(point.x)}${separator}${localizedNumber(point.y)})`;
  }

  function quadrantLabel(point) {
    const result = M.quadrant(point);
    if (result === "origin") return tr("axisOrigin");
    if (result === "x-axis") return tr("pointOnAxis", { axis: tr("xAxis") });
    if (result === "y-axis") return tr("pointOnAxis", { axis: tr("yAxis") });
    return tr("quadrant", { value: result });
  }

  function coordinatePoints() {
    return {
      a: { x: $("#coord-ax").valueAsNumber, y: $("#coord-ay").valueAsNumber },
      b: { x: $("#coord-bx").valueAsNumber, y: $("#coord-by").valueAsNumber }
    };
  }

  function updateCoordinate() {
    updateRangeReadouts();
    drawGrid("coordinate-graph", "coordinate-grid", "coordinate-axes", coordinateView);
    const inputs = ["#coord-ax", "#coord-ay", "#coord-bx", "#coord-by"].map($);
    const valid = valuesFrom(inputs, -50, 50);
    if (!valid.values) {
      setError("#coordinate-error", showValidation(valid.invalid, -50, 50));
      setText("#coordinate-distance", "—");
      setText("#coordinate-midpoint", "—");
      setText("#coordinate-steps", "");
      setText("#quadrant-a", "—");
      setText("#quadrant-b", "—");
      hideGraphElements(["#coordinate-segment"]);
      $("#coordinate-points").replaceChildren();
      $("#coordinate-labels").replaceChildren();
      return;
    }
    const { a, b } = coordinatePoints();
    const d = M.distance(a, b);
    const midpoint = M.midpoint(a, b);
    const pa = graphValueToPixel(a.x, a.y);
    const pb = graphValueToPixel(b.x, b.y);
    const segment = $("#coordinate-segment");
    segment.setAttribute("x1", pa.x); segment.setAttribute("y1", pa.y);
    segment.setAttribute("x2", pb.x); segment.setAttribute("y2", pb.y);
    segment.removeAttribute("visibility");
    const makePoint = (name, value, position, pointClass) => {
      const group = svgNode("g", { tabindex: 0, role: "button", "aria-label": `${name} ${formatPoint(value)}. ${tr("pointKeyboardHint")}`, "aria-keyshortcuts": "ArrowUp ArrowDown ArrowLeft ArrowRight", "data-point": name.toLowerCase() });
      group.append(svgNode("circle", { cx: position.x, cy: position.y, r: 7, class: pointClass }));
      return group;
    };
    $("#coordinate-points").replaceChildren(
      makePoint("A", a, pa, "coord-point-a"),
      makePoint("B", b, pb, "coord-point-b")
    );
    $("#coordinate-labels").replaceChildren(
      svgNode("text", { x: pa.x + 10, y: pa.y - 11, class: "plot-label" }, `A ${formatPoint(a)}`),
      svgNode("text", { x: pb.x + 10, y: pb.y - 11, class: "plot-label" }, `B ${formatPoint(b)}`),
      svgNode("text", { x: pa.x + 8, y: pa.y + 18, class: "plot-label" }, formatPoint(a)),
      svgNode("text", { x: pb.x + 8, y: pb.y + 18, class: "plot-label" }, formatPoint(b))
    );
    setError("#coordinate-error", a.x === b.x && a.y === b.y ? tr("identicalPoints") : "");
    setText("#coordinate-distance", localizedNumber(d));
    setText("#coordinate-midpoint", formatPoint(midpoint));
    setText("#quadrant-a", quadrantLabel(a));
    setText("#quadrant-b", quadrantLabel(b));
    setText("#coordinate-steps", tr("distanceSteps", {
      dx: localizedNumber(b.x - a.x), dy: localizedNumber(b.y - a.y), distance: localizedNumber(d),
      ax: localizedNumber(a.x), bx: localizedNumber(b.x), ay: localizedNumber(a.y), by: localizedNumber(b.y),
      mx: localizedNumber(midpoint.x), my: localizedNumber(midpoint.y)
    }));
  }

  function inputPoint(xSelector, ySelector) {
    return { x: $(xSelector).valueAsNumber, y: $(ySelector).valueAsNumber };
  }

  function setCoordinatePoint(which, point, shouldSnap = $("#grid-snap").checked) {
    const selectors = which === "a" ? ["#coord-ax", "#coord-ay"] : ["#coord-bx", "#coord-by"];
    const x = shouldSnap ? Math.round(point.x) : point.x;
    const y = shouldSnap ? Math.round(point.y) : point.y;
    $(selectors[0]).value = String(Math.max(-50, Math.min(50, M.round(x, 2))));
    $(selectors[1]).value = String(Math.max(-50, Math.min(50, M.round(y, 2))));
    updateCoordinate();
  }

  function clientToSvg(svg, event) {
    const point = svg.createSVGPoint();
    point.x = event.clientX; point.y = event.clientY;
    const matrix = svg.getScreenCTM();
    if (!matrix) return null;
    const local = point.matrixTransform(matrix.inverse());
    return { x: local.x, y: local.y };
  }

  function setupCoordinateInteractions() {
    const svg = $("#coordinate-graph");
    let activePointer = null;
    svg.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      const pointNode = event.target.closest("[data-point]");
      const local = clientToSvg(svg, event);
      if (!local) return;
      activePointer = { id: event.pointerId, point: pointNode ? pointNode.dataset.point : null, last: local };
      svg.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    svg.addEventListener("pointermove", (event) => {
      if (!activePointer || activePointer.id !== event.pointerId) return;
      const local = clientToSvg(svg, event);
      if (!local) return;
      if (activePointer.point) {
        const value = graphPixelToValue(local.x, local.y);
        setCoordinatePoint(activePointer.point, value);
      } else {
        const previous = graphPixelToValue(activePointer.last.x, activePointer.last.y);
        const current = graphPixelToValue(local.x, local.y);
        coordinateView.centerX += previous.x - current.x;
        coordinateView.centerY += previous.y - current.y;
        activePointer.last = local;
        updateCoordinate();
      }
    });
    const endPointer = (event) => {
      if (activePointer && activePointer.id === event.pointerId) activePointer = null;
    };
    svg.addEventListener("pointerup", endPointer);
    svg.addEventListener("pointercancel", endPointer);
    svg.addEventListener("wheel", (event) => {
      event.preventDefault();
      const local = clientToSvg(svg, event);
      if (!local) return;
      const before = graphPixelToValue(local.x, local.y);
      coordinateView.zoom = Math.max(.5, Math.min(5, coordinateView.zoom * (event.deltaY < 0 ? 1.15 : 1 / 1.15)));
      const after = graphPixelToValue(local.x, local.y);
      coordinateView.centerX += before.x - after.x;
      coordinateView.centerY += before.y - after.y;
      updateCoordinate();
    }, { passive: false });
    svg.addEventListener("keydown", (event) => {
      const pointNode = event.target.closest("[data-point]");
      if (!pointNode || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const current = coordinatePoints()[pointNode.dataset.point];
      const snap = $("#grid-snap").checked;
      const amount = snap ? 1 : .5;
      if (event.key === "ArrowUp") current.y += amount;
      if (event.key === "ArrowDown") current.y -= amount;
      if (event.key === "ArrowLeft") current.x -= amount;
      if (event.key === "ArrowRight") current.x += amount;
      setCoordinatePoint(pointNode.dataset.point, current, snap);
      $(`[data-point="${pointNode.dataset.point}"]`).focus();
    });
  }

  function lineEquation(line) {
    if (line.type === "vertical") return `x = ${localizedNumber(line.x)}`;
    if (line.type === "point") return "—";
    if (line.slope === 0) return `y = ${localizedNumber(line.intercept)}`;
    const slope = line.slope === 1 ? "" : line.slope === -1 ? "−" : localizedNumber(line.slope);
    const xPart = `${slope}x`;
    if (line.intercept === 0) return `y = ${xPart}`;
    const sign = line.intercept < 0 ? " − " : " + ";
    return `y = ${xPart}${sign}${localizedNumber(Math.abs(line.intercept))}`;
  }

  function clippedLinePoints(line) {
    const points = [];
    const add = (x, y) => {
      if (x >= -GRAPH.range - 1e-8 && x <= GRAPH.range + 1e-8 && y >= -GRAPH.range - 1e-8 && y <= GRAPH.range + 1e-8
        && !points.some((p) => Math.abs(p.x - x) < 1e-8 && Math.abs(p.y - y) < 1e-8)) points.push({ x, y });
    };
    if (line.type === "vertical") return [{ x: line.x, y: -GRAPH.range }, { x: line.x, y: GRAPH.range }];
    if (line.type === "slope") {
      if (line.slope === 0) return [{ x: -GRAPH.range, y: line.intercept }, { x: GRAPH.range, y: line.intercept }];
      [-GRAPH.range, GRAPH.range].forEach((x) => add(x, line.slope * x + line.intercept));
      [-GRAPH.range, GRAPH.range].forEach((y) => add((y - line.intercept) / line.slope, y));
    }
    return points.slice(0, 2);
  }

  function updateLines() {
    updateRangeReadouts();
    drawGrid("line-graph", "line-grid", "line-axes");
    const pointFields = ["#line-x1", "#line-y1", "#line-x2", "#line-y2"].map($);
    const pointValues = valuesFrom(pointFields, -50, 50);
    const parameterFields = $("#line-two-vertical").checked ? [$("#line-x")] : [$("#line-slope"), $("#line-intercept")];
    const parameters = $("#line-two-vertical").checked
      ? valuesFrom(parameterFields, -50, 50)
      : valuesFrom(parameterFields, -20, 50);
    if (!pointValues.values || !parameters.values) {
      const invalid = pointValues.invalid || parameters.invalid;
      setError("#line-error", showValidation(invalid, invalid === $("#line-slope") ? -20 : -50, invalid === $("#line-slope") ? 20 : 50));
      setText("#line-one-equation", "—"); setText("#line-two-equation", "—");
      setText("#line-relation", "—"); setText("#line-intersection", "");
      setText("#line-steps", "");
      hideGraphElements(["#line-one-plot", "#line-two-plot"]);
      $("#line-markers").replaceChildren();
      return;
    }
    const a = inputPoint("#line-x1", "#line-y1");
    const b = inputPoint("#line-x2", "#line-y2");
    const lineOne = M.lineThroughPoints(a, b);
    const lineTwo = M.lineFromParameters({
      vertical: $("#line-two-vertical").checked,
      x: $("#line-x").valueAsNumber,
      slope: $("#line-slope").valueAsNumber,
      intercept: $("#line-intercept").valueAsNumber
    });
    $("#line-slope").disabled = $("#line-two-vertical").checked;
    $("#line-intercept").disabled = $("#line-two-vertical").checked;
    $("#line-x").disabled = !$("#line-two-vertical").checked;
    if (lineOne.type === "point") {
      setError("#line-error", tr("lineNeedPoints"));
      setText("#line-one-equation", "—"); setText("#line-two-equation", lineEquation(lineTwo));
      setText("#line-relation", tr("relationUndefined")); setText("#line-intersection", "");
      setText("#line-steps", "");
      hideGraphElements(["#line-one-plot", "#line-two-plot"]);
      $("#line-markers").replaceChildren();
      return;
    }
    setError("#line-error", "");
    setText("#line-one-equation", lineEquation(lineOne));
    setText("#line-two-equation", lineEquation(lineTwo));
    const relation = M.lineRelation(lineOne, lineTwo);
    const relationKey = { parallel: "relationParallel", coincident: "relationCoincident", perpendicular: "relationPerpendicular", intersecting: "relationIntersecting", undefined: "relationUndefined" }[relation.type];
    setText("#line-relation", tr(relationKey));
    let intersectionText = tr("noIntersection");
    $("#line-markers").replaceChildren();
    if (relation.intersection) {
      const pixel = chartMap(relation.intersection.x, relation.intersection.y);
      intersectionText = tr("intersectionAt", { x: localizedNumber(relation.intersection.x), y: localizedNumber(relation.intersection.y) });
      $("#line-markers").append(svgNode("circle", { cx: pixel.x, cy: pixel.y, r: 5, class: "intersection-dot" }));
    }
    setText("#line-intersection", intersectionText);
    const lineOnePoints = clippedLinePoints(lineOne);
    const lineTwoPoints = clippedLinePoints(lineTwo);
    [["#line-one-plot", lineOnePoints], ["#line-two-plot", lineTwoPoints]].forEach(([selector, points]) => {
      const node = $(selector);
      if (points.length < 2) { node.setAttribute("visibility", "hidden"); return; }
      const p1 = chartMap(points[0].x, points[0].y);
      const p2 = chartMap(points[1].x, points[1].y);
      node.setAttribute("x1", p1.x); node.setAttribute("y1", p1.y); node.setAttribute("x2", p2.x); node.setAttribute("y2", p2.y);
      node.removeAttribute("visibility");
    });
    const slopeText = lineOne.type === "vertical" ? tr("slopeUndefined") : localizedNumber(lineOne.slope);
    const slopeSteps = lineOne.type === "vertical"
      ? `${tr("verticalLine", { x: localizedNumber(lineOne.x) })}. m = ${tr("slopeUndefined")}.`
      : `${tr("slopeStep", { y2: localizedNumber(b.y), y1: localizedNumber(a.y), x2: localizedNumber(b.x), x1: localizedNumber(a.x), slope: slopeText })} ${tr("lineInterceptStep", { intercept: localizedNumber(lineOne.intercept) })}`;
    setText("#line-steps", `${slopeSteps} ${tr("relationStep", { relation: tr(relationKey) })}`);
  }

  function updateCircle() {
    updateRangeReadouts();
    drawGrid("circle-graph", "circle-grid", "circle-axes");
    const inputs = ["#circle-h", "#circle-k", "#circle-r", "#circle-px", "#circle-py"].map($);
    const valid = valuesFrom(inputs, -50, 50);
    if (!valid.values || $("#circle-r").valueAsNumber < 0) {
      setError("#circle-error", valid.invalid ? showValidation(valid.invalid, -50, 50) : tr("invalidCircle"));
      setText("#circle-equation", "—"); setText("#circle-position", "—");
      setText("#circle-point-distance", "—"); setText("#circle-area", "—");
      setText("#circle-circumference", "—"); setText("#circle-steps", "");
      hideGraphElements(["#circle-plot", "#circle-radius-plot", "#circle-test-point"]);
      $("#circle-markers").replaceChildren();
      return;
    }
    const h = $("#circle-h").valueAsNumber, k = $("#circle-k").valueAsNumber, radius = $("#circle-r").valueAsNumber;
    const point = inputPoint("#circle-px", "#circle-py");
    const metrics = M.circleMetrics({ h, k, radius });
    const position = M.pointCirclePosition(point, { h, k, radius });
    const center = chartMap(h, k), edge = chartMap(h + radius, k), test = chartMap(point.x, point.y);
    const circle = $("#circle-plot");
    circle.setAttribute("cx", center.x); circle.setAttribute("cy", center.y);
    circle.setAttribute("r", radius * (GRAPH.width - GRAPH.left - GRAPH.right) / (2 * GRAPH.range));
    circle.removeAttribute("visibility");
    const radiusLine = $("#circle-radius-plot");
    radiusLine.setAttribute("x1", center.x); radiusLine.setAttribute("y1", center.y);
    radiusLine.setAttribute("x2", edge.x); radiusLine.setAttribute("y2", edge.y);
    radiusLine.setAttribute("visibility", radius === 0 ? "hidden" : "visible");
    const testNode = $("#circle-test-point");
    testNode.setAttribute("cx", test.x); testNode.setAttribute("cy", test.y); testNode.removeAttribute("visibility");
    $("#circle-markers").replaceChildren(
      svgNode("circle", { cx: center.x, cy: center.y, r: 4, class: "origin-dot" }),
      svgNode("text", { x: center.x + 8, y: center.y - 9, class: "plot-label" }, `C ${formatPoint({ x: h, y: k })}`),
      svgNode("text", { x: test.x + 8, y: test.y - 9, class: "plot-label" }, `P ${formatPoint(point)}`),
      ...(radius === 0 ? [] : [svgNode("text", { x: (center.x + edge.x) / 2, y: center.y - 7, class: "plot-label" }, `r = ${localizedNumber(radius)}`)])
    );
    const positionKey = { inside: "circleInside", on: "circleOn", outside: "circleOutside" }[position.position];
    setText("#circle-equation", `(x ${h < 0 ? "+" : "−"} ${localizedNumber(Math.abs(h))})² + (y ${k < 0 ? "+" : "−"} ${localizedNumber(Math.abs(k))})² = ${localizedNumber(metrics.equationRight)}`);
    setText("#circle-position", tr(positionKey));
    setText("#circle-point-distance", localizedNumber(position.distance));
    setText("#circle-area", localizedNumber(metrics.area));
    setText("#circle-circumference", localizedNumber(metrics.circumference));
    setError("#circle-error", radius === 0 ? tr("radiusZero") : "");
    setText("#circle-steps", `d(C, P) = √((${localizedNumber(point.x)} − (${localizedNumber(h)}))² + (${localizedNumber(point.y)} − (${localizedNumber(k)}))²) = ${localizedNumber(position.distance)}. ${localizedNumber(position.distance)} ${position.position === "inside" ? "<" : position.position === "outside" ? ">" : "="} r (${localizedNumber(radius)}).`);
  }

  function currentConic() {
    return {
      type: $("#conic-type").value,
      h: $("#conic-h").valueAsNumber,
      k: $("#conic-k").valueAsNumber,
      a: $("#conic-a").valueAsNumber,
      b: $("#conic-b").valueAsNumber,
      orientation: $("#conic-orientation").value
    };
  }

  function plotConic(conic) {
    const dParts = [];
    const point = (x, y) => {
      if (!Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > GRAPH.range || Math.abs(y) > GRAPH.range) return null;
      const p = chartMap(x, y);
      return `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    };
    if (conic.type === "parabola") {
      let active = false;
      const commands = [];
      for (let x = -GRAPH.range; x <= GRAPH.range + .001; x += .04) {
        const y = conic.a * (x - conic.h) ** 2 + conic.k;
        const p = point(x, y);
        if (!p) { active = false; continue; }
        commands.push(`${active ? "L" : "M"} ${p}`);
        active = true;
      }
      dParts.push(commands.join(" "));
    } else if (conic.type === "ellipse") {
      const commands = [];
      let active = false;
      let fullyVisible = true;
      for (let i = 0; i <= 240; i += 1) {
        const theta = 2 * Math.PI * i / 240;
        const x = conic.h + conic.a * Math.cos(theta);
        const y = conic.k + conic.b * Math.sin(theta);
        const p = point(x, y);
        if (!p) { active = false; fullyVisible = false; continue; }
        commands.push(`${active ? "L" : "M"} ${p}`);
        active = true;
      }
      dParts.push(`${commands.join(" ")}${fullyVisible ? " Z" : ""}`);
    } else {
      for (const sign of [-1, 1]) {
        const commands = [];
        let active = false;
        for (let i = 0; i <= 160; i += 1) {
          const t = -2.7 + 5.4 * i / 160;
          let x = sign * conic.a * Math.cosh(t);
          let y = conic.b * Math.sinh(t);
          if (conic.orientation === "vertical") [x, y] = [y, x];
          const p = point(conic.h + x, conic.k + y);
          if (!p) { active = false; continue; }
          commands.push(`${active ? "L" : "M"} ${p}`);
          active = true;
        }
        dParts.push(commands.join(" "));
      }
    }
    return dParts.filter(Boolean).join(" ");
  }

  function updateConic() {
    const type = $("#conic-type").value;
    const aInput = $("#conic-a");
    const bInput = $("#conic-b");
    bInput.min = "0.1";
    bInput.max = "10";
    bInput.step = "0.1";
    if (type === "parabola") {
      aInput.min = "-10";
      aInput.max = "10";
      aInput.step = "0.5";
    } else {
      aInput.min = "0.5";
      aInput.max = "10";
      aInput.step = "0.5";
      if (Number(aInput.value) < 0.5) aInput.value = "0.5";
    }
    updateRangeReadouts();
    drawGrid("conic-graph", "conic-grid", "conic-axes");
    const conic = currentConic();
    const inputs = ["#conic-h", "#conic-k", "#conic-a", "#conic-b"].map($);
    const valid = valuesFrom(inputs, -10, 10);
    const invalid = !valid.values || (conic.type === "parabola" ? conic.a === 0 : conic.a <= 0 || conic.b <= 0);
    $("#conic-b-field").hidden = conic.type === "parabola";
    $("#conic-orientation-field").hidden = conic.type !== "hyperbola";
    $("#conic-b").disabled = conic.type === "parabola";
    $("#conic-name").textContent = tr(conic.type);
    if (invalid) {
      setError("#conic-error", tr("conicInvalid"));
      setText("#conic-equation", "—"); setText("#conic-steps", "");
      $("#conic-plot").setAttribute("visibility", "hidden");
      $("#conic-markers").replaceChildren();
      return;
    }
    const path = plotConic(conic);
    if (!path) {
      setError("#conic-error", tr("conicNotVisible"));
      $("#conic-plot").setAttribute("visibility", "hidden");
    } else {
      setError("#conic-error", "");
      $("#conic-plot").setAttribute("d", path);
      $("#conic-plot").removeAttribute("visibility");
    }
    const values = { h: localizedNumber(conic.h), k: localizedNumber(conic.k), a: localizedNumber(conic.a), b: localizedNumber(conic.b), a2: localizedNumber(conic.a ** 2), b2: localizedNumber(conic.b ** 2) };
    const equationKey = { parabola: "conicParabolaEquation", ellipse: "conicEllipseEquation", hyperbola: "conicHyperbolaEquation" }[conic.type];
    let equation = tr(equationKey, values);
    if (conic.type === "hyperbola" && conic.orientation === "vertical") {
      equation = `(y − ${values.k})²/${values.a2} − (x − ${values.h})²/${values.b2} = 1`;
    } else if (conic.type === "parabola") {
      const hTerm = conic.h < 0 ? `(x + ${localizedNumber(Math.abs(conic.h))})²` : `(x − ${localizedNumber(conic.h)})²`;
      const kTerm = conic.k < 0 ? ` − ${localizedNumber(Math.abs(conic.k))}` : ` + ${localizedNumber(conic.k)}`;
      const aTerm = conic.a === 1 ? "" : conic.a === -1 ? "−" : `${localizedNumber(conic.a)}`;
      equation = `y = ${aTerm}${hTerm}${kTerm}`;
    }
    setText("#conic-equation", equation);
    const stepsKey = { parabola: "parabolaSteps", ellipse: "ellipseSteps", hyperbola: "hyperbolaSteps" }[conic.type];
    setText("#conic-steps", tr(stepsKey, values));
    const center = chartMap(conic.h, conic.k);
    const markerText = conic.type === "parabola" ? tr("conicVertex", values) : tr(`${conic.type}Center`, values);
    $("#conic-markers").replaceChildren(svgNode("circle", { cx: center.x, cy: center.y, r: 3.5, class: "origin-dot" }), svgNode("text", { x: center.x + 8, y: center.y - 8, class: "plot-label" }, markerText));
  }

  function updateVectors() {
    updateRangeReadouts();
    drawGrid("vector-graph", "vector-grid", "vector-axes");
    const inputs = ["#vector-ax", "#vector-ay", "#vector-bx", "#vector-by"].map($);
    const valid = valuesFrom(inputs, -10, 10);
    if (!valid.values) {
      setError("#vector-error", showValidation(valid.invalid, -10, 10));
      ["#vector-magnitude-a", "#vector-magnitude-b", "#vector-resultant", "#vector-dot", "#vector-angle"].forEach((selector) => setText(selector, "—"));
      setText("#vector-steps", "");
      hideGraphElements(["#vector-a-plot", "#vector-b-plot", "#vector-result-plot"]);
      $("#vector-markers").replaceChildren();
      return;
    }
    setError("#vector-error", "");
    const result = M.vectorOperations(inputPoint("#vector-ax", "#vector-ay"), inputPoint("#vector-bx", "#vector-by"));
    const resultant = $("#vector-operation").value === "sum" ? result.sum : result.difference;
    const origin = chartMap(0, 0), a = chartMap(result.a.x, result.a.y), b = chartMap(result.b.x, result.b.y), r = chartMap(resultant.x, resultant.y);
    const drawVector = (selector, endpoint) => {
      const line = $(selector);
      line.setAttribute("x1", origin.x); line.setAttribute("y1", origin.y);
      line.setAttribute("x2", endpoint.x); line.setAttribute("y2", endpoint.y);
      line.setAttribute("visibility", "visible");
    };
    drawVector("#vector-a-plot", a); drawVector("#vector-b-plot", b); drawVector("#vector-result-plot", r);
    $("#vector-markers").replaceChildren(
      svgNode("text", { x: a.x + 7, y: a.y - 7, class: "plot-label" }, `A ${formatPoint(result.a)}`),
      svgNode("text", { x: b.x + 7, y: b.y - 7, class: "plot-label" }, `B ${formatPoint(result.b)}`),
      svgNode("text", { x: r.x + 7, y: r.y - 7, class: "plot-label" }, `${$("#vector-operation").value === "sum" ? "A+B" : "A−B"} ${formatPoint(resultant)}`)
    );
    setText("#vector-magnitude-a", localizedNumber(result.magnitudeA));
    setText("#vector-magnitude-b", localizedNumber(result.magnitudeB));
    setText("#vector-resultant", formatPoint(resultant));
    setText("#vector-dot", localizedNumber(result.dot));
    setText("#vector-angle", result.angleDegrees === null ? tr("zeroVectorAngle") : `${localizedNumber(result.angleDegrees, 1)}°`);
    const base = tr("vectorSteps", { ax: localizedNumber(result.a.x), ay: localizedNumber(result.a.y), bx: localizedNumber(result.b.x), by: localizedNumber(result.b.y), ma: localizedNumber(result.magnitudeA), mb: localizedNumber(result.magnitudeB) });
    const product = tr("vectorProductStep", { ax: localizedNumber(result.a.x), ay: localizedNumber(result.a.y), bx: localizedNumber(result.b.x), by: localizedNumber(result.b.y), dot: localizedNumber(result.dot) });
    const angle = result.angleDegrees === null ? tr("zeroVectorSteps") : tr("vectorAngleStep", { ratio: localizedNumber(result.dot / (result.magnitudeA * result.magnitudeB), 3), angle: localizedNumber(result.angleDegrees, 1) });
    const operation = $("#vector-operation").value === "sum" ? "+" : "−";
    setText("#vector-steps", `${base} ${product} ${angle} ${tr("vectorResultStep", { operation, x: localizedNumber(resultant.x), y: localizedNumber(resultant.y) })}`);
  }

  function shuffle(items, random = Math.random) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function randomizeQuestionAnswers(question, random = Math.random) {
    const optionOrder = shuffle(question.options[0].map((_, index) => index), random);
    return {
      ...question,
      answer: optionOrder.indexOf(question.answer),
      options: question.options.map((options) => optionOrder.map((index) => options[index]))
    };
  }

  function selectQuizQuestions(filters = {}, random = Math.random) {
    const { topic = "all", difficulty = "all" } = filters;
    const selected = quizBank.filter((question) =>
      (topic === "all" || question.topic === topic)
      && (difficulty === "all" || question.difficulty === difficulty)
    );
    return shuffle(selected, random).map((question) => randomizeQuestionAnswers(question, random));
  }

  function prepareQuizQuestions(questions, random = Math.random) {
    return shuffle(questions, random).map((question) => randomizeQuestionAnswers(question, random));
  }

  function formatQuizExplanation(explanation, targetLanguage) {
    if (/^(Step|Adım|Krok) 1:/.test(explanation)) return explanation;
    const stepLabel = targetLanguage === "tr" ? "Adım" : targetLanguage === "pl" ? "Krok" : "Step";
    return explanation.split(/(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻÇĞİÖŞÜ])/u).filter(Boolean)
      .map((step, index) => `${stepLabel} ${index + 1}: ${step}`)
      .join(" ");
  }

  function availableQuizQuestions() {
    return quizBank.filter((question) => {
      const difficulty = $("#quiz-difficulty").value;
      const topic = $("#quiz-topic").value;
      return (difficulty === "all" || question.difficulty === difficulty) && (topic === "all" || question.topic === topic);
    });
  }

  function updateQuizAvailability() {
    const available = availableQuizQuestions().length;
    const count = available;
    setText("#quiz-bank-count", tr("selectedQuestions", { count, available }));
    const countLabel = language === "pl" ? polishQuestionCount(count) : String(count);
    const startLabel = tr("startQuiz");
    $("#start-quiz").querySelector("span").textContent = startLabel.includes("{count}")
      ? startLabel.replace("{count}", countLabel)
      : startLabel.replace(/\d+/, String(count));
    $("#start-quiz").disabled = available === 0;
  }

  function polishQuestionCount(count) {
    const lastTwo = count % 100;
    const last = count % 10;
    const noun = count === 1 ? "pytanie" : last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? "pytania" : "pytań";
    return `${count} ${noun}`;
  }

  function startQuiz(questions) {
    activeQuiz = questions
      ? prepareQuizQuestions(questions)
      : selectQuizQuestions({ topic: $("#quiz-topic").value, difficulty: $("#quiz-difficulty").value });
    quizIndex = 0; quizScore = 0; quizAnswered = false; quizTopicResults = {};
    incorrectQuestions = [];
    $("#quiz-setup").hidden = true; $("#quiz-results").hidden = true; $("#quiz-active").hidden = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion(preserveAnswer = false) {
    const question = activeQuiz[quizIndex];
    if (!question) return;
    if (!preserveAnswer) {
      quizAnswered = false;
      quizSelectedIndex = null;
    }
    $("#quiz-question").textContent = question.prompt[localeIndex()];
    $("#quiz-options").replaceChildren();
    question.options[localeIndex()].forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button"; button.className = "quiz-option"; button.textContent = option;
      button.addEventListener("click", () => answerQuiz(index));
      $("#quiz-options").append(button);
    });
    $("#quiz-feedback").hidden = true; $("#quiz-feedback").textContent = "";
    $("#quiz-next").disabled = true;
    $("#quiz-next").querySelector("span").textContent = tr("nextQuestion");
    setText("#quiz-hint", tr("quizHint"));
    setText("#quiz-question-count", tr("questionCount", { current: quizIndex + 1, total: activeQuiz.length }));
    setText("#quiz-live-score", tr("quizScore", { score: quizScore }));
    $("#quiz-progress-fill").style.width = `${quizIndex / activeQuiz.length * 100}%`;
    if (preserveAnswer && quizAnswered && quizSelectedIndex !== null) showQuizAnswer(quizSelectedIndex);
  }

  function quizSolution(question) {
    const explanation = question.explanation[localeIndex()];
    return formatQuizExplanation(explanation, language);
  }

  function showQuizAnswer(selectedIndex) {
    const question = activeQuiz[quizIndex];
    const correct = selectedIndex === question.answer;
    Array.from($("#quiz-options").children).forEach((button, index) => {
      button.disabled = true;
      if (index === question.answer) button.classList.add("correct-answer");
      else if (index === selectedIndex) button.classList.add("incorrect-answer");
    });
    const prefix = tr(correct ? "correct" : "notQuite");
    $("#quiz-feedback").textContent = `${prefix} ${quizSolution(question)}`;
    $("#quiz-feedback").className = `quiz-feedback ${correct ? "feedback-correct" : "feedback-incorrect"}`;
    $("#quiz-feedback").hidden = false;
    $("#quiz-next").disabled = false;
    $("#quiz-next").querySelector("span").textContent = quizIndex === activeQuiz.length - 1 ? tr("seeResults") : tr("nextQuestion");
  }

  function answerQuiz(selectedIndex) {
    if (quizAnswered) return;
    quizAnswered = true;
    const question = activeQuiz[quizIndex];
    const correct = selectedIndex === question.answer;
    quizSelectedIndex = selectedIndex;
    if (correct) quizScore += 1;
    else incorrectQuestions.push({ question, selectedIndex });
    if (!quizTopicResults[question.topic]) quizTopicResults[question.topic] = { correct: 0, total: 0 };
    quizTopicResults[question.topic].total += 1;
    if (correct) quizTopicResults[question.topic].correct += 1;
    showQuizAnswer(selectedIndex);
    setText("#quiz-live-score", tr("quizScore", { score: quizScore }));
    $("#quiz-progress-fill").style.width = `${(quizIndex + 1) / activeQuiz.length * 100}%`;
    $("#quiz-next").focus();
  }

  function recordQuizProgress(percentage) {
    savedProgress.attempts += 1;
    savedProgress.best = Math.max(savedProgress.best, percentage);
    for (const [topic, result] of Object.entries(quizTopicResults)) {
      if (!savedProgress.byTopic[topic]) savedProgress.byTopic[topic] = { correct: 0, total: 0 };
      savedProgress.byTopic[topic].correct += result.correct;
      savedProgress.byTopic[topic].total += result.total;
    }
    writeStorage(STORAGE.progress, savedProgress);
    renderSavedProgress();
  }

  function finishQuiz() {
    const percentage = Math.round(quizScore / activeQuiz.length * 100);
    recordQuizProgress(percentage);
    $("#quiz-active").hidden = true; $("#quiz-results").hidden = false;
    renderQuizOutcome();
  }

  function renderQuizOutcome() {
    const percentage = Math.round(quizScore / activeQuiz.length * 100);
    setText("#quiz-result-badge", `${quizScore}/${activeQuiz.length} · ${percentage}%`);
    setText("#quiz-result-title", percentage >= 80 ? tr("perfect") : tr("keepPracticing"));
    setText("#quiz-result-detail", `${tr("finalScore", { score: quizScore, total: activeQuiz.length, percent: percentage })} ${tr("incorrectCount", { count: incorrectQuestions.length })} ${tr("retryPrompt")}`);
    const review = $("#incorrect-answer-list");
    review.replaceChildren(...incorrectQuestions.map(({ question, selectedIndex }) => {
      const item = document.createElement("li");
      const prompt = document.createElement("strong");
      prompt.textContent = question.prompt[localeIndex()];
      const yourAnswer = document.createElement("p");
      yourAnswer.textContent = tr("yourAnswer", { answer: question.options[localeIndex()][selectedIndex] });
      const correctAnswer = document.createElement("p");
      correctAnswer.textContent = tr("correctAnswer", { answer: question.options[localeIndex()][question.answer] });
      const explanation = document.createElement("p");
      explanation.textContent = quizSolution(question);
      item.append(prompt, yourAnswer, correctAnswer, explanation);
      return item;
    }));
    $("#incorrect-answer-review").hidden = incorrectQuestions.length === 0;
    $("#retry-incorrect").hidden = incorrectQuestions.length === 0;
    $("#retry-incorrect").querySelector("span").textContent = tr("retryIncorrect", { count: incorrectQuestions.length });
    const stats = Object.entries(quizTopicResults).map(([topic, result]) => {
      const item = document.createElement("div");
      item.className = "topic-stat";
      const label = document.createElement("span");
      label.textContent = tr(topicKey[topic]);
      const score = document.createElement("strong");
      score.textContent = `${result.correct}/${result.total}`;
      item.append(label, score);
      return item;
    });
    $("#topic-stats").replaceChildren(...stats);
  }

  function renderSavedProgress() {
    setText("#stat-attempts", String(savedProgress.attempts || 0));
    setText("#stat-best", savedProgress.attempts ? `${savedProgress.best}%` : "—");
    const entries = Object.entries(savedProgress.byTopic || {}).filter(([, result]) => result.total > 0);
    const container = $("#saved-topic-stats");
    if (!entries.length) {
      container.textContent = tr("noAttempts");
      container.className = "saved-empty";
    } else {
      container.className = "";
      container.replaceChildren(...entries.map(([topic, result]) => {
        const row = document.createElement("div");
        row.className = "saved-topic-row";
        const title = document.createElement("span");
        title.textContent = tr(topicKey[topic]);
        const score = document.createElement("strong");
        score.textContent = `${result.correct}/${result.total}`;
        row.append(title, score);
        return row;
      }));
    }
    const completed = savedProgress.attempts > 0;
    setText("#progress-percent", completed ? `${savedProgress.best}%` : "0%");
    $("#progress-fill").style.width = `${completed ? savedProgress.best : 0}%`;
    setText("#progress-summary", completed ? tr("bestScore") : tr("progressEmpty"));
  }

  function resetCoordinates() {
    [["#coord-ax", -3], ["#coord-ay", 1], ["#coord-bx", 4], ["#coord-by", 5]].forEach(([selector, value]) => { $(selector).value = value; });
    $("#grid-snap").checked = true;
    coordinateView = { centerX: 0, centerY: 0, zoom: 1 };
    updateCoordinate();
  }

  function resetLines() {
    [["#line-x1", -4], ["#line-y1", -1], ["#line-x2", 4], ["#line-y2", 3], ["#line-slope", -1], ["#line-intercept", 1], ["#line-x", 2]].forEach(([selector, value]) => { $(selector).value = value; });
    $("#line-two-vertical").checked = false;
    updateLines();
  }

  function resetCircle() {
    [["#circle-h", 2], ["#circle-k", 1], ["#circle-r", 4], ["#circle-px", 5], ["#circle-py", 1]].forEach(([selector, value]) => { $(selector).value = value; });
    updateCircle();
  }

  function resetConic() {
    $("#conic-type").value = "parabola"; $("#conic-h").value = 0; $("#conic-k").value = 0;
    $("#conic-a").value = 1; $("#conic-b").value = 4; $("#conic-orientation").value = "horizontal";
    updateConic();
  }

  function resetVectors() {
    [["#vector-ax", 3], ["#vector-ay", 2], ["#vector-bx", 1], ["#vector-by", 4]].forEach(([selector, value]) => { $(selector).value = value; });
    $("#vector-operation").value = "sum";
    updateVectors();
  }

  function updateHeroMotionControl() {
    const hero = $("#home .welcome-row");
    const button = $("#hero-motion-toggle");
    const paused = hero.classList.contains("hero-motion-paused");
    const key = paused ? "playMotion" : "pauseMotion";
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute("aria-label", tr(key));
    button.querySelector("[aria-hidden]").textContent = paused ? "▶" : "Ⅱ";
    const label = button.querySelector("[data-i18n]");
    label.dataset.i18n = key;
    label.textContent = tr(key);
  }

  function setupHeroInteraction() {
    const hero = $("#home .welcome-row");
    $("#hero-motion-toggle").addEventListener("click", () => {
      hero.classList.toggle("hero-motion-paused");
      updateHeroMotionControl();
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reducedMotion || !finePointer) return;

    let frame = 0;
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        hero.style.setProperty("--hero-shift-x", `${-offsetX * 8}px`);
        hero.style.setProperty("--hero-shift-y", `${-offsetY * 8}px`);
      });
    });
    hero.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      hero.style.setProperty("--hero-shift-x", "0px");
      hero.style.setProperty("--hero-shift-y", "0px");
    });
  }

  function initializeNavigation() {
    const links = $$(".side-link");
    const sections = links.map((link) => document.getElementById(link.dataset.section)).filter(Boolean);
    const setActive = (id) => {
      links.forEach((link) => {
        const isActive = link.dataset.section === id;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      const link = links.find((item) => item.dataset.section === id);
      const labelKey = link && link.querySelector("[data-i18n]") ? link.querySelector("[data-i18n]").dataset.i18n : "navHome";
      $("#current-section").dataset.i18n = labelKey;
      setText("#current-section", tr(labelKey));
    };
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActive(current.target.id);
      }, { rootMargin: "-25% 0px -65% 0px", threshold: [0, .15, .4, .75] });
      sections.forEach((section) => observer.observe(section));
    }
    links.forEach((link) => link.addEventListener("click", () => {
      setActive(link.dataset.section);
      $("#sidebar").classList.remove("open");
      $("#mobile-menu").setAttribute("aria-expanded", "false");
      $("#mobile-menu").setAttribute("aria-label", tr("menuOpen"));
    }));
    $$(".module-card").forEach((link) => link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      setActive(id);
    }));
  }

  function initialize() {
    if (!M) {
      showToast(tr("pageError"));
      return;
    }
    const settings = readStorage(STORAGE.settings, {});
    language = ["en", "pl", "tr"].includes(settings.language) ? settings.language : "en";
    theme = settings.theme === "light" ? "light" : "dark";
    const stored = readStorage(STORAGE.progress, null);
    if (stored && Number.isFinite(stored.attempts) && Number.isFinite(stored.best) && stored.byTopic && typeof stored.byTopic === "object") savedProgress = stored;
    initializeRangeControls();
    applyTheme();
    applyLanguage();
    [
      "#coord-ax", "#coord-ay", "#coord-bx", "#coord-by"
    ].forEach((selector) => $(selector).addEventListener("input", updateCoordinate));
    $("#grid-snap").addEventListener("change", updateCoordinate);
    $("#zoom-in").addEventListener("click", () => { coordinateView.zoom = Math.min(5, coordinateView.zoom * 1.25); updateCoordinate(); });
    $("#zoom-out").addEventListener("click", () => { coordinateView.zoom = Math.max(.5, coordinateView.zoom / 1.25); updateCoordinate(); });
    $("#reset-view").addEventListener("click", () => { coordinateView = { centerX: 0, centerY: 0, zoom: 1 }; updateCoordinate(); });
    $("#reset-coordinates").addEventListener("click", resetCoordinates);
    setupCoordinateInteractions();

    ["#line-x1", "#line-y1", "#line-x2", "#line-y2", "#line-slope", "#line-intercept", "#line-x"].forEach((selector) => $(selector).addEventListener("input", updateLines));
    $("#line-two-vertical").addEventListener("change", updateLines);
    $("#reset-lines").addEventListener("click", resetLines);
    $("#reset-lines-bottom").addEventListener("click", resetLines);
    ["#circle-h", "#circle-k", "#circle-r", "#circle-px", "#circle-py"].forEach((selector) => $(selector).addEventListener("input", updateCircle));
    $("#reset-circle").addEventListener("click", resetCircle);
    ["#conic-type", "#conic-orientation", "#conic-h", "#conic-k", "#conic-a", "#conic-b"].forEach((selector) => $(selector).addEventListener("input", updateConic));
    $("#reset-conic").addEventListener("click", resetConic);
    $("#reset-conic-bottom").addEventListener("click", resetConic);
    ["#vector-ax", "#vector-ay", "#vector-bx", "#vector-by", "#vector-operation"].forEach((selector) => $(selector).addEventListener("input", updateVectors));
    $("#reset-vectors").addEventListener("click", resetVectors);

    $("#language-select").addEventListener("change", (event) => {
      language = ["en", "pl", "tr"].includes(event.target.value) ? event.target.value : "en";
      saveSettings(); applyLanguage();
    });
    $("#theme-toggle").addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(); });
    $("#mobile-menu").addEventListener("click", () => {
      const open = !$("#sidebar").classList.contains("open");
      $("#sidebar").classList.toggle("open", open);
      $("#mobile-menu").setAttribute("aria-expanded", String(open));
      $("#mobile-menu").setAttribute("aria-label", tr(open ? "menuClose" : "menuOpen"));
    });
    $("#quiz-difficulty").addEventListener("change", updateQuizAvailability);
    $("#quiz-topic").addEventListener("change", updateQuizAvailability);
    $("#start-quiz").addEventListener("click", () => startQuiz());
    $("#quiz-next").addEventListener("click", () => {
      if (!quizAnswered) return;
      if (quizIndex === activeQuiz.length - 1) finishQuiz();
      else { quizIndex += 1; renderQuizQuestion(); $("#quiz-question").focus?.(); }
    });
    $("#retry-quiz").addEventListener("click", () => {
      $("#quiz-results").hidden = true; $("#quiz-setup").hidden = false;
      $("#quiz-topic").focus();
    });
    $("#retry-incorrect").addEventListener("click", () => {
      const missedQuestions = incorrectQuestions.map(({ question }) => question);
      if (missedQuestions.length) startQuiz(missedQuestions);
    });
    $("#clear-progress").addEventListener("click", () => {
      if (!window.confirm(tr("clearConfirm"))) return;
      savedProgress = { attempts: 0, best: 0, byTopic: {} };
      try { localStorage.removeItem(STORAGE.progress); } catch (error) { console.warn("Geometry Lab could not clear local storage:", error); }
      renderSavedProgress(); showToast(tr("progressCleared"));
    });
    setupHeroInteraction();
    initializeNavigation();
    updateCoordinate(); updateLines(); updateCircle(); updateConic(); updateVectors(); updateQuizAvailability(); renderSavedProgress();
  }

  initialize();
})();
