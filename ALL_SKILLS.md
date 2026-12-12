# Desktop UI Design Skills Pack - All Skills

This file bundles all 43 skills from `./skills/` into a single Markdown document for context-only AI workflows.

Generated automatically by `node scripts/sync-all-skills.js`.

---

# Skill 01 — Glassmorphism Dashboard

## Amaç
Bu skill, masaüstü uygulamalarında **Glassmorphism Dashboard** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Yarı saydam cam kartlar, blur, pastel gradient ve premium dashboard hissi gerektiğinde.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Yarı saydam yüzeyler, arka plan bulanıklığı, yumuşak ışık ve yüzen kartlarla modern, sakin ve premium masaüstü dashboard arayüzleri üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#F4F8FF`
- `#CFE3FF`
- `#7AA8FF`
- `#8F7CFF`
- `#FFFFFF`
- `#101828`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- Plus Jakarta Sans
- SF Pro Display

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sol sidebar: ikon + metin navigasyon
2. Üst bar: sayfa başlığı, arama, bildirim, profil
3. KPI kartları: 3–5 adet özet gösterge
4. Ana grafik alanı: geniş merkezi panel
5. İkincil panel: liste, son işlemler, en çok satanlar

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Glass card**
- **Blurred sidebar**
- **KPI stat card**
- **Search input**
- **Gradient primary button**
- **Chart card**
- **Data chip**
- **Floating modal**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: linear-gradient(135deg,#eef6ff,#efeaff,#ffffff);
--glass-bg: rgba(255,255,255,.22);
--glass-border: rgba(255,255,255,.38);
--surface: rgba(255,255,255,.72);
--text: #101828;
--blur: 16px;
--radius-lg: 24px;
--shadow: 0 18px 48px rgba(16,24,40,.10);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
  backdrop-filter: blur(var(--blur)) saturate(160%);
  -webkit-backdrop-filter: blur(var(--blur)) saturate(160%);
}
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Arka plan yalnızca dekor değil, cam yüzeylerin okunabilirliğini destekleyen düşük detaylı ve düşük kontrastlı bir katman olmalı.
- Glass card içinde başlık, ana değer, ikincil metin ve aksiyon alanı her kartta aynı sırayı izlemeli.
- Blur değeri arttıkça metin kontrastı ve border opaklığı da kontrol edilmeli; tablo ve form alanlarında cam efekti yerine daha opak yüzey tercih edilmeli.
- Dashboard ekranında KPI kartları, ana grafik, filtreler, son aktiviteler ve uyarı/boş durum alanları aynı spacing rampına bağlı olmalı.
- Arka plan görseli, gradient veya canlı veri haritası kullanılacaksa karanlık/açık overlay tokenı tanımlanmalı.
- Düşük performanslı cihazlar veya uzak masaüstü senaryosu için blur kapatılabilen fallback surface sağlanmalı.
- Focus ring cam yüzeyde kaybolmamalı; 2px opak accent ring ve yeterli offset kullanılmalı.
- Empty state yalnızca metin olmamalı; veri bağlama, filtre temizleme veya ilk kaydı oluşturma aksiyonu içermeli.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Pastel mavi-mor gradient arka planlı, yarı saydam cam kartlı, 16-20px blur efektli, 24px radius değerli modern masaüstü dashboard tasarla. Sol sidebar, üst arama barı, KPI kartları, büyük grafik alanı ve sağda liste paneli olsun.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 02 — Dark Developer UI

## Amaç
Bu skill, masaüstü uygulamalarında **Dark Developer UI** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Kodlama araçları, terminal, repo yöneticisi, ai developer tool veya cli wrapper yapılırken.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Koyu yüzeyler, kod editörü hissi, terminal paneli, dosya ağacı ve geliştirici odaklı yoğun bilgi düzeni üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#0B1020`
- `#111827`
- `#1E293B`
- `#3B82F6`
- `#22C55E`
- `#E5E7EB`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- JetBrains Mono
- Inter
- SF Mono

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sol activity bar: ikonlar
2. Explorer panel: klasör/dosya ağacı
3. Editor area: tab + kod alanı
4. Alt panel: terminal/log/debug
5. Status bar: branch, hata, sunucu durumu

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Activity icon**
- **File tree item**
- **Editor tab**
- **Code block**
- **Terminal panel**
- **Status pill**
- **Command button**
- **Inline warning**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #0B1020;
--surface: #111827;
--surface-2: #1E293B;
--accent: #3B82F6;
--success: #22C55E;
--text: #E5E7EB;
--radius: 12px;
--shadow: 0 16px 40px rgba(0,0,0,.35);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
  font-family: Inter, system-ui, sans-serif;
}

.code, .terminal { font-family: "JetBrains Mono", "SF Mono", monospace; }
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Developer UI anatomisi activity bar, explorer/sidebar, editor/work area, bottom panel ve status bar olarak ayrılmalı.
- Activity bar yalnızca üst seviye modüller için kullanılmalı; sık kullanılan dosya/terminal aksiyonları toolbar veya command palette'e taşınmalı.
- Terminal, problems, output ve logs panelleri aynı tab/panel davranışını paylaşmalı; aktif panel ve hata sayısı net görünmeli.
- Monospace yalnızca kod, terminal, path, branch, commit ve log içeriğinde kullanılmalı; açıklama metinlerinde normal UI fontu korunmalı.
- Status bar global bilgileri solda, dosya/oturum bağlamını sağda göstermeli; renkli uyarı yalnızca bloklayıcı hata için kullanılmalı.
- Dosya ağacı satırları 28-36px yoğunlukta, editor/list satırları 32-44px aralığında tutulmalı.
- Hata, uyarı, başarı ve çalışan işlem durumları ikon + metin + renk üçlüsüyle verilmeli; yalnızca renge güvenilmemeli.
- Komut paleti, terminal ve editor focus sırası klavye kullanıcısı için kesintisiz olmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Koyu developer masaüstü arayüzü tasarla. Sol dosya ağacı, orta kod editörü, üst tab sistemi, alt terminal/log paneli, mavi ve yeşil vurgu renkleri, okunabilir monospaced kod alanı kullan.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 03 — Minimal Sidebar UI

## Amaç
Bu skill, masaüstü uygulamalarında **Minimal Sidebar UI** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Iş uygulamaları, ayar panelleri, crud ekranları, küçük masaüstü yönetim araçları için.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Sade sol menü, geniş boşluk, açık arka plan, ince çizgiler ve düşük görsel gürültü ile temiz masaüstü uygulaması üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#FFFFFF`
- `#F6F8FB`
- `#E5EAF3`
- `#4F83FF`
- `#6B7280`
- `#111827`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- Segoe UI
- Roboto

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sol sidebar: 220–260px
2. Üst bar: başlık + arama + ana aksiyon
3. İçerik: tablo/liste kartı
4. Sağ detay paneli: seçili öğe bilgisi
5. Alt alan: durum veya küçük bilgi çubuğu

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Sidebar item**
- **Table row**
- **Status badge**
- **Search field**
- **Primary button**
- **Empty state**
- **Detail card**
- **Pagination**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #F6F8FB;
--surface: #FFFFFF;
--border: #E5EAF3;
--accent: #4F83FF;
--muted: #6B7280;
--text: #111827;
--radius: 14px;
--shadow: 0 8px 24px rgba(17,24,39,.06);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
}

border: 1px solid var(--border);
box-shadow: var(--shadow);
letter-spacing: -0.01em;
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Sidebar bilgi mimarisi 5-7 ana modülle sınırlanmalı; ikincil sayfalar içerik içi tab veya breadcrumb ile çözülmeli.
- Aktif menü itemı ikon, metin ve yüzey vurgusuyla anlaşılmalı; hover aktif durumla karışmamalı.
- Header alanı sayfa başlığı, birincil filtre/arama ve en fazla bir ana aksiyon içermeli.
- CRUD ekranlarında liste, detay ve form akışı net olmalı; kaydet/iptal butonları her formda aynı konumda kalmalı.
- Tablo yoğunluğu 44-52px satır yüksekliğiyle okunabilir tutulmalı; dar pencerede kart listeye dönüşebilmelidir.
- Empty state yeni kayıt oluşturma, filtre temizleme veya veri içe aktarma gibi bağlamsal aksiyon sunmalı.
- Sidebar collapse davranışı icon-only modda tooltip ve accessible label korumalı.
- Uzun menülerde yalnızca sidebar scroll etmeli; header ve ana iş akışı yerinden oynamamalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Açık renkli minimal sidebar masaüstü uygulaması tasarla. Solda sade navigasyon, üstte arama ve yeni kayıt butonu, ortada tablo/liste, sağda seçili öğe detay kartı olsun. Bol boşluk ve ince çizgiler kullan.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 04 — Command Palette UI

## Amaç
Bu skill, masaüstü uygulamalarında **Command Palette UI** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Hızlı komut, arama, launcher, ai tool manager veya klavye odaklı uygulamalarda.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Ctrl+K benzeri komut paleti, hızlı arama, shortcut chipleri ve klavye öncelikli etkileşim tasarımı üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#0F172A`
- `#111827`
- `#1F2937`
- `#60A5FA`
- `#A78BFA`
- `#F9FAFB`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- JetBrains Mono
- SF Pro Text

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Arka plan: ana uygulama bulanık/karartılmış
2. Merkez modal: 560–760px genişlik
3. Üst search input: komut girişi
4. Komut listesi: ikon + başlık + açıklama + shortcut
5. Footer: ipuçları veya son kullanılanlar

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Command search**
- **Command row**
- **Shortcut chip**
- **Section label**
- **Recent command**
- **Icon item**
- **Secondary action**
- **Empty result**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--overlay: rgba(15,23,42,.72);
--panel: #111827;
--row: #1F2937;
--accent: #60A5FA;
--purple: #A78BFA;
--text: #F9FAFB;
--radius: 18px;
--shadow: 0 24px 80px rgba(0,0,0,.45);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
  backdrop-filter: blur(10px);
}

.command-row:hover { background: rgba(96,165,250,.12); }
kbd { border: 1px solid rgba(255,255,255,.14); }
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Palet `Ctrl+K`/`Ctrl+P` gibi net kısayolla açılmalı; kapatma için `Esc`, seçim için `Enter`, gezinme için ok tuşları desteklenmeli.
- Arama satırı komut, dosya, ayar, son kullanılan ve önerilen aksiyon tiplerini ayırt eden kategori etiketi gösterebilmeli.
- Sonuç satırı ikon, başlık, kısa açıklama, scope etiketi ve shortcut chip alanlarını sabit sırada taşımalı.
- Arama boşken son kullanılanlar ve önerilen komutlar gösterilmeli; sonuç yokken sorguyu temizleme veya yeni komut oluşturma aksiyonu sunulmalı.
- Seçili satır hover'dan daha güçlü görünmeli; focus palet içinde hapsolmalı ve kapanınca önceki kontrole geri dönmeli.
- Uzun listelerde sanallaştırma veya incremental rendering düşünülmeli; 100+ sonuçta scroll performansı bozulmamalı.
- Komutlar destructive ise inline onay veya ikinci adım istemeli; palet doğrudan kritik silme yapmamalı.
- Mouse kullanıcıları için row hover, keyboard kullanıcıları için aktif satır mantığı planlanmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Koyu command palette arayüzü tasarla. Ortada geniş hızlı komut penceresi, üstte arama inputu, altında ikonlu komut satırları, sağda shortcut chipleri ve bulanık koyu overlay olsun.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 05 — Card Dashboard UI

## Amaç
Bu skill, masaüstü uygulamalarında **Card Dashboard UI** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Analitik, bütçe, abonelik, satış, proje takip gibi veri kartları yoğun ekranlarda.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Modüler kartlar, KPI alanları, grafikler, tablolar ve filtrelerle düzenli dashboard ekranları üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#FFFFFF`
- `#F8FAFC`
- `#E2E8F0`
- `#2563EB`
- `#10B981`
- `#0F172A`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- Plus Jakarta Sans
- Segoe UI

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sidebar veya üst nav
2. KPI grid: 4 kolon
3. Ana grafik: 2/3 genişlik
4. Yan liste: 1/3 genişlik
5. Alt tablo: tam genişlik

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **KPI card**
- **Chart card**
- **Table card**
- **Filter dropdown**
- **Primary button**
- **Tag chip**
- **Stat tile**
- **Date range picker**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #F8FAFC;
--surface: #FFFFFF;
--border: #E2E8F0;
--accent: #2563EB;
--success: #10B981;
--text: #0F172A;
--radius: 18px;
--shadow: 0 10px 30px rgba(15,23,42,.07);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
}

.dashboard-grid { display:grid; gap:24px; }
.card:hover { transform: translateY(-2px); }
transition: all .22s ease;
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Dashboard önce kullanıcı sorusunu cevaplamalı: durum nedir, ne değişti, neye müdahale edilmeli.
- KPI kart anatomisi başlık, ana değer, zaman aralığı, değişim yönü, karşılaştırma ve opsiyonel mini trend olarak standartlaşmalı.
- Kartlar veri yoğunluğunu gizlememeli; aynı veri tipleri aynı chart türü, renk sözlüğü ve sayı formatıyla gösterilmeli.
- Filtreler global ve kart bazlı olarak ayrılmalı; aktif filtreler temizlenebilir chip olarak görünmeli.
- Kritik uyarılar dekoratif kart gibi görünmemeli; severity, kaynak, zaman ve önerilen aksiyon açık olmalı.
- Drill-down akışı karttan detay sayfasına, modal'a veya sağ detay paneline tutarlı şekilde gitmeli.
- Loading state kart bazında skeleton; veri hatası kart bazında retry; tüm veri yoksa sayfa seviyesinde empty state olmalı.
- 1366x768 ekranda en önemli 3-4 kart ve ana grafik ilk ekranda kalmalı; geniş ekranda ek detaylar sağ/alt panelde açılmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Kart odaklı masaüstü dashboard tasarla. Açık arka plan, KPI kartları, grafik kartı, tablo kartı, filtre dropdownları ve yeşil/mavi durum chipleri olsun. Her modül net ayrılmış ve düzenli olmalı.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 06 — Neumorphism UI

## Amaç
Bu skill, masaüstü uygulamalarında **Neumorphism UI** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Kişisel araçlar, medya yöneticisi, küçük yardımcı uygulamalar ve sakin deneyimlerde.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Yumuşak kabartmalı yüzeyler, iç/dış gölgeler, düşük kontrastlı açık arka plan ve dokunsal butonlar üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#EEF2F7`
- `#DCE4EF`
- `#FFFFFF`
- `#B9C7D9`
- `#6C7A89`
- `#1F2937`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- Nunito Sans
- Segoe UI

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Tek ana açık arka plan
2. Soft sidebar veya üst nav
3. Kabartmalı kart grid
4. Geniş radiuslu input ve butonlar
5. Az sayıda belirgin renk vurgusu

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Soft button**
- **Pressed button**
- **Toggle**
- **Progress bar**
- **Info card**
- **Search field**
- **List row**
- **Pill chip**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #EEF2F7;
--surface: #EEF2F7;
--light: #FFFFFF;
--dark-shadow: #B9C7D9;
--muted: #6C7A89;
--text: #1F2937;
--radius: 22px;
--shadow: 8px 8px 18px #B9C7D9, -8px -8px 18px #FFFFFF;
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
}

.soft { box-shadow: var(--shadow); }
.soft-inset { box-shadow: inset 6px 6px 12px #B9C7D9, inset -6px -6px 12px #FFFFFF; }
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Neumorphism yalnızca düşük riskli kişisel araçlar ve soft kontrol yüzeyleri için kullanılmalı; veri yoğun kurumsal tabloda ana stil olmamalı.
- Basılı/yükseltilmiş durumlar renk farkıyla da desteklenmeli; yalnızca gölge yönüne güvenilmemeli.
- Input, toggle, slider ve segmented control gibi fiziksel etkileşim hissi veren bileşenlerde kullanılmalı.
- Metin ve ikonlar kabartmalı yüzeyin içine gömülmemeli; okunabilirlik için opak text tokenları korunmalı.
- Hata, uyarı ve başarı durumlarında soft yüzey üstüne net border/icon/metin kombinasyonu eklenmeli.
- Dark mode yapılacaksa iç/dış gölgeler ayrı tokenlarla tanımlanmalı; tek renk ailesine sıkışan düşük kontrasttan kaçınılmalı.
- Focus state gölgeyle değil, belirgin outline/ring ile gösterilmeli.
- Küçük pencere yoğunluğunda büyük soft kartlar azaltılmalı; form alanları standart yüzeye yaklaşmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Neumorphism masaüstü arayüzü tasarla. Açık gri-mavi arka plan, kabartmalı kartlar, yumuşak iç ve dış gölgeler, yuvarlak butonlar, düşük kontrast ve sakin kişisel uygulama hissi kullan.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 07 — Fluent Design / Windows 11 UI

## Amaç
Bu skill, masaüstü uygulamalarında **Fluent Design / Windows 11 UI** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Windows’a doğal görünen vb.net, wpf, winui veya electron uygulamalarında.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Windows 11 hissi veren mica/acrylic benzeri katmanlar, yuvarlatılmış köşeler, sakin derinlik ve yerel uygulama düzeni üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#F5F9FF`
- `#E8F0FE`
- `#DCEBFF`
- `#2F6FEB`
- `#6B7280`
- `#111827`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Segoe UI Variable
- Segoe UI
- Inter

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sol navigation view
2. Üst command bar
3. Ana içerik kartları
4. Settings/list rows
5. Dialog ve flyout alanları

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Nav item**
- **Command bar button**
- **Search box**
- **Settings row**
- **Content card**
- **List row**
- **Toggle**
- **Flyout menu**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #F5F9FF;
--mica: rgba(255,255,255,.72);
--surface: rgba(255,255,255,.86);
--border: #DCEBFF;
--accent: #2F6FEB;
--muted: #6B7280;
--text: #111827;
--radius: 12px;
--shadow: 0 8px 24px rgba(17,24,39,.08);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
  backdrop-filter: blur(20px);
  font-family: "Segoe UI Variable", "Segoe UI", sans-serif;
}

.window-surface { background: var(--mica); border:1px solid var(--border); }
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Fluent hissi yalnızca blur değil; NavigationView, command bar, settings row, flyout, dialog ve sistem tipografisiyle kurulmalı.
- 4px tabanlı spacing ramp kullanılmalı; 2/6/10px gibi ikon hizalama istisnaları token olarak gerekçeli tanımlanmalı.
- Mica/acrylic yüzeyler ana chrome ve arka plan katmanlarında kalmalı; yoğun tablo/form yüzeylerinde opak surface tercih edilmeli.
- Command bar birincil aksiyonları solda/başlığa yakın, ikincil ve overflow aksiyonları sağda veya `...` menüsünde toplamalı.
- Windows high contrast, text scaling ve keyboard focus senaryolarında tüm kontroller okunabilir kalmalı.
- Navigation item, settings row ve list row yükseklikleri 40-48px aralığında, touch hedefi gereken ekranda 44px+ olmalı.
- Dialog ve flyout kısa süreli göreve odaklanmalı; kritik aksiyonlar destructive renk + metin + onay ile ayrılmalı.
- WinUI/WPF/WinForms uyarlamasında web CSS yerine platformun theme/resource/token mekanizması kullanılmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Windows 11 / Fluent Design tarzı masaüstü uygulama tasarla. Sol navigation view, üst command bar, yuvarlak kartlar, mica/acrylic hissi, Segoe UI tipografi, sakin mavi vurgu ve yerel Windows uygulaması hissi olsun.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 08 — Split Panel Workspace

## Amaç
Bu skill, masaüstü uygulamalarında **Split Panel Workspace** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Not alma, dosya düzenleme, markdown editör, kural/skill yöneticisi ve proje workspace ekranlarında.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Sol dosya ağacı, sekmeli ana editör, sağ detay/önizleme paneli ve üretkenlik odaklı çalışma alanı üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#FFFFFF`
- `#F8FAFC`
- `#E2E8F0`
- `#1D4ED8`
- `#334155`
- `#0F172A`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- JetBrains Mono
- Segoe UI

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sol panel: dosya/proje ağacı
2. Üst tab bar: açık belgeler
3. Orta panel: editor/preview
4. Sağ panel: özellikler/detaylar
5. Alt bar: durum, satır, yüzde, sync

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **File tree item**
- **Document tab**
- **Editor area**
- **Detail pane card**
- **Breadcrumb**
- **Search field**
- **Action button**
- **Resizable divider**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #F8FAFC;
--surface: #FFFFFF;
--border: #E2E8F0;
--accent: #1D4ED8;
--slate: #334155;
--text: #0F172A;
--radius: 12px;
--shadow: 0 8px 24px rgba(15,23,42,.06);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
}

.workspace { display:grid; grid-template-columns:260px 1fr 320px; }
.divider { width:1px; background:var(--border); }
.editor { font-family: Inter, sans-serif; }
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Split panel anatomisi primary list/sidebar, main editor/detail, inspector/preview ve optional bottom panel olarak tarif edilmeli.
- Pane genişlikleri min/default/max değerleriyle tokenlaşmalı; kullanıcı resize ettiğinde tercih kaydedilebilmeli.
- Resizer görünür, klavye ile odaklanabilir ve çift tıklamayla varsayılan genişliğe dönebilir olmalı.
- Her pane kendi toolbar, scroll ve empty state davranışına sahip olmalı; tüm sayfa aynı anda scroll etmemeli.
- Master-detail seçiminde aktif öğe, açık dosya/kayıt ve kaydedilmemiş değişiklik durumu ayrı ayrı gösterilmeli.
- Dar pencerede inspector sağ panel drawer'a, bottom panel tablı alana dönüşmeli.
- Panel kapatma/gizleme için toolbar butonu ve keyboard shortcut sağlanmalı; kullanıcı gizli paneli geri getirebilmeli.
- Çoklu seçim, compare view veya preview mode varsa pane başlıklarında bağlam net yazılmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Split panel workspace masaüstü arayüzü tasarla. Sol dosya ağacı, üstte belge tabları, ortada editor/preview alanı, sağda detay paneli ve altta status bar olsun. Üretkenlik ve düzen hissi öne çıksın.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 09 — Kanban Board UI

## Amaç
Bu skill, masaüstü uygulamalarında **Kanban Board UI** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Görev yönetimi, proje takip, sprint planlama, ai agent workflow ve yapılacaklar uygulamalarında.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Sürükle-bırak kolonlar, görev kartları, etiketler, avatarlar, tarih ve durum bilgisiyle kanban panosu üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#FFFFFF`
- `#F8FAFC`
- `#E5E7EB`
- `#3B82F6`
- `#F59E0B`
- `#111827`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- Manrope
- Segoe UI

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sol sidebar: panolar/projeler
2. Üst board toolbar: filtre, arama, yeni görev
3. Kolonlar: yatay scroll destekli
4. Kartlar: başlık, etiket, kişi, tarih
5. Detay drawer/modal: kart düzenleme

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Column header**
- **Task card**
- **Label chip**
- **Avatar**
- **Add-card button**
- **Filter bar**
- **Status badge**
- **Drag handle**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #F8FAFC;
--surface: #FFFFFF;
--column: #F1F5F9;
--border: #E5E7EB;
--accent: #3B82F6;
--warning: #F59E0B;
--text: #111827;
--radius: 16px;
--shadow: 0 8px 24px rgba(17,24,39,.08);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
}

.board { display:flex; gap:20px; overflow-x:auto; }
.column { min-width:300px; background:var(--column); }
.task-card:active { transform: rotate(.4deg) scale(.99); }
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Board anatomisi header filtreleri, kolon başlıkları, WIP/count göstergesi, kart listesi ve hızlı ekleme alanı içermeli.
- Kart anatomisi başlık, açıklama özeti, etiketler, sorumlu/avatar, tarih, öncelik, durum ve aksiyon menüsü olarak standartlaşmalı.
- Drag başlamadan önce sürüklenebilir alan anlaşılmalı; kart içindeki buton/dropdown varsa ayrı drag handle kullanılmalı.
- Drag sırasında drop indicator veya hedef kolon arka planı sonucu net göstermeli; boş kolonda gereksiz çizgi gösterilmemeli.
- Çoklu seçimde seçili kartlar checkbox ve selected yüzey tokenıyla görünmeli; çoklu drag preview stack + sayı badge'i kullanmalı.
- Drag sonrası taşınan kart kısa bir flash/selection geri bildirimi almalı.
- Erişilebilirlik için sürükle-bırak dışı hareket menüsü olmalı: üst/aşağı taşı, kolona taşı, en üste/en alta gönder.
- Kolonlar yatay scroll yapabilir ama board header/filtreler sabit kalmalı; kart listesi kolon içinde dikey scroll olmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Kanban board masaüstü arayüzü tasarla. Solda proje menüsü, üstte filtre ve yeni görev butonu, yatay kolonlar, her kolonda sürüklenebilir görev kartları, etiket chipleri, avatarlar ve teslim tarihi olsun.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 10 — Terminal + GUI Hybrid

## Amaç
Bu skill, masaüstü uygulamalarında **Terminal + GUI Hybrid** stilini tutarlı şekilde üretmek için kullanılır. Hedef; UI tasarımını, platforma uygun tasarım tokenlarını, bileşen kurallarını, etkileşimleri ve üretim promptunu tek standart altında toplamaktır.

## Ne zaman kullanılmalı?
- Cli aracı için masaüstü kabuk, sistem monitörü, installer, updater, log izleme veya repo otomasyonunda.
- Uygulamanın ilk izleniminin güçlü ve profesyonel görünmesi istendiğinde.
- Tasarımın tekrar tekrar aynı kalite ve tutarlılıkla üretilmesi gerektiğinde.
- Electron, WPF, WinUI, Avalonia, MAUI, PyQt, Tauri veya web tabanlı masaüstü UI geliştirirken.

## Görsel kimlik
- **Atmosfer:** Grafiksel kontrollerle canlı terminal/log panelini birleştiren teknik ve güven veren masaüstü arayüzleri üretir.
- **Kompozisyon:** Ana ekranı 3 bölgeye ayır: navigasyon, içerik, durum/yardımcı alan.
- **Boşluk:** Minimum 8px grid kullan. Ana bölümler arası 20–32px boşluk bırak.
- **Köşeler:** Modern masaüstü hissi için 12–24px radius kullan.
- **Gölge:** Gölgeyi bilgi hiyerarşisi için kullan; gereksiz karartma yapma.
- **Kontrast:** Başlık, gövde metni, pasif metin ve border seviyeleri net ayrılmalı.

## Renk paleti
- `#0B1220`
- `#111827`
- `#1F2937`
- `#22C55E`
- `#38BDF8`
- `#E5E7EB`

### Renk kullanım kuralları
- Ana arka plan ve yüzey renklerini birbirinden hafif ayır.
- Vurgu rengini sadece ana aksiyon, seçili menü, aktif tab ve önemli veri için kullan.
- Başarı, uyarı ve hata renklerini sistematik kullan; dekoratif amaçla rastgele dağıtma.
- Metin kontrastı düşükse tasarımı estetik kabul etme; önce okunabilirliği düzelt.

## Tipografi
Önerilen fontlar:
- Inter
- JetBrains Mono
- SF Mono

### Hiyerarşi
- **H1 / ekran başlığı:** 28–34px, 600–700 weight.
- **H2 / kart başlığı:** 18–22px, 600 weight.
- **Gövde:** 14–16px, 400–500 weight.
- **Küçük metin:** 12–13px, 400 weight.
- **Chip / badge / kısayol:** 11–12px, 500–600 weight.
- Kod veya terminal içeren yerlerde monospaced font kullan.

## Yerleşim sistemi
1. Sol sidebar: modüller
2. Üst metric kartları: CPU, RAM, disk, durum
3. Ana log console: canlı çıktı
4. Alt command input: komut gir + çalıştır
5. Sağ/alt panel: işlem geçmişi veya uyarılar

### Responsive masaüstü davranışı
- 1280px altı genişlikte ikincil paneli gizlenebilir drawer yap.
- 1440px ve üzeri ekranlarda kart gridini 12 kolon gibi düşün.
- Minimum pencere genişliğinde tablo yerine liste kartları kullanılabilir.
- Uzun içeriklerde yalnızca içerik alanı scroll olmalı; sidebar sabit kalmalı.

## Bileşenler
- **Sidebar item**
- **Metric card**
- **Log console**
- **Command input**
- **Primary action button**
- **Status chip**
- **Chart tile**
- **Progress row**

### Bileşen üretim kuralları
- Her bileşen `default`, `hover`, `active`, `focus`, `disabled`, `loading` durumlarına sahip olmalı.
- Aynı ekranda en fazla 1 adet ana CTA kullan.
- İkincil butonlar düşük kontrastlı ama okunabilir olmalı.
- Kartlar içinde başlık, açıklama, ana değer ve opsiyonel aksiyon düzeni tutarlı kalmalı.
- Tablo/listelerde satır yüksekliği 44–56px aralığında tutulmalı.

## CSS / Tasarım tokenları

```css
:root {
--bg: #0B1220;
--surface: #111827;
--panel: #1F2937;
--success: #22C55E;
--cyan: #38BDF8;
--text: #E5E7EB;
--radius: 16px;
--shadow: 0 18px 48px rgba(0,0,0,.38);
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.surface {
  background: var(--surface, rgba(255,255,255,.9));
  border-radius: var(--radius, 16px);
  box-shadow: var(--shadow);
}

.log { font-family:"JetBrains Mono", monospace; background:#050A14; color:#CFFFE0; }
.log-line.error { color:#F87171; }
.log-line.warn { color:#FBBF24; }
```

### Spacing standardı
- İç boşluk küçük bileşenlerde: `8–12px`.
- Kart iç boşluğu: `16–24px`.
- Ana bölümler arası: `24–32px`.
- Dashboard grid gap: `20–28px`.

## Etkileşim kuralları
- **Hover:** Yüzey hafif yükselmeli, border veya background çok az güçlenmeli.
- **Active:** Buton/kart basılı hissi için `scale(.98)` veya daha düşük shadow kullanılabilir.
- **Focus:** Klavye kullanıcıları için 2px net focus ring zorunlu.
- **Transition:** 160–260ms `ease-out`; ağır animasyonlardan kaçın.
- **Loading:** Skeleton, progress bar veya küçük spinner ile gösterilmeli.
- **Empty state:** Sadece “veri yok” yazma; kullanıcıya sonraki aksiyonu göster.

## Yap
- Tasarım tokenlarını önce tanımla, bileşenleri sonra üret.
- Sidebar, topbar, kart ve tablo ölçülerini aynı spacing sistemine bağla.
- Aktif, pasif ve disabled durumlarını net ayır.
- Bileşen isimlerini kodda anlaşılır tut: `AppSidebar`, `MetricCard`, `CommandPanel` gibi.
- Tema renklerini tek dosyada topla.
- UI’ı mock data ile değil, gerçek veri bağlanabilecek yapıda tasarla.
- Her ekran için en az bir boş durum, hata durumu ve yükleniyor durumu oluştur.

## Yapma
- Her bileşene farklı radius, farklı shadow ve farklı font verme.
- Vurgu rengini her yerde kullanarak hiyerarşiyi bozma.
- Fazla animasyonla masaüstü uygulamasını yavaş hissettirme.
- Tablo, kart ve form alanlarını birbirine çok sıkıştırma.
- Sadece güzel görünen ama okunması zor kontrastlar kullanma.
- Log, tablo veya uzun metin alanlarında scroll davranışını belirsiz bırakma.

## Derinleştirme kontrol listesi
- Terminal + GUI düzeninde komut girişi, işlem kuyruğu, canlı log, yapılandırma paneli ve sonuç özeti ayrı bölgeler olmalı.
- Terminal çıktısı monospace, satır sarma ve yatay scroll seçenekleriyle kontrol edilmeli; uzun log tüm uygulama layoutunu büyütmemeli.
- GUI aksiyonları çalıştırılacak gerçek komutu preview olarak göstermeli; kullanıcı kopyalayabilmeli.
- İşlem durumları queued/running/success/warning/error/cancelled olarak tokenlaşmalı ve renk + ikon + metinle verilmeli.
- Running state sırasında primary button iptal/durdur aksiyonuna dönüşmeli veya disabled + ayrı cancel butonu sunmalı.
- Log filtreleri info/warn/error/debug ve search ile çalışmalı; hata satırı detay paneline bağlanmalı.
- Komut geçmişi, environment seçimi ve çalışma dizini görünür olmalı; kritik komutlar onay istemeli.
- Terminal alanı klavye odaklı kalmalı ama GUI kontrolleri tab order içinde erişilebilir olmalı.

## Uygulama iskeleti önerisi

```text
src/
  ui/
    theme/tokens.css
    components/
      AppShell
      Sidebar
      Topbar
      MetricCard
      DataTable
      StatusBadge
      EmptyState
  screens/
    Dashboard
    Settings
    Details
```

## AI üretim promptu

```text
Terminal + GUI hybrid masaüstü arayüzü tasarla. Koyu sistem monitörü görünümü, üstte metric kartları, ortada canlı log terminali, altta komut inputu, mavi/yeşil vurgu renkleri ve teknik güven hissi olsun.
Tasarımı gerçek bir masaüstü uygulaması gibi üret. Bileşenleri token tabanlı oluştur. Hover, active, focus, disabled, loading ve empty state durumlarını unutma. Web/Electron hedefinde CSS değişkenleriyle; native desktop hedefinde theme/resource/token sınıflarıyla tema yönetimi yap. Kod üretirken erişilebilirlik, klavye kullanımı ve responsive masaüstü davranışını da ekle.
```

## Kabul kriterleri
- Stil, başlıktaki tasarım yaklaşımını açıkça yansıtıyor.
- En az sidebar/topbar/içerik alanı veya o stile uygun eşdeğer ana bölgeler var.
- Platforma uygun tasarım tokenları kullanılmış.
- Bileşen durumları eksik değil.
- Renk, spacing, radius ve shadow sistemi tutarlı.
- Tasarım hem 1366×768 hem de 1920×1080 masaüstü çözünürlükte bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 11 - Floating Tool Window

## Amaç
Bu skill, masaustu uygulamalarinda **Floating Tool Window** stilini tutarli sekilde uretmek icin kullanilir. Hedef; ana uygulama alanini kaplamadan kullaniciya hizli araclar, mikro formlar, anlik durumlar ve tek tiklik aksiyonlar sunan kompakt pencereler tasarlamaktir.

Bu stil HTML oyun alanindaki `Floating Tool Window` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- OCR capture, clipboard manager, screenshot tool, color picker, quick launcher veya ekran ustu mini yardimci araclarda.
- Kullanici ana is akisini bozmadan hizli ayar, yakalama, kopyalama, pinleme veya calistirma aksiyonu yapacaksa.
- Uygulama her zaman ustte, ekran kosesinde, system tray yakininda veya secili alan ustunde calisacaksa.
- Electron, Tauri, WPF, WinUI, Avalonia, PyQt veya WinForms ile kucuk yardimci masaustu araci uretilirken.

## Görsel kimlik
- **Atmosfer:** Kompakt, hizli, araca odakli, hafif ve her zaman erisilebilir.
- **Kompozisyon:** Baslik/drag alani, mikro kontrol grubu, durum satiri ve birincil aksiyon alani.
- **Boyut:** Varsayilan genislik 220-360px; yukseklik 180-420px araliginda kalmali.
- **Bosluk:** 6-8px mikro spacing, 10-12px grup spacing, 12-16px dis padding.
- **Kose:** 10-16px radius modern arac hissi verir; sistem/legacy hedefte 4-8px tercih edilebilir.
- **Golge:** Pencereyi arka plandan ayirmak icin tek ve net elevation kullan.
- **Kontrast:** Kucuk metinler nedeniyle renk kontrasti yuksek olmali.

## Renk paleti
- `#FFFFFF` - ana yuzey
- `#F8FAFC` - ikincil yuzey
- `#E2E8F0` - border
- `#4F46E5` - vurgu
- `#0F172A` - ana metin
- `#64748B` - ikincil metin
- `#10B981` - basari
- `#F59E0B` - uyari
- `#EF4444` - kritik


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, Segoe UI, system-ui
- **Baslik:** 12-14px, 700 weight
- **Govde:** 11-12px, 500 weight
- **Mikro metin:** 9-10px, 600 weight
- **Kod/path/kisayol:** JetBrains Mono veya SF Mono, 10-11px


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Ust drag bar: ikon, kisa baslik, pin/close/minimize aksiyonlari.
2. Hizli durum satiri: aktif mod, secili kaynak, baglanti veya izin durumu.
3. Mikro form: input, select, toggle, slider veya segmented mode.
4. Preview alani: yakalanan metin, pano icerigi, renk swatch veya son sonuc.
5. Aksiyon satiri: primary button + secondary icon buttons.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Floating shell
- Drag handle / title bar
- Pin toggle
- Compact icon button
- Mini search input
- Mode segmented control
- Source selector
- Capture preview
- Shortcut chip
- Status pill
- Progress strip
- Toast / copied state


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --tool-bg: #ffffff;
  --tool-bg-muted: #f8fafc;
  --tool-border: #e2e8f0;
  --tool-text: #0f172a;
  --tool-muted: #64748b;
  --tool-primary: #4f46e5;
  --tool-success: #10b981;
  --tool-warning: #f59e0b;
  --tool-danger: #ef4444;
  --tool-radius: 14px;
  --tool-shadow: 0 20px 50px rgba(15,23,42,.18);
  --tool-space-xs: 6px;
  --tool-space-sm: 8px;
  --tool-space-md: 12px;
  --tool-space-lg: 16px;
}

.floating-tool {
  width: min(340px, calc(100vw - 24px));
  background: var(--tool-bg);
  color: var(--tool-text);
  border: 1px solid var(--tool-border);
  border-radius: var(--tool-radius);
  box-shadow: var(--tool-shadow);
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Pencere drag edilebilir olmali; drag alani input/button ile karismamali.
- Pin state acikca gorunmeli; pinned olmayan pencere focus kaybinda otomatik kuculebilir.
- Kapatma ve minimize aksiyonlari cok kucuk hedef olmamali; minimum 28x28px tiklama alani saglanmali.
- Klavye kisayolu ile ac/kapat desteklenmeli; kapaninca focus onceki uygulamaya donmeli.
- Ekran kenarina yaklastiginda snap hissi verilebilir.
- Uzun islemde primary button loading veya cancel durumuna gecmeli.
- Kopyalama/yakalama sonrasi toast ve event log benzeri kisa geri bildirim verilmeli.

## Yap
- Kompakt ol ama kontrol anlamlarini gizleme.
- Icon-only butonlarda tooltip ve accessible label kullan.
- Pencerenin son konumunu ve pin durumunu kaydet.
- Kucuk alanlarda metni truncate et; tam metin icin tooltip veya expand panel sun.
- Her zaman ustte davranisini kullanici kontrolune birak.

## Yapma
- Mini pencereyi tam dashboard gibi doldurma.
- Kritik islemleri tek tikla calistirma.
- Kucuk metinlerde dusuk kontrast kullanma.
- Pencereyi kapatma/minimize kontrollerinden mahrum birakma.
- Ana uygulama uzerinde kalici olarak onemli icerigi kapatma.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Floating Tool Window stilinde kompakt bir masaustu arac penceresi tasarla. 280-340px genisliginde, her zaman ustte durabilen, drag bar, pin toggle, mini input/select/toggle kontrolleri, preview alani, status pill ve birincil aksiyon butonu olsun. Kucuk alanda okunabilirlik, klavye kisayolu, tooltip ve focus state zorunlu olsun. Tasarim tokenlarini bg, surface, border, text, primary, radius, shadow ve spacing olarak merkezi tanimla.
```

## Kabul kriterleri
- Pencere kompakt ama islevsel gorunuyor.
- Drag, pin, close/minimize ve primary action yuzeyleri net.
- En az bir mikro form alani, bir status pill ve bir feedback/preview alani var.
- Icon-only aksiyonlarda tooltip/accessibility dusunulmus.
- 1366x768 ekranda pencere ana icerigi gereksiz kapatmiyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 12 - Workspace UI

## Amaç
Bu skill, kompleks is akislari icin **Workspace UI** tasarlamakta kullanilir. Hedef; dosya/proje navigasyonu, acik sekmeler, duzenleme alani, ayar/inspector paneli, terminal/log ve status bar gibi bolgeleri tutarli bir masaustu calisma ortamina yerlestirmektir.

Bu stil HTML oyun alanindaki `Workspace UI` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- Codex, Claude Code, OpenCode veya agent kurallari yoneten uygulamalar.
- Proje, dosya, prompt, skill, plugin veya konfigurasyon editorleri.
- Kullanici ayni anda gezinme, duzenleme, onizleme, terminal/log ve ayar paneli gorecekse.
- VS Code benzeri ama daha urune ozel bir workbench deneyimi isteniyorsa.

## Görsel kimlik
- **Atmosfer:** Uretkenlik odakli, yogun ama kontrollu, profesyonel calisma ortami.
- **Kompozisyon:** Activity/navigation, file tree, tabbed editor, inspector, bottom panel, status bar.
- **Bosluk:** Yogun UI icin 4/8px grid; kart dashboard gibi genis bosluklardan kacin.
- **Kose:** Workbench bolgelerinde 4-8px; modallar ve kartlarda 8-12px.
- **Kontrast:** Panel ayrimlari border, arka plan tonu ve aktif state ile okunmali.
- **Yogunluk:** Mouse/keyboard oncelikli masaustu icin 28-40px satir yukseklikleri kullanilabilir.

## Renk paleti
- `#0F172A` - dark shell
- `#111827` - panel
- `#1F2937` - raised panel
- `#334155` - border
- `#6366F1` - primary
- `#22C55E` - success
- `#F97316` - warning
- `#E5E7EB` - text
- `#94A3B8` - muted


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **UI:** Inter, Segoe UI, system-ui
- **Kod/path:** JetBrains Mono, Fira Code, SF Mono
- **Baslik:** 13-16px, 700
- **Panel label:** 10-11px, uppercase, 700
- **Editor/log:** 12-13px monospace


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Activity rail: 48-56px icon navigation.
2. Explorer/sidebar: 220-280px file/project tree.
3. Editor tabs: 32-40px yukseklik, dirty state ve close icon.
4. Main editor/detail: fill area, scroll sadece editor icinde.
5. Inspector/settings panel: 300-420px, secili oge ayarlari.
6. Bottom panel: terminal, output, problems, event log tabs.
7. Status bar: branch, errors, sync, model, workspace path.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Activity rail item
- File tree item
- Editor tab
- Breadcrumb
- Split editor group
- Inspector form row
- Problems/output panel
- Terminal/log panel
- Status bar item
- Command palette trigger
- Dirty state badge
- Empty editor state


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --ws-bg: #0f172a;
  --ws-panel: #111827;
  --ws-panel-2: #1f2937;
  --ws-border: #334155;
  --ws-text: #e5e7eb;
  --ws-muted: #94a3b8;
  --ws-primary: #6366f1;
  --ws-success: #22c55e;
  --ws-warning: #f97316;
  --ws-danger: #ef4444;
  --ws-row: 32px;
  --ws-radius: 8px;
  --ws-space: 8px;
}

.workspace-shell {
  display: grid;
  grid-template-columns: 52px 260px minmax(0, 1fr) 360px;
  grid-template-rows: 40px minmax(0, 1fr) 180px 24px;
  background: var(--ws-bg);
  color: var(--ws-text);
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Paneller resize edilebilir olmali; min/default/max genislikler tanimlanmali.
- Sekmeler klavye ile gezilebilir, kapanabilir ve dirty state kaybolmadan gorunmelidir.
- Dosya agacinda secili, hover, focus, expanded ve modified durumlari ayri gorunmeli.
- Inspector paneli secili oge yokken empty state gostermeli.
- Bottom panel terminal/output/problems arasinda tab ile gecis yapmali.
- Status bar global bilgi solda, baglamsal bilgi sagda olacak sekilde ayrilmali.
- Kapatilan panel geri getirilebilir olmali; kullanici layoutu kilitlememeli.

## Yap
- Workbench bolgelerini ayni border ve spacing sistemiyle kur.
- Log, terminal ve editor icin monospace kullan; genel UI metninde sans fonta don.
- Panel basliklarina kisa toolbar aksiyonlari ekle.
- Komut paletini tum bolgeler icin ortak aksiyon yuzeyi yap.
- Empty, loading, unsaved, error ve disconnected durumlarini tasarla.

## Yapma
- Her paneli kart gibi kalin shadow ile ayirma.
- Status bar'i reklam veya uzun metin alani gibi kullanma.
- Inspector panelini ana icerigin yerine gecirme.
- Dosya agacinda cok buyuk satir yuksekligi kullanma.
- Kaydedilmemis degisiklikleri yalnizca renk ile belirtme.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Workspace UI stilinde yogun bir masaustu calisma alani tasarla. Solda activity rail ve file tree, ortada tabbed editor/detail alani, sagda inspector/settings paneli, altta terminal-output-problems paneli ve en altta status bar olsun. Panel resize, tab dirty state, empty state, error state, keyboard navigation ve command palette trigger desteklensin. Tokenlar dark shell, panel, border, text, muted, primary, row height, radius ve spacing olarak merkezi tanimlansin.
```

## Kabul kriterleri
- Activity rail, sidebar, editor, inspector, bottom panel ve status bar ayrimi net.
- Her panelin kendi scroll davranisi var.
- Sekme, dirty state ve secili dosya durumu gorunuyor.
- Klavye/focus akisi workbench icinde kesintisiz.
- 1366x768 ve 1920x1080 masaustu ekranlarda yogunluk bozulmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 13 - Settings-First UI

## Amaç
Bu skill, kullanicinin ana gorevinin konfigurasyon yapmak oldugu uygulamalar icin **Settings-First UI** tasarlar. Hedef; karmasik ayarlari guvenli, gruplanmis, dogrulanabilir ve geri alinabilir bicimde sunmaktir.

Bu stil HTML oyun alanindaki `Settings-First UI` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- OpenRouter, DeepSeek, NVIDIA, GitHub, SMTP, veritabani veya SaaS entegrasyon ayarlari.
- API key, secret, token, model, quota, billing, proxy, endpoint, permission ve workspace ayarlari.
- Kullanici kaydetmeden once test, dogrulama, maskeleme ve reset ihtiyaci duyacaksa.
- Masaustu admin paneli veya agent configuration manager yapilirken.

## Görsel kimlik
- **Atmosfer:** Guven veren, sakin, kontrollu, ayar odakli.
- **Kompozisyon:** Sol kategori listesi, sag ayar gruplari, sticky save bar.
- **Bosluk:** Form gruplari arasinda 20-28px, satir icinde 8-12px.
- **Kose:** 8-12px radius; ayar satirlarinda gereksiz dekor yok.
- **Kontrast:** Label, aciklama, input ve hata metni hiyerarsisi belirgin.
- **Guvenlik:** Hassas degerler maskeli, kopyalama/gosterme/test aksiyonlari kontrollu.

## Renk paleti
- `#F8FAFC` - background
- `#FFFFFF` - surface
- `#E2E8F0` - border
- `#2563EB` - primary
- `#0F172A` - text
- `#64748B` - muted
- `#10B981` - valid
- `#F59E0B` - warning
- `#EF4444` - invalid/destructive


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, Segoe UI, system-ui
- **Sayfa basligi:** 20-24px, 700
- **Grup basligi:** 13-15px, 700
- **Label:** 12-13px, 600
- **Aciklama:** 11-12px, 400-500
- **Secret/code:** monospace, 12px


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Sol settings nav: kategori ve durum indicator.
2. Page header: baslik, aciklama, global search.
3. Section card: baslik, aciklama, form rows.
4. Sensitive input row: masked value, reveal, copy, rotate/test.
5. Validation summary: sorunlar ve cozum aksiyonlari.
6. Sticky footer/save bar: unsaved state, reset, test, save.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Settings navigation item
- Form field row
- Secret input
- Reveal/copy icon button
- Endpoint input
- Model selector
- Numeric stepper
- Toggle row
- Radio card group
- Validation message
- Test connection button
- Sticky save bar


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --settings-bg: #f8fafc;
  --settings-surface: #ffffff;
  --settings-border: #e2e8f0;
  --settings-text: #0f172a;
  --settings-muted: #64748b;
  --settings-primary: #2563eb;
  --settings-valid: #10b981;
  --settings-warning: #f59e0b;
  --settings-danger: #ef4444;
  --settings-radius: 12px;
  --settings-row: 44px;
  --settings-gap: 16px;
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Hassas input varsayilan olarak maskeli olmali; reveal gecici olabilir.
- Copy action toast vermeli ama secret degerini ekranda kalici gostermemeli.
- Save butonu sadece degisiklik varsa belirginlesmeli.
- Test connection islemi save'den ayrilmali; sonuc inline status olarak gosterilmeli.
- Hata mesajlari ilgili input altinda ve sayfa ustu ozetinde gorunmeli.
- Destructive reset/rotate key aksiyonlari onay istemeli.
- Klavye ile label-input-yardim-hata akisi mantikli olmalidir.

## Yap
- Ayarlari kategori ve risk seviyesine gore grupla.
- Her input icin aciklama ve dogrulama kriteri ver.
- Unsaved changes durumunu net goster.
- Toggle ve radio ayarlarini satir aciklamasiyla destekle.
- Test, save, reset ve destructive aksiyonlari gorsel olarak ayir.

## Yapma
- API key gibi degerleri duz metin olarak gostermeye baslama.
- Cok fazla ayari tek uzun formda araliksiz yigma.
- Hata mesajlarini sadece toast ile gecici gostermek.
- Kaydetmeden ayrilma uyarisi olmadan sayfa degistirmek.
- Primary renkleri her ayar satirinda dekor olarak kullanmak.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Settings-First UI stilinde bir API/model ayar paneli tasarla. Sol kategori navigasyonu, sagda ayar bolumleri, maskeli API key inputlari, endpoint/model selector, numeric stepper, toggle row, radio card group, inline validation, test connection ve sticky save bar olsun. Hassas veriler varsayilan maskeli gelsin. Unsaved, valid, invalid, loading ve destructive confirmation durumlarini ekle.
```

## Kabul kriterleri
- Ayar kategorileri ve form bolumleri net.
- Secret alanlari maskeli ve reveal/copy/test aksiyonlari kontrollu.
- Inline validation ve sticky save bar var.
- Hata, basari, warning ve unsaved state gorunuyor.
- Klavye navigasyonu ve focus state eksik degil.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 14 - Data Table Admin UI

## Amaç
Bu skill, liste yonetimi ve operasyonel admin ekranlari icin **Data Table Admin UI** standardi saglar. Hedef; cok sayida kaydi tarama, filtreleme, siralama, secme, toplu islem ve detay inceleme akisini hizli ve guvenilir hale getirmektir.

Bu stil HTML oyun alanindaki `Data Table Admin UI` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- Repo cleaner, dosya analiz, abonelik listesi, kullanici yonetimi, stok/personel/CRM listeleri.
- Kayit sayisi fazla, kolonlar cesitli ve bulk action gerekiyorsa.
- Kullanici filtre, arama, siralama, secim ve detay paneli arasinda hizli calisacaksa.
- Web/Electron, WinForms DataGridView, WPF DataGrid, Avalonia DataGrid veya PyQt table view hedefleniyorsa.

## Görsel kimlik
- **Atmosfer:** Operasyonel, okunabilir, yogun, hizli taranabilir.
- **Kompozisyon:** Toolbar, filtre chipleri, tablo, bulk action bar, pagination, detail drawer.
- **Bosluk:** Tablo satiri 40-52px; toolbar 48-64px.
- **Kose:** Tablo container 8-12px; satirlar genellikle radius kullanmaz.
- **Kontrast:** Header, zebra, hover, selected ve focus state ayrilmali.
- **Veri hiyerarsisi:** Ana kolon daha guclu, metadata ve status daha dusuk vurgu ile verilmeli.

## Renk paleti
- `#F8FAFC` - page bg
- `#FFFFFF` - table surface
- `#E2E8F0` - border/grid
- `#F1F5F9` - header/zebra
- `#2563EB` - selected/primary
- `#0F172A` - text
- `#64748B` - muted
- `#10B981` - active/success
- `#F59E0B` - pending/warning
- `#EF4444` - error/destructive


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Table text:** 12-14px
- **Header:** 11-12px, uppercase veya semibold
- **Badge:** 10-11px, 700
- **Toolbar:** 12-13px
- **Numeric columns:** tabular nums veya monospace tercih edilebilir


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Top toolbar: title, search, saved views, primary action.
2. Filter row: dropdown filters, date range, active chips.
3. Bulk action bar: selected count, export, archive, delete.
4. Data table: checkbox, primary field, metadata, status, actions.
5. Pagination/footer: count, page size, page controls.
6. Detail drawer: selected row details and edit form.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Search input
- Filter dropdown
- Date range picker
- Active filter chip
- Column header sort
- Row checkbox
- Status badge
- Inline action menu
- Bulk action bar
- Empty table state
- Error/retry state
- Pagination control
- Detail drawer


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --table-bg: #f8fafc;
  --table-surface: #ffffff;
  --table-header: #f1f5f9;
  --table-border: #e2e8f0;
  --table-text: #0f172a;
  --table-muted: #64748b;
  --table-primary: #2563eb;
  --table-selected: #dbeafe;
  --table-success: #10b981;
  --table-warning: #f59e0b;
  --table-danger: #ef4444;
  --table-row-height: 46px;
  --table-radius: 10px;
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Header click siralama yapmali; sort direction ikonla gorunmeli.
- Checkbox secimi bulk action bar'i acmali.
- Shift-click veya keyboard multi-select dusunulebilir.
- Row hover ile selected state karismamali.
- Actions menu satir sonunda ve keyboard ile erisilebilir olmali.
- Filter degisince active chips guncellenmeli; tek tikla temizlenebilmeli.
- Empty state filtre temizleme veya yeni kayit aksiyonu sunmali.
- Loading state table skeleton olarak gelmeli; satirlar ziplamamali.

## Yap
- Kolon genisliklerini veri tipine gore planla.
- Status degerlerini renk + metin + ikon ile ver.
- Bulk delete gibi aksiyonlarda onay dialogu kullan.
- Tabloda yatay scroll gerekiyorsa ilk kolon ve actions kolonu sticky olabilir.
- Sayfa boyutu ve siralama tercihlerini kaydet.

## Yapma
- Cok uzun metinleri satir yuksekligini bozacak sekilde gostermek.
- Tum kolonlari ayni onemde ve ayni genislikte yapmak.
- Status'u yalnizca renkle anlatmak.
- Bulk action bar olmadan coklu secim sunmak.
- Hata durumunda tum tabloyu bos gibi gostermek.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Data Table Admin UI stilinde yogun bir admin liste ekrani tasarla. Ust toolbar, arama, filtre dropdownlari, aktif filtre chipleri, checkbox'li tablo satirlari, sortable kolonlar, status badge'leri, inline actions menu, bulk action bar, pagination ve sag detay drawer olsun. Loading skeleton, empty state, error retry, selected state ve destructive confirmation durumlarini ekle.
```

## Kabul kriterleri
- Tablo toolbar, filtre, bulk action ve pagination ile tamamlanmis.
- Satir secimi, selected state ve bulk action net.
- Status badge ve sort state yalnizca renge bagli degil.
- Empty/loading/error durumlari var.
- Dar pencerede tablo yatay scroll veya kart listeye donusebiliyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 15 - AI Chat + Tool Panel UI

## Amaç
Bu skill, **AI Chat + Tool Panel UI** biciminde sohbet ve arac kontrolunu ayni ekranda birlestiren arayuzler uretir. Hedef; kullanicinin dogal dil ile AI'a talimat verirken, sag panelde parametreleri, export ayarlarini, kaynaklari ve calisma sonucunu yonetebilmesidir.

Bu stil HTML oyun alanindaki `AI Chat + Tool Panel UI` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- AI kodlama asistani, smart_slayt, cheatsheet generator, prompt builder, rapor uretici.
- Sohbet + tool call + preview/export akisi gerekiyorsa.
- Kullanici hem konusma gecmisini hem de model/format/kaynak ayarlarini ayni anda gormek istiyorsa.
- Agent workflow, RAG paneli, belge/slayt uretim araci veya developer assistant tasarlanirken.

## Görsel kimlik
- **Atmosfer:** Akilli, uretken, odakli, iki panelli.
- **Kompozisyon:** Sol chat stream, alt composer, sag tool settings, source/output paneli.
- **Bosluk:** Chat mesajlari 12-16px gap; tool panel form rows 10-14px gap.
- **Kose:** Chat bubble 12-18px; tool cards 8-12px.
- **Kontrast:** AI, user, system, tool result mesajlari ayrilmali.
- **Geri bildirim:** Streaming, thinking, tool running, success, blocked ve error durumlari net olmali.

## Renk paleti
- `#F8FAFC` - app bg
- `#FFFFFF` - chat surface
- `#F1F5F9` - user bubble
- `#EEF2FF` - AI/tool highlight
- `#4F46E5` - primary
- `#0F172A` - text
- `#64748B` - muted
- `#10B981` - success
- `#F59E0B` - tool running
- `#EF4444` - error


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Chat message:** 13-15px, 1.45 line-height
- **Tool label:** 11-12px, 600
- **Code/tool output:** monospace, 12-13px
- **Timestamp/meta:** 10-11px
- **Primary action:** 12-13px, 700


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Chat header: conversation title, model, status, new chat.
2. Chat stream: user, assistant, system, tool result messages.
3. Composer: input, attach, voice/shortcut, send, stop.
4. Tool panel: model, temperature, format, source, export settings.
5. Preview/export: generated artifact, download/copy/open actions.
6. Activity/status: token usage, running tool, error summary.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Chat message bubble
- Streaming cursor
- Tool call card
- Source citation chip
- Composer input
- Attachment button
- Send/stop button
- Model selector
- Temperature slider
- Format radio group
- Export settings panel
- Preview card
- Usage meter
- Error/retry banner


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --ai-bg: #f8fafc;
  --ai-surface: #ffffff;
  --ai-panel: #f1f5f9;
  --ai-assistant: #eef2ff;
  --ai-border: #e2e8f0;
  --ai-text: #0f172a;
  --ai-muted: #64748b;
  --ai-primary: #4f46e5;
  --ai-success: #10b981;
  --ai-warning: #f59e0b;
  --ai-danger: #ef4444;
  --ai-radius: 14px;
  --ai-gap: 14px;
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Enter/Shift+Enter davranisi net olmali.
- Streaming sirasinda send butonu stop/cancel aksiyonuna donmeli.
- Tool call calisirken durum karti gorunmeli; tamamlaninca sonuc ozetlenmeli.
- Kullanici kaynak/format/model degistirince yeni yanita etkisi belli olmali.
- Hata durumunda retry, edit prompt veya fallback model aksiyonu sunulmali.
- Uzun chat'te composer sticky kalmali.
- Sag panel dar ekranda drawer veya tab olarak acilmali.

## Yap
- Sohbet ve tool ayarlarini birbirine bagla; panel sadece dekor olmasin.
- AI mesajlarinda kaynak, tool sonucu ve aksiyonlari ayrik goster.
- Copy/export/download aksiyonlarini gorunur tut.
- Token/limit ve privacy durumlarini sakince belirt.
- Empty state'te ornek promptlar sun.

## Yapma
- Tum ayarlari chat icine gommek.
- Tool calisirken kullaniciyi sessiz bekletmek.
- Error'u sadece kirmizi toast ile gostermek.
- Uzun yanitlarda composer'i ekran disina itmek.
- Model/format degisikligini kaydetmeden kaybolacak sekilde tasarlamak.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
AI Chat + Tool Panel UI stilinde iki panelli bir masaustu arayuzu tasarla. Solda chat header, mesaj akisi, streaming state ve sticky composer; sagda model selector, temperature slider, kaynak secimi, output format radio group, export ayarlari, preview ve download/copy aksiyonlari olsun. Tool running, success, error, retry, empty state ve stop generating durumlarini ekle.
```

## Kabul kriterleri
- Sol chat ve sag tool paneli ayni is akisini destekliyor.
- Streaming, tool call, error ve retry durumlari var.
- Composer sticky ve klavye davranisi net.
- Export/copy/download aksiyonlari gorunur.
- Dar pencerede sag panel davranisi tanimli.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 16 - Classic Windows Form UI

## Amaç
Bu skill, modern WinForms standardindan farkli olarak **Classic Windows Form UI** yani retro/legacy Windows form estetigini tasarlamak icin kullanilir. Hedef; nostaljik, sistem araci hissi veren, piksel netliginde, 3D border'li ve sade form panelleri uretmektir.

Bu stil HTML oyun alanindaki `Classic Windows Form` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- Nostaljik sistem araci, retro database paneli, Win98 simulatoru, legacy admin tool veya egitim/demo arayuzu.
- Bilincli olarak eski Windows 95/98/2000 hissi isteniyorsa.
- Modern rounded/card tasarim degil, mekanik ve tanidik masaustu kontrol dili hedefleniyorsa.
- VB.NET/C# WinForms, web retro UI, Electron veya WPF ile legacy gorunum taklit edilecekse.

## Görsel kimlik
- **Atmosfer:** Retro, sistemsel, mekanik, keskin, nostaljik.
- **Kompozisyon:** Title bar, group box, form grid, inset input, outset button, status strip.
- **Renk:** Acik gri zemin, lacivert title bar, siyah metin, beyaz/koyu gri 3D kenarlar.
- **Kose:** Radius yok veya 0-2px.
- **Golge:** Modern blur shadow yok; 1-2px sert 3D border kullan.
- **Tipografi:** MS Sans Serif, Tahoma, Segoe UI fallback; kucuk punto.

## Renk paleti
- `#D4D0C8` - klasik pencere zemini
- `#C0C0C0` - kontrol yuzeyi
- `#FFFFFF` - highlight edge
- `#808080` - shadow edge
- `#404040` - dark edge
- `#000080` - active title bar
- `#000000` - text
- `#FFFFE1` - tooltip/info
- `#FF0000` - kritik hata


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** MS Sans Serif, Tahoma, Microsoft Sans Serif, Segoe UI
- **Normal metin:** 8-9pt
- **Group label:** 8-9pt, bold
- **Button:** 8-9pt
- **Status text:** 8pt
- **Monospace alan:** Consolas veya Courier New, 8-9pt


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Title bar: aktif lacivert, beyaz text, klasik minimize/maximize/close.
2. Menu/toolbar: File/Edit/View/Help veya icon strip.
3. GroupBox: alanlari mantikli gruplara ayirir.
4. Form grid: label solda, input sagda.
5. Data/list area: inset border ile ayrilir.
6. Button row: OK, Cancel, Apply veya Baglan/Iptal.
7. Status bar: hazir, baglanti, kayit sayisi.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Win98 window
- Title bar
- Inset input
- Outset button
- Group box
- Checkbox/radio
- Combo box
- Progress bar
- Status strip
- List view/table
- Dialog button row
- System message panel


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --classic-bg: #d4d0c8;
  --classic-surface: #c0c0c0;
  --classic-highlight: #ffffff;
  --classic-shadow: #808080;
  --classic-dark: #404040;
  --classic-title: #000080;
  --classic-text: #000000;
  --classic-info: #ffffe1;
  --classic-danger: #ff0000;
  --classic-border-size: 2px;
  --classic-space: 6px;
}

.classic-inset {
  border: 2px solid;
  border-color: var(--classic-shadow) var(--classic-highlight) var(--classic-highlight) var(--classic-shadow);
}

.classic-outset {
  border: 2px solid;
  border-color: var(--classic-highlight) var(--classic-shadow) var(--classic-shadow) var(--classic-highlight);
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Button active durumunda border yonu ters donmeli.
- Focus rectangle klasik dotted outline olarak gorunebilir.
- Dialoglarda Enter OK, Esc Cancel davranisi korunmali.
- Inputlar inset, butonlar outset olmalidir.
- Critical action varsayilan focus olmamali.
- Progress bar segmentli veya sert dolgulu olabilir.
- Modern animasyon kullanma; geri bildirim mekanik ve anlik olmali.

## Yap
- Retro stili bilincli ve tutarli uygula.
- 3D border mantigini tum kontrollerde ayni yonle kullan.
- GroupBox ve status bar ile eski masaustu hiyerarsisini kur.
- Kucuk font kullanirken okunabilirligi test et.
- Modern WinForms ile karistirmamak icin stil adini net tut.

## Yapma
- Retro pencereye modern gradient, blur veya yuvarlak kart ekleme.
- Her kontrolu farkli gri tonuyla karistirma.
- Kritik islemleri onaysiz calistirma.
- Kucuk buton hedeflerini 24px altina dusurme.
- Nostalji ugruna form hiyerarsisini bozma.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Classic Windows Form UI stilinde retro bir masaustu ayar/dialog penceresi tasarla. Gri #D4D0C8 zemin, lacivert title bar, inset inputlar, outset butonlar, GroupBox alanlari, klasik checkbox/radio/combo, progress bar ve status strip olsun. Radius kullanma, modern shadow/blur ekleme. Enter/Esc dialog davranisi, focus rectangle ve kritik islem onayi tasarla.
```

## Kabul kriterleri
- Stil modern WinForms degil, bilincli retro Windows 95/98 hissi veriyor.
- Inset/outset border mantigi tutarli.
- GroupBox, dialog button row ve status bar var.
- Klavye/focus davranisi klasik masaustu beklentisine uygun.
- Modern blur/gradient/dekoratif kart dili kullanilmamis.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 17 - Cyberpunk HUD UI

## Amaç
Bu skill, **Cyberpunk HUD UI** stilinde futuristik, neon vurgulu, keskin ve veri yogun arayuzler uretmek icin kullanilir. Hedef; oyun/sci-fi kontrol odasi hissi verirken okunabilirligi ve islevselligi kaybetmeyen bir panel sistemi kurmaktir.

Bu stil HTML oyun alanindaki `Cyberpunk HUD UI` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- Sci-fi oyun yonetim paneli, ajan kontrol odasi, siber guvenlik tarayicisi, telemetry dashboard.
- Veri yogun HUD, alarm paneli, network map veya otonom agent kontrol ekrani.
- Markali/tematik bir arayuzde dramatik neon atmosfer isteniyorsa.
- Utility veya kurumsal uygulamada sadece demo/tematik mod olarak kullanilmali.

## Görsel kimlik
- **Atmosfer:** Futuristik, gergin, neon, keskin, teknik.
- **Kompozisyon:** HUD frame, telemetry grid, status strips, alarm panels, command controls.
- **Renk:** Siyah zemin, cyan/teal neon, magenta/kirmizi alarm, sari warning.
- **Kose:** Keskin; gerekirse clip-path ile kirpilmis kose.
- **Golge:** Glow kontrollu olmali; metin okunabilirligini bozmamali.
- **Tipografi:** Monospace veya condensed tech font.

## Renk paleti
- `#000000` - ana zemin
- `#020617` - panel zemin
- `#0E7490` - derin cyan
- `#22D3EE` - neon cyan
- `#A855F7` - neon mor
- `#F43F5E` - alarm
- `#FACC15` - warning
- `#D1FAE5` - okunabilir acik metin


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** JetBrains Mono, Fira Code, Rajdhani, Orbitron fallback
- **HUD label:** 9-11px, uppercase, letter spacing pozitif
- **Panel basligi:** 14-18px, 800
- **Data text:** 11-13px monospace
- **Alarm:** 10-12px, 800


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. HUD header: sistem adi, threat/alarm status, timestamp.
2. Telemetry grid: sensor, node, load, heat, signal kartlari.
3. Command form: target, mode, shield, intensity, command textarea.
4. Log/terminal strip: anlik olaylar.
5. Alarm footer: abort, confirm, execute.
6. Decorative scan lines sadece dusuk opaklikta.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- HUD frame
- Neon border panel
- Clipped corner card
- Threat badge
- Telemetry metric
- Signal/progress bar
- Target input
- Mode selector
- Command textarea
- Alarm button
- Abort button
- Scanline overlay
- Event log


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --cy-bg: #000000;
  --cy-panel: #020617;
  --cy-border: #0e7490;
  --cy-neon: #22d3ee;
  --cy-purple: #a855f7;
  --cy-danger: #f43f5e;
  --cy-warning: #facc15;
  --cy-text: #d1fae5;
  --cy-muted: #0891b2;
  --cy-glow: 0 0 18px rgba(34,211,238,.35);
  --cy-radius: 0px;
  --cy-space: 12px;
}

.cy-panel {
  background: var(--cy-panel);
  color: var(--cy-neon);
  border: 1px solid var(--cy-border);
  box-shadow: var(--cy-glow);
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Hover glow artabilir ama metin blur olmamali.
- Alarm/critical action iki asamali onay istemeli.
- Running state scan/progress ile gosterilebilir.
- Kirmizi yalnizca alarm ve destructive islerde kullanilmali.
- Klavye focus neon outline ile belirgin olmali.
- Animasyonlar 150-300ms ve dusuk opaklikta kalmali; motion azaltma destegi dusunulmeli.
- Veri yogunlugunda grup basliklari ve divider kullan.

## Yap
- Neon efektleri tokenlastir.
- Keskin border ve clipped-corner dilini tutarli kullan.
- Veri yogunlugu ile aksiyon alanlarini ayir.
- Error/warning/success durumlarini metin ve ikonla destekle.
- Terminal/log alanini monospace tut.

## Yapma
- Her seyi glow ile okunmaz hale getirmek.
- Mor/cyan/kirmizi renkleri rastgele dekor olarak dagitmak.
- Sade is uygulamasini gereksiz cyberpunk yapmak.
- Uzun paragraflari all-caps yazmak.
- Kritik komutlari tek tikla calistirmak.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Cyberpunk HUD UI stilinde siyah zeminli, cyan neon border'li, keskin koseli bir kontrol paneli tasarla. Header'da sistem durumu, ortada telemetry grid, target input, mode selector, intensity slider, command textarea, signal/progress bar, event log ve abort/execute aksiyonlari olsun. Glow efektleri kontrollu, focus state belirgin, alarm ve destructive aksiyonlar onayli olsun.
```

## Kabul kriterleri
- Cyberpunk/HUD atmosferi net ama okunabilir.
- Neon border, telemetry, command form ve event log var.
- Alarm/warning/normal durumlari ayriliyor.
- Animasyon ve glow metin okunabilirligini bozmuyor.
- Kritik aksiyonlar onayli.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 18 - Neo-Brutalism UI

## Amaç
Bu skill, **Neo-Brutalism UI** stilinde dikkat cekici, sert, renkli ve ozguvenli arayuzler uretmek icin kullanilir. Hedef; trend SaaS, yaratici araclar, gorev panolari ve kural yoneticilerinde cesur ama kullanilabilir bir tasarim dili kurmaktir.

Bu stil HTML oyun alanindaki `Neo-Brutalism UI` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- Trend SaaS araclari, yaratici tool, gorev panosu, ideation board, kampanya paneli.
- Markanin enerjik, cesur, oyunlu ve anti-kurumsal gorunmesi isteniyorsa.
- Dashboard degil, tekil gorev/form/kart akisi one cikacaksa.
- Genclik/creator/startup odakli urunlerde.

## Görsel kimlik
- **Atmosfer:** Cesur, sert, dogrudan, renkli, oyuncu.
- **Kompozisyon:** Kalin border'li kartlar, sert shadow, buyuk tipografi, net aksiyonlar.
- **Renk:** Pastel zemin + siyah border + tek veya iki doygun vurgu.
- **Kose:** Rounded yok veya cok dusuk; genellikle `0px`.
- **Golge:** Blur yok; 3-8px offset sert siyah shadow.
- **Tipografi:** Bold, genis, net, okunabilir.

## Renk paleti
- `#000000` - border/text
- `#FFFFFF` - surface
- `#FEF08A` - yellow
- `#F9A8D4` - pink
- `#FDBA74` - orange
- `#86EFAC` - green
- `#93C5FD` - blue
- `#EF4444` - destructive


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, Plus Jakarta Sans, Archivo, system-ui
- **Baslik:** 22-32px, 800-900
- **Kart basligi:** 14-18px, 800
- **Govde:** 13-15px, 600
- **Button:** 12-14px, 800, uppercase opsiyonel


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Bold header: sayfa adi ve buyuk primary CTA.
2. Brutal card grid: kalin border ve offset shadow.
3. Form controls: kalin border input/select/textarea.
4. Status blocks: renkli ama metin destekli.
5. Action row: primary renkli, secondary beyaz, danger kirmizi.
6. Feedback: sert toast veya inline block.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Brutal card
- Offset shadow button
- Heavy border input
- Sticker badge
- Checkbox tile
- Radio block
- Progress bar with hard border
- Alert block
- Modal with thick border
- Empty state poster
- Action menu


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --brutal-bg: #fef08a;
  --brutal-surface: #ffffff;
  --brutal-text: #000000;
  --brutal-border: #000000;
  --brutal-primary: #f9a8d4;
  --brutal-secondary: #93c5fd;
  --brutal-success: #86efac;
  --brutal-warning: #fdba74;
  --brutal-danger: #ef4444;
  --brutal-radius: 0px;
  --brutal-border-width: 3px;
  --brutal-shadow: 5px 5px 0 #000000;
  --brutal-space: 16px;
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Button active durumunda `translate(2px, 2px)` ve shadow azalmasi kullanilabilir.
- Focus state siyah outline + renkli offset ile cok belirgin olmali.
- Hover renk degistirebilir ama shadow sistemi tutarli kalmali.
- Form hatalari kalin kirmizi border + metinle gosterilmeli.
- Drag/drop veya kart tasima varsa shadow/position geri bildirimi sert olmali.
- Animasyonlar hizli ve mekanik olmali; yavas easing kullanma.

## Yap
- Kalin border ve sert shadow'u butun sistemde ayni tut.
- Pastel renkleri status/section ayrimi icin bilincli kullan.
- Metin hiyerarsisini bold ama okunabilir kur.
- Primary CTA'yi cok net yap.
- Empty state'i poster gibi guclu ama aksiyonlu tasarla.

## Yapma
- Blur shadow, glass, gradient veya soft neumorphic efekt karistirma.
- Her karti farkli shadow yonuyle tasarlama.
- Renkleri anlamsiz dekor olarak dagitma.
- Cok kucuk metinlerde uppercase kullanma.
- Kurumsal veri tablosu gibi yogun ekranlarda tum yuzeyi brutal yapmak.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Neo-Brutalism UI stilinde kalin siyah border'li, sert offset shadow'lu, pastel renkli bir gorev/kural paneli tasarla. Duz koseler, bold tipografi, heavy input/select/textarea, checkbox tile, radio block, progress bar, status badge, alert block ve primary/secondary/danger button varyantlari olsun. Hover, active, focus, disabled, error ve empty state durumlarini ayni brutal token sistemiyle uret.
```

## Kabul kriterleri
- Kalin border ve sert offset shadow sistemi tutarli.
- Pastel renkler hiyerarsi veya durum icin kullaniliyor.
- Form kontrolleri, kartlar ve butonlar ayni gorsel dile sahip.
- Focus/error/disabled durumlari eksik degil.
- Stil cesur ama okunabilir.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 19 - Claymorphism UI

## Amaç
Bu skill, **Claymorphism UI** stilinde yumusak, sevimli, pastel ve dokunsal arayuzler uretmek icin kullanilir. Hedef; kisisel asistan, yaratici workspace, egitim veya hafif araclarda sicak ve davetkar bir his olusturmaktir.

Bu stil HTML oyun alanindaki `Claymorphism` tasarimina karsilik gelir.

## Ne zaman kullanılmalı?
- Kisisel asistan, gunluk, yaratici portfolyo, egitim, cocuksu veya eglenceli mini paneller.
- Kullaniciya sert kurumsal UI yerine rahat, oyunlu ve dokunsal bir deneyim verilecekse.
- Form kontrolleri dusuk riskli, sakin ve yaratici is akisi icindeyse.
- Dashboard yogun veri ekranlarinda ana stil olarak degil, destekleyici alanlarda kullanilabilir.

## Görsel kimlik
- **Atmosfer:** Yumusak, pastel, dokunsal, dostane, hafif.
- **Kompozisyon:** Buyuk radius kartlar, ic/dis golge, yuvarlak inputlar, pill buttons.
- **Renk:** Pastel pembe, mavi, lavanta, mint, krem.
- **Kose:** 24-36px buyuk radius.
- **Golge:** Dis golge + ic golge kombinasyonu; kontrast dusmemeli.
- **Tipografi:** Yuvarlak ve modern sans fontlar.

## Renk paleti
- `#FCE7F3` - pink surface
- `#DBEAFE` - blue surface
- `#EDE9FE` - lavender
- `#DCFCE7` - mint
- `#FFFFFF` - highlight
- `#334155` - text
- `#64748B` - muted
- `#EC4899` - primary
- `#8B5CF6` - secondary


### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Plus Jakarta Sans, Inter, Nunito, Segoe UI
- **Baslik:** 18-24px, 700-800
- **Govde:** 13-15px, 500
- **Label:** 10-12px, 700, uppercase opsiyonel
- **Button:** 12-14px, 700


### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Soft shell: pastel arka plan veya yumusak surface.
2. Main clay card: buyuk radius, ic/dis golge.
3. Form controls: rounded input, select, slider, checkbox/radio.
4. Soft progress/metric: pill bar, gentle status.
5. Action row: rounded primary/secondary buttons.
6. Friendly empty state: kisa metin ve pozitif aksiyon.


### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Clay card
- Soft input
- Rounded select
- Pill toggle
- Soft slider
- Bubble badge
- Inner shadow panel
- Rounded progress
- Friendly toast
- Empty state bubble
- Avatar chip


### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --clay-bg: #fce7f3;
  --clay-surface: #ffecf2;
  --clay-surface-2: #dbeafe;
  --clay-text: #334155;
  --clay-muted: #64748b;
  --clay-primary: #ec4899;
  --clay-secondary: #8b5cf6;
  --clay-highlight: #ffffff;
  --clay-radius: 30px;
  --clay-shadow: 10px 10px 20px rgba(0,0,0,.06), inset -8px -8px 16px rgba(0,0,0,.08), inset 8px 8px 16px rgba(255,255,255,.75);
  --clay-space: 18px;
}

.clay-card {
  background: var(--clay-surface);
  color: var(--clay-text);
  border-radius: var(--clay-radius);
  box-shadow: var(--clay-shadow);
}
```


### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Hover'da yuzey hafif yukselebilir ama shadow abartilmamali.
- Active durumda buton ic golgeye donebilir.
- Focus state pastel zeminde kaybolmamali; net outline kullan.
- Error state soft stili bozmayacak sekilde kirmizi border + metinle gelmeli.
- Disabled state opaklik dusurur ama label okunabilir kalir.
- Uzun formlarda buyuk radius ve bosluk azaltip okunabilir yogunluk korunmali.

## Yap
- Pastel renkleri dengeli kullan; metni koyu tut.
- Ic ve dis golgeleri tokenlarla yonet.
- Rounded kontrolleri tutarli radius sistemiyle kur.
- Friendly empty/loading durumlari ekle.
- Kisisel/yaratici uygulamalarda sicak mikro metin kullan.

## Yapma
- Dusuk kontrastli pastel metin kullanma.
- Her yuzeye coklu golge verip arayuzu bulaniklastirma.
- Kurumsal veri tablolarini tamamen clay yapmak.
- Radius degerlerini rastgele degistirmek.
- Focus state'i sadece shadow ile anlatmak.


## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Claymorphism UI stilinde pastel renkli, buyuk radiuslu ve ic/dis yumusak golgeli bir kisisel asistan veya yaratici arac paneli tasarla. Clay card, soft input, rounded select, pill toggle, slider, avatar chip, progress bar, friendly empty state ve rounded primary/secondary button olsun. Kontrast, focus ring, error state, disabled state ve loading state okunabilir kalsin.
```

## Kabul kriterleri
- Pastel, dokunsal ve yumusak clay hissi net.
- Ic/dis golge tokenlari tutarli.
- Metin kontrasti yeterli.
- Form kontrolleri ve butonlar ayni radius/golge diline sahip.
- Focus, error, disabled ve loading durumlari tanimli.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 20 - Liquid Glass macOS UI

## Amaç
Bu skill, **Liquid Glass macOS UI** stilinde optik derinlik, dinamik ışık kırılması ve macOS yerel pencere zarafeti sunan masaüstü arayüzler üretmek için kullanılır. Hedef; klasik statik glassmorphism'in ötesine geçip içerik üzerinde süzülen, okunaklı ve rafine bir platform-native kontrol katmanı kurmaktır.

Bu stil HTML oyun alanındaki `Liquid Glass macOS UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- macOS ve çapraz platform masaüstü uygulamalarında native, premium bir kabuk hedefleniyorsa.
- Medya düzenleyici, not uygulaması, sistem yardımcısı veya AI masaüstü istemcisi geliştiriliyorsa.
- Yüzen üst araç çubuğu (floating capsule toolbar) ve yarı saydam sol kenar çubuğu (vibrancy sidebar) gerekiyorsa.
- İçerik tuvalinin önde, kontrol katmanlarının ise ince cam katmanında süzülmesi isteniyorsa.

## Görsel kimlik
- **Atmosfer:** Akışkan, optik, zarif, native ve nefes alan.
- **Kompozisyon:** Trafik ışığı pencere kontrolleri, yarı saydam sol sidebar, yüzen kapsül toolbar, net içerik tuvali.
- **Renk:** Yüksek saflıkta nötr yüzeyler, yumuşak mavi/gök mavisi sistem vurgusu, ince beyaz iç parıltı (specular rim).
- **Köşe:** Pencerede 16-20px, kapsül toolbar'da 999px (pill), kartlarda 12-16px.
- **Gölge:** Çok katmanlı yumuşak ortam gölgesi + 1px iç ışık kenarlığı (`inset 0 1px 0 rgba(255,255,255,0.45)`).
- **Tipografi:** SF Pro Display / Inter / system-ui; sıkı başlık tracking'i ve net ağırlık ayrımı.

## Renk paleti
- `#0B1220` - deep wallpaper backdrop (dark)
- `#F5F7FA` - clean canvas surface (light)
- `rgba(255, 255, 255, 0.58)` - liquid glass surface (light)
- `rgba(28, 34, 48, 0.62)` - liquid glass surface (dark)
- `rgba(255, 255, 255, 0.48)` - specular inner border
- `#0A84FF` - system blue primary accent
- `#30D158` - success green
- `#FF9F0A` - warning amber
- `#FF453A` - destructive red

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** -apple-system, BlinkMacSystemFont, SF Pro Display, Inter, system-ui
- **Pencere başlığı:** 13-14px, 600
- **Bölüm başlığı:** 20-24px, 700, `-0.02em` tracking
- **Gövde:** 13-14px, 400-500
- **Toolbar / Pill:** 12px, 600

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Unified titlebar: sol üstte pencere kontrolleri, ortada yüzen kapsül navigasyon veya arama alanı.
2. Translucent vibrancy sidebar (220-260px): gruplu kaynak listesi, seçili öğede yumuşak vurgulu hap (pill).
3. Main content canvas: yüksek okunaklılık sağlayan temiz zemin üzerinde içerik.
4. Floating bottom/top control capsule: sık kullanılan aksiyonlar için cam kapsül.
5. Inspector sheet veya popover: bağlama duyarlı detay paneli.
6. Subtle status footer: senkronizasyon, kayıt ve kısayol ipuçları.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Floating capsule toolbar
- Vibrancy sidebar list item
- Specular glass card
- Segmented pill control
- Native-style search field (Cmd+K)
- Toggle switch & macOS slider
- Sheet modal & popover
- Traffic-light window header
- Context menu with keyboard hints
- Status toast pill

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --lg-canvas: #f5f7fb;
  --lg-glass: rgba(255, 255, 255, 0.62);
  --lg-glass-strong: rgba(255, 255, 255, 0.78);
  --lg-rim: rgba(255, 255, 255, 0.72);
  --lg-border: rgba(15, 23, 42, 0.1);
  --lg-text: #0f172a;
  --lg-muted: #475569;
  --lg-accent: #0a84ff;
  --lg-blur: blur(22px) saturate(180%);
  --lg-shadow: 0 18px 42px -16px rgba(15, 23, 42, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.75);
  --lg-radius: 16px;
  --lg-pill: 999px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Yüzen kapsül öğelerinde hover anında iç parıltı hafifçe güçlenmeli, keskin zıplama olmamalı.
- Segmented control geçişlerinde kayan aktif pill animasyonu (180-220ms cubic-bezier) kullan.
- Klavye kısayolları (`Cmd/Ctrl + K`, `Cmd/Ctrl + ,`) her zaman görünür ipucuyla desteklenmeli.
- Arka plan karmaşık olduğunda metin arkasındaki cam opaklığı otomatik artırılarak kontrast korunmalı.
- Reduce transparency / düşük GPU modunda düz yarı opak yüzeye zarifçe düşmeli.

## Yap
- Cam efektini yalnızca kontrol katmanlarında (sidebar, toolbar, popover) kullan.
- Üst kenarda 1px specular highlight ile gerçek optik derinlik ver.
- Kapsül toolbar'ları sade tut; 4-6 ana aksiyonu aşma.
- Açık ve koyu temada kontrastı ayrı ayrı doğrula.
- Native kısayol ve odak halkalarını eksiksiz uygula.

## Yapma
- Tüm veri tablolarını ve uzun metin bloklarını aşırı saydam camın üstüne koyma.
- Neon cyberpunk renkleri veya sert siyah gölgelerle optik zarafeti bozma.
- GPU'yu yoran iç içe 3+ backdrop-filter katmanı üst üste bindirme.
- Kontrastı düşüren gri-üstüne-gri metin kullanma.
- Toolbar'ı 15+ ikonla kalabalıklaştırma.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Liquid Glass macOS UI stilinde çapraz platform bir masaüstü uygulama penceresi tasarla. Yarı saydam vibrancy sol sidebar, üstte yüzen kapsül segmented toolbar, 1px iç specular parıltılı cam kartlar, Cmd/Ctrl+K arama alanı, native toggle/slider kontrolleri ve temiz ana içerik tuvali olsun. Açık/koyu tema uyumlu, erişilebilir kontrastlı ve tüm etkileşim durumları (hover, focus, active, disabled, error) tanımlı olsun.
```

## Kabul kriterleri
- Cam katmanları yalnızca navigasyon ve kontrol yüzeylerinde, yüksek okunaklılıkla kullanılıyor.
- Specular iç kenarlık ve yumuşak derinlik gölgesi tutarlı.
- Yüzen kapsül toolbar ve segmented control akıcı çalışıyor.
- Metin kontrastı hem açık hem koyu temada WCAG AA standardını karşılıyor.
- Reduce-transparency yedek stili tanımlı.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 21 - Bento Grid Dashboard

## Amaç
Bu skill, **Bento Grid Dashboard** stilinde farklı boyutlardaki modüler kartların (2x1, 1x2, 2x2) kusursuz hizalandığı, yüksek taranabilirlikli masaüstü özet ve kontrol panelleri üretmek için kullanılır. Hedef; tek bakışta metrik, grafik, durum ve hızlı aksiyonları karmakarışık olmadan sunmaktır.

Bu stil HTML oyun alanındaki `Bento Grid Dashboard` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- SaaS genel bakış ekranları, kişisel komuta merkezleri, sistem özet panelleri.
- Farklı türdeki içerikler (büyük metrik + grafik + liste + hızlı aksiyon) aynı ekranda dengelenecekse.
- Eşit boyutlu monoton kart dizilimi yerine net görsel odak (hero tile) gerekiyorsa.
- Modern ürün tanıtımı, portfolyo veya masaüstü başlangıç (Home) ekranlarında.

## Görsel kimlik
- **Atmosfer:** Modüler, modern, dengeli, taranabilir ve düzenli.
- **Kompozisyon:** 12 sütunlu asimetrik CSS Grid mozaiği; tek bir baskın hero kutusu + tamamlayıcı ikincil kutular.
- **Renk:** Temiz koyu veya sıcak açık tuval üzerinde ince kenarlıklı kartlar ve tek ana vurgu rengi.
- **Köşe:** Tüm hücrelerde tutarlı 16-20px köşe yuvarlaklığı; iç öğelerde 10-12px.
- **Gölge:** Minimal sınır vurgusu (`1px solid`), hover'da hafif yükselme veya sınır aydınlanması.
- **Tipografi:** Büyük tabular-nums KPI rakamları (28-40px), kısa kart başlıkları (13-14px).

## Renk paleti
- `#090D16` - dark canvas (veya `#F6F7FB` light)
- `#111827` - bento tile surface
- `#1F2937` - elevated inner block
- `rgba(255, 255, 255, 0.08)` - subtle tile border
- `#F8FAFC` - primary text
- `#94A3B8` - muted metadata
- `#6366F1` - primary indigo accent
- `#10B981` - positive delta green
- `#F59E0B` - warning amber

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Plus Jakarta Sans, Inter, system-ui
- **Hero KPI:** 32-42px, 800, `tabular-nums`
- **Kart başlığı:** 13-15px, 700
- **Alt etiket / delta:** 11-12px, 600
- **Gövde:** 13-14px, 400-500

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Kompakt üst şerit: çalışma alanı başlığı, tarih aralığı seçici ve tek bir birincil CTA.
2. 12 sütunlu Bento Grid (`gap: 16px`): üst satırda 1 hero kart (`col-span-7` veya `8`) + 1 odak kartı (`col-span-5` veya `4`).
3. Orta satır: 3 veya 4 kompakt metrik/durum hücresi (`col-span-4` veya `3`).
4. Alt satır: aktivite akışı (`col-span-6`) + hızlı aksiyon / konfigürasyon kutusu (`col-span-6`).
5. Her hücre kendi içinde en fazla 1 ana fikir veya 1 görev taşır.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Hero KPI + sparkline tile
- Compact metric tile with trend pill
- Quick action launcher grid
- Activity feed bento card
- Progress ring / quota tile
- Date range segmented switcher
- Interactive filter chip bar
- Empty / skeleton bento tile
- Expand-to-detail drawer trigger
- Status health pulse badge

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --bento-bg: #090d16;
  --bento-tile: #111827;
  --bento-tile-hover: #161f33;
  --bento-border: rgba(255, 255, 255, 0.09);
  --bento-text: #f8fafc;
  --bento-muted: #94a3b8;
  --bento-accent: #6366f1;
  --bento-positive: #10b981;
  --bento-gap: 16px;
  --bento-radius: 18px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Kartlar yalnızca tıklanabilir/genişletilebilir ise hover efekti almalı; pasif bilgi kartları sahte buton gibi davranmamalı.
- Tarih aralığı veya filtre değiştiğinde tüm ilgili Bento hücreleri senkronize güncellenmeli.
- Hücre içi mini grafiklerde hover tooltip ile kesin sayısal değer gösterilmeli.
- Daralan pencere genişliğinde 12 sütun -> 6 sütun -> tek sütun düzenine kırılmadan geçmeli.
- Yüklenme sırasında hücre boyutlarını koruyan skeleton shimmer gösterilmeli (layout shift yok).

## Yap
- Tüm Bento hücrelerinde aynı `gap` (16px) ve aynı `border-radius` (18px) değerini koru.
- Ekranda en fazla 1-2 baskın vurgu kartı seç; her kartı parlak gradient yapma.
- Sayısal verilerde mutlaka `tabular-nums` kullan.
- Her kutunun iç hiyerarşisini (etiket -> değer -> bağlam) tutarlı kur.
- Kartlara tıklanınca detay çekmecesi veya ilgili görünüme geçiş sağla.

## Yapma
- Tek bir Bento hücresine 4 farklı grafik ve 3 form sıkıştırma.
- Farklı köşe yuvarlaklıkları ve düzensiz boşluklarla ızgarayı bozma.
- Her kartı farklı rastgele neon renge boyama.
- Boş kalan grid delikleri (orphan gaps) bırakma.
- Yatay taşmaya sebep olan sabit piksel genişlikler verme.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Bento Grid Dashboard stilinde 12 sütunlu asimetrik bir masaüstü özet ekranı tasarla. Üstte tarih seçici ve hızlı aksiyon çubuğu, grid içinde büyük bir Hero KPI + grafik kartı, 3 kompakt trend kartı, aktivite akışı hücresi ve hızlı kontrol kartı olsun. Eşit gap/radius, tabular-nums, hover/focus/loading/empty durumları ve responsive 12->6->1 sütun kırılımı eksiksiz tanımlansın.
```

## Kabul kriterleri
- 12 sütunlu asimetrik grid boşluk (orphan gap) bırakmadan hizalanıyor.
- Tüm kartlarda köşe yuvarlaklığı, boşluk ve sınır kalınlığı tutarlı.
- Hero kart ile ikincil kartlar arasında net görsel hiyerarşi var.
- Sayısal metrikler `tabular-nums` ile hizalanmış.
- Küçük ekranlarda taşma olmadan akıcı şekilde yeniden diziliyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 22 - Swiss Editorial UI

## Amaç
Bu skill, **Swiss Editorial UI** stilinde tipografi öncelikli, yüksek okunaklılıklı, zamansız ve dergi/yayın kalitesinde masaüstü arayüzler üretmek için kullanılır. Hedef; süsleme ve efekt yerine ızgara disiplini, oran-orantı ve metin hiyerarşisiyle üst düzey netlik sağlamaktır.

Bu stil HTML oyun alanındaki `Swiss Editorial UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Yazma, yayıncılık, dokümantasyon, araştırma, hukuk/finans raporlama ve bilgi tabanı araçları.
- Kullanıcının saatlerce yorulmadan metin ve yapılandırılmış bilgi okuyacağı masaüstü uygulamaları.
- Klişe AI gradient ve parlak kart estetiğinden uzak, ciddi ve rafine bir marka kimliği istendiğinde.
- Mimari, tasarım portfolyosu, editoryal CMS ve arşiv yöneticilerinde.

## Görsel kimlik
- **Atmosfer:** Zamansız, disiplinli, sakin, entelektüel ve yüksek kontrastlı.
- **Kompozisyon:** Açıkça görünen 1px yatay/dikey kılavuz çizgileri, asimetrik tipografik başlıklar, cömert boşluk.
- **Renk:** Sıcak kağıt/taş beyazı zemin, derin mürekkep siyahı metin, tek bir kararlı İsviçre kırmızısı veya zeytin vurgusu.
- **Köşe:** Keskin `0px` veya ultra-minimal `2px-4px` köşeler.
- **Gölge:** Gölge neredeyse hiç kullanılmaz; ayrım yalnızca 1px çizgi ve boşlukla yapılır.
- **Tipografi:** Editorial serif başlık (Newsreader / Playfair Display / Georgia) + keskin neo-grotesk gövde (Inter / Helvetica Neue).

## Renk paleti
- `#FAF9F6` - warm alabaster canvas
- `#FFFFFF` - pure paper surface
- `#F2F0EB` - subtle stone secondary surface
- `#141413` - ink black primary text
- `#57534E` - stone muted text
- `#D6D3CD` - crisp 1px hairline border
- `#DC2626` - Swiss vermilion accent
- `#15803D` - editorial green status

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Başlık fontu:** Newsreader, Playfair Display, Georgia, serif
- **Gövde / UI fontu:** Inter, Helvetica Neue, system-ui, sans-serif
- **Sayfa başlığı:** 28-36px, 600-700, sıkı satır aralığı (`1.12`)
- **Bölüm başlığı:** 16-20px, 600
- **Gövde:** 14-15px, 400, satır aralığı `1.6`
- **Üst etiket (kicker):** 10-11px, 700, uppercase, `0.08em` tracking

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. İnce 1px alt çizgili masthead: yayın/uygulama adı, bölüm sekmeleri ve indeks numarası.
2. Sol dizin sütunu (220px): dikey 1px ayırıcı ile ayrılmış minimalist navigasyon.
3. Ana editoryal alan: üstte büyük serif başlık + üst kicker etiketi + metadata şeridi.
4. İçerik ızgarası: 2 veya 3 sütunlu okuma/düzenleme blokları; her blok 1px ince çizgilerle ayrılır.
5. Sağ marj notları / aksiyon şeridi: dipnot, yayın durumu ve tek vurgu CTA.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Hairline-bordered section block
- Editorial serif page header + kicker
- Underline-only minimalist input
- Sharp rectangular primary/ghost button
- Index-numbered list row (01, 02, 03)
- Metadata key-value strip
- Callout rule box (sol 3px vurgu çizgili)
- Clean tabular data grid
- Inline status tag (dot + uppercase label)
- Minimalist modal sheet

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --sw-bg: #faf9f6;
  --sw-surface: #ffffff;
  --sw-subtle: #f2f0eb;
  --sw-ink: #141413;
  --sw-muted: #57534e;
  --sw-rule: #d6d3cd;
  --sw-accent: #dc2626;
  --sw-radius: 2px;
  --sw-font-serif: "Newsreader", Georgia, serif;
  --sw-font-sans: "Inter", -apple-system, sans-serif;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Hover durumlarında yumuşak zemin değişimi (`#F2F0EB`) veya alt çizgi belirginleşmesi kullan; abartılı büyüme/zıplama yapma.
- Focus durumu net 2px mürekkep siyahı veya vurgu rengi outline ile belli olmalı.
- Uzun okuma satırları 65-75 karakter genişliğini aşmamalı.
- Form doğrulama hataları ince kırmızı çizgi + net açıklayıcı alt metinle verilmeli.
- Geçişler kısa ve temiz olmalı (`120-160ms ease`).

## Yap
- Hiyerarşiyi gölge ve renk cümbüşü yerine tipografi ölçeği ve boşlukla kur.
- Sütun ve satır çizgilerini hizalı 1px grid kurallarıyla tutarlı çek.
- Vurgu rengini (kırmızı/zeytin) yalnızca kritik CTA ve aktif işaretçiye sakla.
- Sayısal indeksler ve tarihler için `tabular-nums` kullan.
- Metin okunaklılığını (satır uzunluğu ve kontrast) her şeyin üstünde tut.

## Yapma
- Blur gölge, cam efekti veya yumuşak pastel balon kartlar karıştırma.
- 20px+ yuvarlatılmış köşelerle İsviçre ızgara sertliğini bozma.
- Üçten fazla farklı font ailesi kullanma.
- Boşlukları doldurmak için gereksiz dekoratif ikonlar ekleme.
- Düşük kontrastlı açık gri metinlerle okunabilirliği düşürme.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Swiss Editorial UI stilinde bir doküman ve yayın yönetim masaüstü ekranı tasarla. Sıcak kağıt zemin (#FAF9F6), 1px ince ayırıcı çizgiler, Newsreader/Georgia serif başlıklar, Inter sans gövde, tek İsviçre kırmızısı (#DC2626) vurgu rengi, keskin köşeler (0-2px), indeks numaralı liste, alt çizgili form alanları ve erişilebilir tüm etkileşim durumları olsun.
```

## Kabul kriterleri
- Ayrım gölge yerine 1px kılavuz çizgileri ve boşlukla sağlanıyor.
- Serif başlık + sans-serif gövde hiyerarşisi dengeli ve okunaklı.
- Vurgu rengi kontrollü ve seyrek kullanılmış.
- Form kontrolleri ve butonlar keskin, temiz ve tutarlı.
- WCAG AA kontrast ve klavye odak kuralları eksiksiz.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 23 - Material 3 Expressive UI

## Amaç
Bu skill, **Material 3 Expressive UI** stilinde dinamik tonal yüzey katmanları (surface container lowest -> highest), karakterli şekil geometrisi ve yüksek erişilebilirlikli Google Material Design 3 masaüstü arayüzleri üretmek için kullanılır.

Bu stil HTML oyun alanındaki `Material 3 Expressive UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Çapraz platform (Web, Electron, Tauri, Flutter) üretkenlik ve tüketici masaüstü uygulamaları.
- Dinamik tema/tonal renk sistemi (seed color'dan türeyen yüzeyler) gerekiyorsa.
- Sıcak, enerjik ama yüksek erişilebilirlik standartlarına sahip modern bir tasarım sistemi isteniyorsa.
- Navigation rail + geniş içerik alanı + FAB (Floating Action Button) kalıbına uyan uygulamalarda.

## Görsel kimlik
- **Atmosfer:** Dinamik, tonal, insancıl, canlı ve erişilebilir.
- **Kompozisyon:** Sol tarafta dar Navigation Rail (80px) + tonal kapsayıcı kartlar + belirgin squircle FAB.
- **Renk:** Tek bir tohum (seed) renginden türeyen tonal yüzey hiyerarşisi (surface-container-low/high, primary-container, tertiary).
- **Köşe:** Büyük yuvarlatılmış kapsayıcılar (20-28px), pill butonlar (`999px`), squircle FAB (16px).
- **Gölge:** Gölgeden çok tonal yüzey farkı (tonal elevation); yalnızca FAB ve modalda hafif gölge.
- **Tipografi:** Plus Jakarta Sans / Roboto Flex; güçlü display başlıklar ve net label ölçeği.

## Renk paleti
- `#FEF7FF` - surface background
- `#F3EDF7` - surface container
- `#E8DEF8` - secondary container (active pill)
- `#6750A4` - primary expressive violet
- `#FFFFFF` - on-primary
- `#7D5260` - tertiary accent
- `#1D1B20` - on-surface primary text
- `#49454F` - on-surface variant
- `#B3261E` - error red

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Roboto Flex, Plus Jakarta Sans, Inter, system-ui
- **Display / Başlık:** 24-32px, 700
- **Headline:** 18-22px, 600
- **Gövde:** 14px, 400-500
- **Label / Pill:** 12-13px, 600

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Sol Navigation Rail (72-84px): üstte squircle FAB, altında aktif pill göstergeli ikon + etiket öğeleri.
2. Üst Top App Bar: arama kapsülü (pill search bar) ve kullanıcı/durum aksiyonları.
3. Ana çalışma alanı: tonal surface-container kartlarıyla ayrılmış 2 sütunlu (liste + detay veya form) düzen.
4. Destekleyici yan panel (supporting pane): bağlama göre açılan yardımcı bilgi kartı.
5. Alt bildirim: snackbar + geri al (Undo) aksiyonu.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Navigation Rail with active pill indicator
- Squircle FAB & Extended FAB
- Filled, Tonal, Outlined, Text pill buttons
- Filled & Outlined text fields with floating label
- Filter / Input / Assist chips
- Tonal surface container cards
- Expressive toggle switch (ikonlu thumb)
- Segmented button group
- Linear/Circular progress indicator
- Snackbar with Undo action

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --m3-surface: #fef7ff;
  --m3-surface-low: #f7f2fa;
  --m3-surface-container: #f3edf7;
  --m3-surface-high: #ece6f0;
  --m3-primary: #6750a4;
  --m3-on-primary: #ffffff;
  --m3-primary-container: #eaddff;
  --m3-on-primary-container: #21005d;
  --m3-secondary-container: #e8def8;
  --m3-on-surface: #1d1b20;
  --m3-on-surface-variant: #49454f;
  --m3-outline: #79747e;
  --m3-error: #b3261e;
  --m3-radius-card: 24px;
  --m3-radius-fab: 16px;
  --m3-radius-pill: 999px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Hover ve active durumlarında M3 state-layer (yüzey üstüne %8-%12 primary opaklık katmanı) kullan.
- Active/basılı durumda şekil morfu (ör. pill -> hafif squircle) ile dokunsal geri bildirim ver.
- Navigation rail öğesinde aktif seçim yatay pill kapsülüyle belirginleştirilmeli.
- Switch açıldığında thumb büyüyüp içinde onay ikonu göstermeli.
- Odak halkası yüksek kontrastlı 2px outline + 2px offset ile görünür olmalı.

## Yap
- Katman ayrımını ağır gölgeler yerine tonal surface renk basamaklarıyla yap.
- Primary, Primary-Container ve Secondary-Container rollerini karıştırmadan kullan.
- Buton hiyerarşisini (Filled > Tonal > Outlined > Text) tek ekranda disiplinli kur.
- Navigation rail ile masaüstü genişliğinden verimli yararlan.
- Yüksek kontrast ve erişilebilir dokunma/tıklama alanları (min 36-40px) koru.

## Yapma
- Eski Material 2 tarzı ağır siyah gölgeler ve keskin 4px kartlar kullanma.
- Tek ekranda birden fazla FAB koyma.
- Tonal renkleri birbirine çok yakın tutup kart sınırlarını kaybetme.
- Rastgele uyumsuz accent renkler karıştırma.
- State-layer ve focus durumlarını atlama.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Material 3 Expressive UI stilinde bir masaüstü görev/üretkenlik uygulaması tasarla. Sol Navigation Rail (üstte squircle FAB, aktif pill göstergeli öğeler), tonal surface-container kartları, pill arama çubuğu, filled/tonal/outlined buton varyantları, ikonlu M3 switch, filter chip grubu ve snackbar olsun. Tüm renkler M3 tonal tokenlarıyla, durumlar state-layer mantığıyla tanımlansın.
```

## Kabul kriterleri
- Tonal yüzey hiyerarşisi (surface -> container -> high) net seçiliyor.
- Navigation rail, aktif pill ve squircle FAB tasarım diline uygun.
- Buton hiyerarşisi (filled, tonal, outlined) tutarlı uygulanmış.
- Hover/active state-layer ve focus-visible durumları çalışıyor.
- Kontrast tüm tonal kombinasyonlarda WCAG AA üzerinde.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 24 - Linear Precision Dark UI

## Amaç
Bu skill, **Linear Precision Dark UI** stilinde hız, klavye akıcılığı ve mikro-tipografik kusursuzluk sunan modern SaaS masaüstü çalışma alanları üretmek için kullanılır. Hedef; IDE karmaşasına girmeden son derece hızlı, keskin ve dingin bir iş takip deneyimi sunmaktır.

Bu stil HTML oyun alanındaki `Linear Precision Dark UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Issue tracker, ürün yol haritası, sprint yönetimi, müşteri destek veya B2B SaaS masaüstü uygulamaları.
- Klavye kısayolları (`C`, `Cmd+K`, ok tuşları) ile saniyeler içinde işlem yapılan hız odaklı ekranlar.
- Mevcut `02-dark-developer-ui`'dan daha rafine, modern ürün tasarımı hissi isteniyorsa.
- Yüksek listeleme yoğunluğunda göz yormayan koyu arayüzler.

## Görsel kimlik
- **Atmosfer:** Keskin, ultra-rafine, hızlı, sinematik koyu ve gürültüsüz.
- **Kompozisyon:** İnce sol navigasyon, filtre/görünüm şeridi, mikro-hizalı satır listesi ve sağda slayt/sabit özellik inceleyici.
- **Renk:** Derin karbon siyahları (`#08090A`, `#101114`), %8 beyaz hairline çizgiler, tek soğuk indigo-mor (`#5E6AD2`) vurgu.
- **Köşe:** Kontrollü 6-8px (buton ve girdi), 10-12px (panel/modal).
- **Gölge:** Neredeyse sıfır dış gölge; üst kenarda ince 1px iç ışık (`rgba(255,255,255,0.06)`).
- **Tipografi:** Inter (sıkı tracking) + kısa kod/ID etiketleri için monospace (`ENG-204`).

## Renk paleti
- `#08090A` - deep obsidian canvas
- `#101114` - primary surface
- `#17181C` - elevated hover/card surface
- `rgba(255, 255, 255, 0.08)` - 1px precision border
- `#F7F8F8` - primary crisp white text
- `#8A8F98` - secondary muted gray
- `#5E6AD2` - Linear indigo accent
- `#26B5CE` - in-progress cyan
- `#4CB782` - done green
- `#F2994A` - urgent orange

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, -apple-system, system-ui
- **ID / Kısayol fontu:** JetBrains Mono, Fira Code, monospace
- **Görünüm başlığı:** 15-16px, 600
- **Liste satırı başlığı:** 13px, 500
- **ID / Metadata / Kbd:** 11-12px, 500, `tabular-nums`

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Sol sidebar (220px): çalışma alanı seçici, gelen kutusu, aktif görünümler ve takım klasörleri.
2. Üst ince şerit (44px): breadcrumb, filtre pill'leri, görünüm seçici (List/Board) ve `C` yeni kayıt kısayolu.
3. Ana liste alanı: gruplu satırlar (In Progress, Todo, Done); her satırda durum ikonu, `ENG-104` kodu, başlık, etiket pill'i, atanan kişi ve tarih.
4. Sağ özellik paneli (260px, opsiyonel): durum, öncelik, atanan, etiketler ve proje seçicileri.
5. Klavye kısayol ipucu (`kbd` rozetleri) ve anında açılan komut paleti.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Precision list row with inline status icon
- Monospace issue/record ID chip (`ENG-204`)
- Priority bars indicator (Low/Med/High/Urgent)
- Inline property dropdown (Status/Assignee/Label)
- Hairline filter pill & view switcher
- Keyboard shortcut badge (`<kbd>`)
- Quick-create modal (`C`)
- Subtle metallic primary button
- Activity timeline entry
- Minimalist toast with undo link

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --lin-bg: #08090a;
  --lin-surface: #101114;
  --lin-elevated: #17181c;
  --lin-border: rgba(255, 255, 255, 0.08);
  --lin-border-strong: rgba(255, 255, 255, 0.15);
  --lin-text: #f7f8f8;
  --lin-muted: #8a8f98;
  --lin-accent: #5e6ad2;
  --lin-accent-hover: #6c77e0;
  --lin-radius: 8px;
  --lin-row-h: 40px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Liste satırları yukarı/aşağı ok tuşlarıyla (`J`/`K`) seçilebilmeli; aktif satır ince sol vurgu veya yüzey tonuyla ayrışmalı.
- Tüm satır içi özellikler (Durum, Öncelik, Etiket) tek tıkla veya tek tuşla (`S`, `P`, `L`) popover açarak değişmeli.
- Geçişler 100-150ms civarında anlık hissettirmeli; yavaş veya yaylı animasyon kullanma.
- Arama ve filtreleme gecikmesiz (instant filter) çalışmalı.
- Focus durumu ince indigo halka (`0 0 0 2px rgba(94,106,210,0.45)`) ile net görünmeli.

## Yap
- Her satırda dikey hizalamayı ve sabit yüksekliği (38-44px) koru.
- Kayıt ID'leri ve tarihler için monospace + `tabular-nums` kullan.
- Buton ve kartlarda üstten ince 1px iç ışıkla derinlik ver.
- Kısayol rozetlerini (`C`, `⌘K`, `Esc`) sessiz ama görünür tut.
- Görsel gürültüyü azalt; yalnızca aktif elemanı öne çıkar.

## Yapma
- Büyük renkli kart arka planları veya kalın 3px çerçeveler kullanma.
- Neon cyberpunk glow efektleriyle sakin profesyonelliği bozma.
- Liste satırlarını gereksiz 3-4 satır açıklamayla şişirme.
- Yavaş animasyonlarla hız hissini öldürme.
- Klavye navigasyonunu ve odak göstergesini ihmal etme.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Linear Precision Dark UI stilinde klavye öncelikli bir masaüstü görev/issue çalışma alanı tasarla. Derin karbon zemin (#08090A), 1px ince sınırlar, sol navigasyon, filtre şeridi, durum ikonlu ve monospace ID'li (ENG-204) kompakt liste satırları, sağda satır içi özellik seçicileri ve kbd kısayol rozetleri olsun. Tüm etkileşim durumları (hover, focus, selected, disabled, empty) eksiksiz uygulansın.
```

## Kabul kriterleri
- 1px hairline border ve koyu ton basamakları kusursuz ayrışıyor.
- Liste satırları tek satırda hizalı, temiz ve yüksek taranabilirlikli.
- Kayıt ID'leri ve kısayol rozetleri monospace ile tutarlı.
- Vurgu rengi yalnızca birincil aksiyon ve odak durumunda öne çıkıyor.
- Klavye ve fare etkileşimleri anlık ve tutarlı.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 25 - Node-Based Graph Editor

## Amaç
Bu skill, **Node-Based Graph Editor** stilinde veri akışı, AI ajan zinciri, shader grafiği veya görsel otomasyon akışları tasarlanan masaüstü uygulamalar için düğüm-kablonet çalışma alanı üretmek için kullanılır.

Bu stil HTML oyun alanındaki `Node-Based Graph Editor` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- AI ajan workflow editörleri, LLM zincir oluşturucular (ComfyUI, LangFlow, n8n benzeri).
- Oyun motoru shader/blueprint editörleri, video kompozisyon (Nuke/Blender) veya ETL veri hattı araçları.
- Kullanıcının adımları görsel olarak bağlayıp her düğümün parametrelerini anlık düzenleyeceği durumlarda.
- Dallanma, paralel akış ve veri tipi eşleştirmenin görsel olarak anlaşılması gereken araçlarda.

## Görsel kimlik
- **Atmosfer:** Teknik, mekansal, hassas, mühendislik odaklı ve etkileşimli.
- **Kompozisyon:** Noktalı/ızgaralı sonsuz koyu tuval + üst yüzen yürütme çubuğu + sol düğüm kütüphanesi + sağ seçili düğüm Inspector'ı + sağ altta minimap.
- **Renk:** Koyu nötr tuval (`#0E1117`), düğüm başlıklarında kategori rengi (Trigger, AI Model, Transform, Output), portlarda veri tipi rengi.
- **Köşe:** Düğüm kartlarında 10-12px, port soketlerinde tam daire (`50%`).
- **Gölge:** Seçili düğümde belirgin 2px vurgu halkası + derinlik gölgesi; pasif düğümlerde ince sınır.
- **Tipografi:** Inter (etiketler) + monospace (port tipi, JSON değer, yürütme süresi `142ms`).

## Renk paleti
- `#0D1017` - dot-grid graph canvas
- `#161B26` - node body surface
- `#1F2636` - node header / inspector panel
- `#2E374D` - default border
- `#8B5CF6` - AI / LLM node category
- `#10B981` - trigger / data output port
- `#38BDF8` - string / JSON port
- `#F59E0B` - condition / warning node
- `#EF4444` - error state / broken wire
- `#F1F5F9` - primary text

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, system-ui
- **Teknik / Port / Süre:** JetBrains Mono, Fira Code, monospace
- **Düğüm başlığı:** 12-13px, 700
- **Port etiketi:** 11px, 500
- **Inspector alan başlığı:** 11px, 600, uppercase

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Üst yüzen araç çubuğu: Akış adı, Run / Step / Stop kontrolleri, Zoom (%100), Fit-to-View ve Auto-Layout.
2. Sol düğüm paleti (220px, katlanabilir): aranabilir düğüm kategorileri (Triggers, Models, Logic, Tools).
3. Merkez sonsuz noktalı tuval: düğümler, renkli giriş/çıkış portları ve yumuşak cubic-bezier bağlantılar.
4. Sağ Inspector paneli (280px): seçili düğümün parametre formu, son çıktı önizlemesi ve çalışma süresi.
5. Sağ alt Minimap + yürütme log çekmecesi (alt kenarda açılır).

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Draggable typed Node Card (header + status LED + body)
- Typed Input/Output Port socket (renk kodlu)
- Cubic-bezier SVG wire connection (active/animated flow)
- Floating Run/Zoom/Auto-Layout toolbar
- Searchable Node Palette drawer
- Context-sensitive Node Inspector form
- Canvas Minimap widget
- Group Frame / Subgraph container
- Execution status badge (Idle / Running / Success / Error)
- Quick-Add Node context menu (Shift+A / sağ tık)

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --ne-canvas: #0d1017;
  --ne-grid-dot: rgba(148, 163, 184, 0.16);
  --ne-node-bg: #161b26;
  --ne-node-border: #2e374d;
  --ne-node-selected: #8b5cf6;
  --ne-wire: #64748b;
  --ne-wire-active: #38bdf8;
  --ne-port-data: #10b981;
  --ne-port-ai: #8b5cf6;
  --ne-port-warn: #f59e0b;
  --ne-text: #f1f5f9;
  --ne-muted: #94a3b8;
  --ne-radius: 10px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Düğüm seçildiğinde sağ Inspector anında güncellenmeli; seçili düğüm belirgin outline almalı.
- Uyumsuz port tipleri bağlanmaya çalışıldığında görsel uyarı (kırmızı halka + tooltip) gösterilmeli.
- Akış çalışırken aktif düğümün kenarı ve kabloları akan veri animasyonuyla durum bildirmeli.
- Space + sürükle ile pan, scroll ile zoom, `Fit` ile tüm düğümleri kadraja alma desteklenmeli.
- Düğüm daraltma (collapse) ve gruplama ile karmaşık grafiklerde 'spagetti kablo' önlenmeli.

## Yap
- Giriş portlarını daima solda, çıkış portlarını daima sağda tut (soldan sağa akış).
- Port renklerini veri tiplerine göre standartlaştır ve lejant/tooltip ile açıkla.
- Seçili düğümün tüm parametrelerini tuvali şişirmeden sağ Inspector'da düzenlet.
- Her düğümde yürütme durumu (başarı, hata, süre) göstergesi bulundur.
- Auto-Layout ve Fit-to-View aksiyonlarını her zaman tek tıkla erişilebilir yap.

## Yapma
- Düğüm kartının içine 10+ form alanı doldurup okunmaz hale getirme.
- Arka plan ızgarasını kablolarla yarışacak kadar parlak yapma.
- Yönü belirsiz düz kırık çizgilerle bağlantı karışıklığı yaratma.
- Hata veren düğümü sadece küçük bir log satırında gizleme; tuvalde de işaretle.
- Zoom/pan kontrollerini yalnızca fare tekerleğine mahkum bırakma.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Node-Based Graph Editor stilinde bir AI iş akışı masaüstü editörü tasarla. Noktalı koyu tuval (#0D1017), üstte Run/Zoom/Auto-Layout yüzen çubuğu, solda düğüm paleti, tuvalde renkli portlara sahip ve cubic-bezier SVG kablolarla bağlı 3-4 düğüm, sağda seçili düğümün parametre Inspector'ı ve sağ altta minimap olsun. Port tipleri, yürütme durumu (Running/Success/Error) ve seçim odakları eksiksiz tanımlansın.
```

## Kabul kriterleri
- Soldan sağa giriş/çıkış port düzeni ve bezier bağlantılar net okunuyor.
- Düğüm seçimi ile sağ Inspector paneli senkronize çalışıyor.
- Yürütme durumu (idle, running, success, error) düğüm üzerinde görsel olarak anlaşılıyor.
- Noktalı tuval, yüzen toolbar ve minimap dengeli yerleşmiş.
- Tuvalde taşma ve karmaşa olmadan düğümler okunaklı.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 26 - Timeline & DAW Editor

## Amaç
Bu skill, **Timeline & DAW Editor** stilinde zamana dayalı çok kanallı düzenleme (video, ses, animasyon, performans izi) yapılan profesyonel masaüstü editörleri için hassas, düşük yorgunluklu bir arayüz sistemi üretmek için kullanılır.

Bu stil HTML oyun alanındaki `Timeline & DAW Editor` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Video kurgu (Premiere, DaVinci Resolve), ses miksaj/DAW (Ableton, Logic) veya animasyon araçları.
- Zaman eksenli log, telemetri, performans profili (trace/flame timeline) inceleme yazılımları.
- Playhead sürükleme, klip kesme/hizalama ve kanal bazlı aç/kapa (Mute/Solo) gereken senaryolar.
- Hassas zaman kodu (`00:01:24:12`) ve çoklu katman senkronizasyonu gereken masaüstü uygulamaları.

## Görsel kimlik
- **Atmosfer:** Stüdyo odaklı, hassas, karanlık-nötr, ritmik ve profesyonel.
- **Kompozisyon:** Üstte transport + zaman kodu çubuğu, ortada önizleme/monitör + inspector, altta sol track başlıkları ve sağ zaman çizelgesi.
- **Renk:** Renk sapmasını önleyen nötr koyu gri zemin (`#121316`, `#1A1C21`), kanal türüne göre ayrışan klip renkleri (Video mavi, Ses yeşil, Efekt mor, Playhead turuncu/kırmızı).
- **Köşe:** Kliplerde 4-6px, panellerde 6-8px keskin-teknik köşeler.
- **Gölge:** Minimal; katman ayrımı keskin 1px panel ayırıcılarla sağlanır.
- **Tipografi:** Inter (etiket) + mutlaka monospace `tabular-nums` (zaman kodu, BPM, dB, FPS).

## Renk paleti
- `#121316` - studio dark shell
- `#1A1C21` - panel & track header surface
- `#23262E` - timeline lane & elevated control
- `#2E323D` - crisp panel divider
- `#F59E0B` - playhead & active marker amber
- `#3B82F6` - video clip blue
- `#10B981` - audio waveform green
- `#A855F7` - FX / keyframe lane purple
- `#EF4444` - record arm / mute red
- `#E5E7EB` - primary text

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, system-ui
- **Timecode / Ruler / dB:** JetBrains Mono, Fira Code, monospace (`tabular-nums`)
- **Timecode ekranı:** 18-22px, 700
- **Track başlığı:** 12px, 600
- **Zaman cetveli (ruler):** 10px, 500

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Üst Transport Bar (48px): Play/Pause/Stop/Record/Loop butonları, büyük monospace Timecode ekranı, Snap-to-Grid ve Zoom sürgüsü.
2. Üst çalışma bölgesi (esnek yükseklik): solda medya havuzu, ortada önizleme monitörü/dalga ekranı, sağda seçili klip Inspector'ı.
3. Alt Timeline bölgesi (%45-55 yükseklik): solda sabit track başlıkları (isim, M/S/Lock butonları, ses seviyesi barı), sağda yatay kaydırılabilir zaman cetveli ve çoklu kanallar.
4. Dikey Playhead çizgisi: tüm kanalları kesen net turuncu/kırmızı kılavuz çizgisi.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Transport control cluster (Play, Pause, Stop, Rec, Loop)
- Monospace Timecode & BPM/FPS LED readout
- Track header (Mute `M`, Solo `S`, Lock, Arm `R`, mini fader)
- Time ruler with tick marks and draggable playhead
- Resizable media clip block (waveform / thumbnail preview)
- Keyframe diamond marker lane
- Snap-to-grid & Razor/Select tool toggle
- Horizontal timeline zoom slider
- VU / Peak level meter bar
- Clip Inspector (Start, Duration, Gain/Opacity)

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --daw-bg: #121316;
  --daw-panel: #1a1c21;
  --daw-lane: #16181d;
  --daw-border: #2e323d;
  --daw-playhead: #f59e0b;
  --daw-clip-video: #2563eb;
  --daw-clip-audio: #059669;
  --daw-clip-fx: #7c3aed;
  --daw-mute: #ef4444;
  --daw-solo: #eab308;
  --daw-text: #e5e7eb;
  --daw-muted: #9ca3af;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- `Space` tuşu Play/Pause, `J/K/L` ileri-geri sarma, `S` klip bölme gibi endüstri standardı kısayollar desteklenmeli.
- Mute (`M`) aktif olduğunda ilgili kanaldaki klipler soluklaşmalı; Solo (`S`) aktifken diğer kanallar pasif görünmeli.
- Playhead sürüklenirken Timecode ekranı titremeden (`tabular-nums`) canlı güncellenmeli.
- Seçili klip belirgin parlak çerçeve (2px beyaz/amber) almalı ve Inspector'da özellikleri açılmalı.
- Timeline yatay kaydırılırken sol track başlıkları sabit (sticky) kalmalı.

## Yap
- Zaman kodu ve ölçümlerde daima `tabular-nums` monospace kullan; rakamlar oynarken metin kaymasın.
- Arka planı nötr koyu tut ki renkli klipler ve video önizlemesi doğru algılansın.
- Playhead çizgisini tüm kanalların üzerinde yüksek kontrastla göster.
- Track başlıklarındaki M/S/R butonlarını net renk + harf ile kodla.
- Snap-to-Grid ve Zoom kontrollerini timeline'ın hemen üstünde tut.

## Yapma
- Kliplerde aşırı yuvarlatılmış balon köşeler kullanma (kesim noktası belirsizleşir).
- Arka planda dikkat dağıtan parlak gradient veya cam efekti kullanma.
- Track başlıklarıyla zaman kanallarının dikey hizasını kaybetme.
- Küçük butonları tıklanamaz 14px boyutlara sıkıştırma.
- Sadece renkle Mute/Solo ayrımı yapma; harf etiketi (M/S) mutlaka olsun.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Timeline & DAW Editor stilinde çok kanallı bir medya/ses zaman çizelgesi masaüstü arayüzü tasarla. Üstte Play/Pause/Rec/Loop transport çubuğu ve monospace Timecode ekranı, ortada önizleme + seçili klip Inspector'ı, altta sabit sol track başlıkları (M/S/Lock + seviye sürgüsü) ve sağda zaman cetveli, dikey playhead ve renk kodlu video/ses/FX klipleri olsun. Tüm durumlar (active, muted, solo, selected, disabled) eksiksiz tanımlansın.
```

## Kabul kriterleri
- Transport bar, monospace Timecode ve Playhead net ve hizalı.
- Track başlıkları ile zaman kanalları birebir satır hizasında.
- Mute/Solo ve klip seçimi görsel olarak anında anlaşılıyor.
- Klip türleri tutarlı renk + etiketle ayrışıyor.
- Nötr koyu stüdyo paleti uzun çalışmada göz yormuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 27 - Infinite Canvas + Inspector

## Amaç
Bu skill, **Infinite Canvas + Inspector** stilinde ortadaki yaratıcı tuvali merkeze alan, solda hiyerarşik katman/nesne ağacı ve sağda seçili öğenin geometrik/stil özelliklerini düzenleyen profesyonel tasarım ve diyagram araçları üretmek için kullanılır.

Bu stil HTML oyun alanındaki `Infinite Canvas + Inspector` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Vektör tasarım araçları, UI/UX wireframe editörleri, diyagram ve akış çizim uygulamaları (Figma, Miro, Excalidraw).
- Harita, kat planı, 3D sahne düzenleyici veya görsel rapor/sunum tasarım yazılımları.
- Kullanıcının tuvalde nesne seçip sağ panelden X/Y/W/H, dolgu, kenarlık ve katman sırasını değiştireceği uygulamalar.
- Tuval alanının maksimumda tutulup araçların kompakt panellere yerleştiği senaryolarda.

## Görsel kimlik
- **Atmosfer:** Temiz, hassas, araç odaklı, dengeli ve yaratıcı.
- **Kompozisyon:** Üst ince araç şeridi (44px) + Sol Katman Ağacı (240px) + Merkez Tuval (cetvel + seçim kutusu) + Sağ Properties Inspector (260px).
- **Renk:** İçeriği bozmayan nötr gri-koyu veya açık stüdyo kabuğu, canlı seçim mavisi (`#0D99FF`) bounding box ve tutamaçlar.
- **Köşe:** Panel girdilerinde 6px, yüzen araç çubuğunda 12px, tuval seçim tutamaçlarında keskin 2px kare.
- **Gölge:** Yalnızca tuvaldeki artboard ve yüzen araç çubuğunda yumuşak derinlik gölgesi.
- **Tipografi:** Inter (11-12px kompakt panel etiketleri) + koordinat/boyut girdilerinde `tabular-nums`.

## Renk paleti
- `#1E1E1E` - canvas backdrop (dark) / `#E5E7EB` (light)
- `#2C2C2C` - inspector & layers panel surface
- `#383838` - input & hover fill
- `#444444` - hairline panel border
- `#0D99FF` - selection bounding box & primary accent
- `#A259FF` - component / instance highlight
- `#FFFFFF` - primary text
- `#B3B3B3` - muted label
- `#F24822` - smart guide / snap line

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, system-ui
- **Sayısal girdiler (X/Y/W/H):** Inter veya monospace, `tabular-nums`
- **Panel bölüm başlığı:** 11px, 700
- **Alan etiketi / katman adı:** 12px, 500
- **Koordinat / Zoom rozeti:** 11px, 600

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Üst şerit (44px): dosya adı, araç seçici (Select `V`, Frame `F`, Shape `R`, Text `T`, Hand `H`), Zoom yüzdesi ve Share/Export CTA.
2. Sol Katman Paneli (230-250px): Sayfalar bölümü + iç içe katman ağacı (görünürlük gözü ve kilit ikonu).
3. Merkez Sonsuz Tuval: üst/sol cetveller, ortada artboard/çalışma yüzeyi, seçili nesne etrafında mavi bounding box ve 8 boyutlandırma tutamacı.
4. Sağ Properties Inspector (250-270px): Alignment bar, Position/Size (X, Y, W, H, Rotation), Fill (renk örneği + HEX + Opacity), Stroke, Effects ve Export.
5. Alt orta yüzen mini araç çubuğu (opsiyonel hızlı mod değiştirici).

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Tool palette bar with shortcut tooltips (`V`, `F`, `R`, `T`)
- Nested Layer Tree item (expand, eye toggle, lock toggle)
- Canvas selection bounding box with 8 resize handles
- Scrubbable numeric input (`X`, `Y`, `W`, `H`, `°`)
- Color swatch + HEX + Opacity compact row
- Alignment 6-button icon strip
- Collapsible Inspector section accordion
- Zoom & Snap-to-Grid dropdown
- Multi-selection mixed-value state (`Mixed`)
- Floating contextual action bar

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --ci-backdrop: #1e1e1e;
  --ci-panel: #2c2c2c;
  --ci-input: #383838;
  --ci-border: #3f3f46;
  --ci-text: #ffffff;
  --ci-muted: #a1a1aa;
  --ci-select: #0d99ff;
  --ci-guide: #f24822;
  --ci-component: #a259ff;
  --ci-radius: 6px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Tuvalde bir nesneye tıklandığında sol Katman Ağacı'nda ilgili satır vurgulanmalı ve sağ Inspector o nesnenin özelliklerini yüklemeli.
- Hiçbir nesne seçili değilken sağ Inspector sayfa/tuval arka plan ayarlarını göstermeli (boş bırakma).
- Sayısal etiketlerin (`X`, `W`) üzerinde yatay sürükleme (scrub) ile değer değiştirilebilmeli.
- Araç kısayolları (`V`, `R`, `T`, `H`, `Ctrl/Cmd + Z`) anında aktif aracı değiştirmeli.
- Paneller klavye kısayoluyla (`Ctrl/Cmd + \`) gizlenip tam ekran tuval moduna geçilebilmeli.

## Yap
- Tuval alanına pencerenin en az %60-65'ini ayır.
- Inspector girdilerini 2 sütunlu kompakt satırlar (`X | Y`, `W | H`) halinde grupla.
- Seçim çerçevesi ve akıllı hizalama kılavuzlarını (smart guides) net ve kontrastlı yap.
- Katman ağacında görünürlük ve kilit ikonlarını hover/aktif durumda göster.
- Araç ikonlarının hepsinde kısayol içeren tooltip kullan.

## Yapma
- Sağ ve sol panelleri gereksiz padding ile genişletip tuvali daraltma.
- Kabuk arayüzünü parlak renklerle boyayıp kullanıcının kendi tasarımının renk algısını bozma.
- Seçim yokken Inspector'ı kırık veya bomboş bırakma.
- Kısayolsuz karmaşık alt menülere temel araçları saklama.
- Çoklu seçimde farklı değerleri sıfırlama; `Mixed` durumunu göster.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Infinite Canvas + Inspector stilinde Figma benzeri bir masaüstü tasarım aracı arayüzü tasarla. Üstte araç paleti (Select V, Frame F, Rect R, Text T) ve Zoom/Export, solda iç içe katman ağacı (göz/kilit ikonlu), ortada cetvelli tuval ve mavi bounding-box'lı seçili kart, sağda X/Y/W/H, Fill (renk+HEX+opacity), Stroke ve Alignment kontrollerini içeren kompakt Properties Inspector olsun.
```

## Kabul kriterleri
- Tuval alanı baskın; sol katmanlar ve sağ Inspector dengeli ve kompakt.
- Tuval seçimi, katman ağacı ve sağ Inspector birbiriyle tutarlı bağlı.
- X/Y/W/H ve renk kontrolleri `tabular-nums` ve kompakt satırlarda düzenli.
- Kabuk rengi nötr; seçim mavisi ve hizalama kılavuzları net.
- Araçlar kısayol ipuçları ve aktif durum göstergesiyle çalışıyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 28 - Master-Detail 3-Pane UI

## Amaç
Bu skill, **Master-Detail 3-Pane UI** stilinde yüzlerce öğe arasında bağlam kaybetmeden hızla gezinmeyi, filtrelemeyi ve seçili öğeyi sağda anında okuyup işlem yapmayı sağlayan üç sütunlu masaüstü arayüzleri üretmek için kullanılır.

Bu stil HTML oyun alanındaki `Master-Detail 3-Pane UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- E-posta istemcileri (Apple Mail, Thunderbird, Spark), destek bileti/gelen kutusu uygulamaları.
- Not, markdown bilgi tabanı, RSS/makale okuyucu ve yerel doküman arşiv yöneticileri.
- Kullanıcının listedeki öğeler arasında ok tuşlarıyla hızla geçiş yapıp içeriği incelediği akışlar.
- Klasör/etiket hiyerarşisi + öğe akışı + detay aksiyonlarının aynı ekranda yaşadığı masaüstü yazılımları.

## Görsel kimlik
- **Atmosfer:** Düzenli, okunaklı, hızlı taranabilir, sakin ve tanıdık.
- **Kompozisyon:** 3 dikey sütun: Sol Klasör/Filtre Ağacı (200px) | Orta Liste Sütunu (300-340px) | Sağ Detay/Okuma Alanı (esnek).
- **Renk:** Hafif ton farkıyla ayrılmış 3 sütun (en koyu/hafif tint solda, en temiz okuma zemini sağda), okunmamış öğe için net mavi nokta.
- **Köşe:** Liste öğelerinde 8px, etiket ve rozetlerde 6px veya pill.
- **Gölge:** Minimum; sütunlar 1px temiz dikey ayırıcılar ve yeniden boyutlandırılabilir splitter ile ayrılır.
- **Tipografi:** Net okunaklı sans-serif; okunmamış satırlarda 700 bold, okunmuşlarda 500 regular ayrımı.

## Renk paleti
- `#F8FAFC` - left folder rail surface
- `#FFFFFF` - middle list & right detail canvas
- `#F1F5F9` - hover / secondary fill
- `#EFF6FF` - selected list item surface
- `#E2E8F0` - 1px column divider
- `#0F172A` - primary text
- `#64748B` - snippet & timestamp muted text
- `#2563EB` - unread dot & primary accent
- `#F59E0B` - star / pinned amber

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana font:** Inter, Segoe UI, -apple-system, system-ui
- **Detay başlığı:** 20-22px, 700
- **Liste öğesi başlığı:** 13px, 600-700 (okunmamışsa bold)
- **Liste önizleme özeti (2 satır):** 12px, 400, muted
- **Zaman damgası / sayaç:** 11px, 600, `tabular-nums`

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Sütun 1 - Kaynak/Klasör Ağacı (190-220px): ana CTA (Yeni İleti/Not), klasörler (Gelen, Yıldızlı, Taslak, Arşiv) ve okunmamış sayaç rozetleri.
2. Sütun 2 - Liste Akışı (300-350px): üstte anlık arama + filtre (Tümü/Okunmamış), altında kaydırılabilir öğe kartları (gönderen/başlık, saat, 2 satır özet, durum rozeti).
3. Sütun 3 - Detay Paneli (kalan alan): üstte sabit aksiyon çubuğu (Yanıtla, Arşivle, Sil, Etiketle), altında tam içerik, ekler ve hızlı yanıt/düzenleme kutusu.
4. Sütunlar arasında sürüklenebilir 1px splitter.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Folder tree row with unread count badge
- Scannable list item (unread dot, title, timestamp, 2-line preview, star)
- List search + quick filter segmented toggle (All / Unread)
- Sticky detail action toolbar
- Attachment chip with file size & download action
- Quick reply / inline edit composer
- Multi-select bulk action bar
- Empty detail placeholder ('Select an item to preview')
- Resizable column splitter
- Archive / Delete undo toast

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --md-rail: #f8fafc;
  --md-surface: #ffffff;
  --md-hover: #f1f5f9;
  --md-selected: #eff6ff;
  --md-border: #e2e8f0;
  --md-text: #0f172a;
  --md-muted: #64748b;
  --md-accent: #2563eb;
  --md-star: #f59e0b;
  --md-radius: 8px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Orta listede yukarı/aşağı ok tuşlarıyla gezinirken sağ detay paneli anında güncellenmeli.
- Liste öğesi tıklandığında okunmamış noktası kalkmalı ve sol klasör sayacı güncellenmeli.
- Arama kutusuna yazıldığında orta liste anlık filtrelenmeli; sonuç yoksa temiz boş durum + 'Filtreyi Temizle' sunulmalı.
- 1024px-1280px ekranlarda sol klasör sütunu daraltılabilmeli (ikon modu veya çekmece).
- Silme/arşivleme sonrası bir sonraki öğe otomatik seçilmeli ve alt köşede Geri Al (Undo) toast'ı çıkmalı.

## Yap
- 3 sütunun bağımsız dikey scroll'a sahip olmasını sağla.
- Okunmamış ve seçili öğe durumlarını hem renk hem kalınlık/nokta ile net ayır.
- Detay aksiyon çubuğunu içerik kayarken üstte sabit (sticky) tut.
- Liste öğelerinde metin taşmasını 1 satır başlık + 2 satır özet (`line-clamp`) ile sınırla.
- Klavye kısayollarını (`J/K`, `E` arşiv, `#` sil) destekle.

## Yapma
- Tüm sayfayı tek bir genel scrollbar ile kaydırıp sol ve orta sütunu kaybetme.
- Liste sütununa 6-7 satırlık uzun paragraflar koyup taranabilirliği bozma.
- Detay alanı boşken beyaz boş ekran bırakma; yönlendirici empty state göster.
- Sütunlar arasında aşırı kalın gölgeli kart çerçeveleri kullanma.
- Yıkıcı 'Sil' aksiyonunu onay veya Undo olmadan sessizce çalıştırma.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Master-Detail 3-Pane UI stilinde bir masaüstü e-posta/not istemcisi tasarla. Sol sütunda yeni kayıt CTA'sı ve sayaçlı klasör ağacı, orta sütunda arama + Tümü/Okunmamış filtresi ve 2 satır özetli taranabilir liste, sağ sütunda sabit aksiyon çubuğu, tam içerik önizlemesi, dosya ekleri ve hızlı yanıt kutusu olsun. 3 sütun bağımsız scroll, okunmamış/seçili durumları ve boş durum eksiksiz çalışsın.
```

## Kabul kriterleri
- 3 sütun (Klasör | Liste | Detay) bağımsız scroll ile temiz hizalanıyor.
- Okunmamış, seçili ve yıldızlı öğe durumları ilk bakışta ayrışıyor.
- Detay üst aksiyon çubuğu sabit ve erişilebilir.
- Liste filtreleme ve öğe seçimi anında detay panelini güncelliyor.
- Dar ekranlarda sol sütun katlanabiliyor, yatay taşma oluşmuyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 29 - Dense Telemetry Terminal

## Amaç
Bu skill, **Dense Telemetry Terminal** stilinde saniyeler içinde onlarca canlı metriği, fiyat/performans akışını, anomali uyarılarını ve yoğun sayısal tabloları sıfır süsleme ile okutan yüksek yoğunluklu masaüstü izleme terminalleri üretmek için kullanılır.

Bu stil HTML oyun alanındaki `Dense Telemetry Terminal` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Finans/borsa terminalleri, algoritmik işlem panelleri, kripto/piyasa izleme araçları.
- Sunucu, GPU kümesi, ağ (NOC), IoT sensör ve gerçek zamanlı telemetri kontrol merkezleri.
- Veri yoğunluğunun boşluktan daha önemli olduğu uzman (power-user) ekranlarında.
- Anlık artı/eksi değişimlerin, gecikme (latency) ve eşik ihlallerinin sürekli izlendiği panellerde.

## Görsel kimlik
- **Atmosfer:** Kritik, yüksek yoğunluklu, keskin, anlık ve sıfır-gürültülü.
- **Kompozisyon:** Üstte canlı ticker/durum şeridi, gövdede 1px çizgilerle bölünmüş çoklu sıkı paneller (tablo + canlı grafik + log/alarm akışı).
- **Renk:** Derin siyah-lacivert zemin (`#05070B`), parlak amber başlık/etiket (`#F59E0B`), yeşil artış (`#10B981`), kırmızı düşüş/alarm (`#EF4444`), buz beyazı veri.
- **Köşe:** Keskin `0px-2px` köşeler (piksel israfı yok).
- **Gölge:** Sıfır gölge; yalnızca 1px keskin panel çerçeveleri.
- **Tipografi:** Tamamına yakınında monospace (`JetBrains Mono`, `IBM Plex Mono`, `tabular-nums`), kompakt 11-13px ölçek.

## Renk paleti
- `#05070B` - terminal black canvas
- `#0B1018` - panel surface
- `#121A26` - header / active row fill
- `#1E293B` - 1px crisp grid divider
- `#E2E8F0` - primary data text
- `#64748B` - column header / muted
- `#F59E0B` - terminal amber highlight
- `#10B981` - positive tick / healthy green
- `#EF4444` - negative tick / critical alert red
- `#38BDF8` - info / live stream cyan

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana veri fontu:** JetBrains Mono, IBM Plex Mono, Consolas, monospace
- **UI etiket fontu:** Inter, monospace
- **Panel başlığı:** 11px, 700, uppercase, `0.06em` tracking
- **Tablo hücresi / metrik:** 12px, 500, `tabular-nums`
- **Büyük KPI / Fiyat:** 20-24px, 700, `tabular-nums`

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Üst Ticker / Bağlantı Şeridi (32px): canlı akış durumu (`LIVE 12ms`), global saat (UTC), hızlı sembol/node arama ve alarm sayacı.
2. Çoklu panel matrisi (4px veya 1px gap): üstte 4-6 kompakt metrik bandı + sparkline.
3. Orta sol (%65): yüksek yoğunluklu sıralanabilir canlı veri tablosu (sabit başlık, sağa hizalı sayılar, satır içi mini bar/sparkline).
4. Orta sağ (%35): derinlik/dağılım grafiği + seçili öğenin detay dökümü.
5. Alt şerit: gerçek zamanlı olay/alarm akışı (severity filtresi + pause stream butonu).

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Live status ticker bar (`LIVE` dot + latency ms)
- Ultra-compact sortable telemetry table (28-32px row height)
- Inline sparkline & delta cell (`+2.41%` / `-0.84%`)
- Threshold alert feed row (INFO / WARN / CRIT)
- Command/Symbol quick jump input (`/`) 
- Stream Pause / Resume & Refresh Rate selector (1s/5s/Live)
- Segmented timeframe switcher (`1M`, `5M`, `1H`, `1D`)
- Compact key-value diagnostics block
- Horizontal utilization bar (CPU/MEM/GPU)
- Disconnected / Stale-data warning banner

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --tt-bg: #05070b;
  --tt-panel: #0b1018;
  --tt-header: #121a26;
  --tt-border: #1e293b;
  --tt-text: #e2e8f0;
  --tt-muted: #64748b;
  --tt-amber: #f59e0b;
  --tt-up: #10b981;
  --tt-down: #ef4444;
  --tt-cyan: #38bdf8;
  --tt-radius: 2px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Canlı veri güncellenirken satırda kısa süreli (300ms) hafif yeşil/kırmızı flash ile değişim yönü belirtilmeli.
- Kullanıcı satır okurken kaymayı önlemek için tek tıkla 'Pause Stream' özelliği olmalı.
- Sayısal tüm sütunlar sağa hizalı, metin sütunları sola hizalı olmalı.
- Veri akışı kesilirse üst şeritte anında 'STALE / RECONNECTING' uyarısı görünmeli; eski veri sessizce canlı gibi durmamalı.
- Klavye ile `/` basıldığında sembol/sunucu arama kutusuna odaklanmalı.

## Yap
- Tüm sayılarda `font-variant-numeric: tabular-nums` ve sağa hizalama kullan.
- Artış/düşüş ve uyarı renklerini mutlaka `+`/`-` işareti veya `CRIT`/`WARN` metniyle destekle.
- Panel başlıklarını tek satırda (28-32px) tutup veriye maksimum alan aç.
- Canlı bağlantı durumunu ve son güncelleme zamanını sürekli görünür tut.
- Yüksek kontrastı koru; koyu zeminde silik gri sayılar kullanma.

## Yapma
- Büyük 24px padding'li dekoratif kartlarla ekranın yarısını boş bırakma.
- Yavaş animasyonlu grafik geçişleriyle gerçek zamanlı veriyi geciktirme.
- Veri akışı koptuğunda sessizce eski rakamları göstermeye devam etme.
- Sadece yeşil/kırmızı renkle yön belirtme (renk körlüğü için işaret/ikon ekle).
- Neon cyberpunk süslemelerle okunabilirliği bozma.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Dense Telemetry Terminal stilinde Bloomberg/Grafana benzeri yüksek yoğunluklu bir izleme masaüstü ekranı tasarla. Derin koyu zemin (#05070B), 1px keskin panel sınırları, üstte canlı akış ticker + Pause Stream + zaman aralığı seçici, sağa hizalı monospace tabular-nums veri tablosu, satır içi sparkline ve değişim yüzdeleri, sağda kaynak kullanım barları ve altta filtrelenebilir WARN/CRIT alarm akışı olsun.
```

## Kabul kriterleri
- Tüm sayısal veriler monospace, `tabular-nums` ve sağa hizalı.
- Yüksek bilgi yoğunluğuna rağmen 1px çerçevelerle düzen bozulmuyor.
- Artış/düşüş ve alarm seviyeleri hem renk hem işaret/metinle kodlanmış.
- Pause Stream ve Stale/Disconnected durumları düşünülmüş.
- Sıfır gereksiz süsleme; yüksek kontrastlı ve anlık taranabilir.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 30 - Tactile Hardware UI

## Amaç
Bu skill, **Tactile Hardware UI** stilinde Braun ve Teenage Engineering endüstriyel tasarım geleneğinden esinlenen, fiziksel cihaz hissi veren, karakterli ve dokunsal masaüstü araçları üretmek için kullanılır. Hedef; yazılıma gerçek bir donanım konsolu hassasiyeti ve unutulmaz bir kimlik kazandırmaktır.

Bu stil HTML oyun alanındaki `Tactile Hardware UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Ses sentezi, MIDI/donanım kontrol paneli, kamera/ışık/mikrofon yönetim araçları.
- Bağımsız (indie) geliştirici araçları, zamanlayıcı, hesap makinesi, renk/font yardımcıları.
- Sıradan SaaS görüntüsünden tamamen ayrışan, imza niteliğinde bir ürün kimliği hedefleniyorsa.
- Fiziksel anahtar, döner düğme (knob), LED gösterge ve kademeli seçicilerin doğal oturduğu kontrollerde.

## Görsel kimlik
- **Atmosfer:** Endüstriyel, dokunsal, mat, hassas, oyunbaz ama ciddi mühendislik.
- **Kompozisyon:** Delikli hoparlör/havalandırma ızgarası detayları, gömülü LCD/OLED mini ekran bloğu, ızgara hizalı fiziksel tuş takımı ve döner knob'lar.
- **Renk:** Mat sıcak açık gri kasa (`#E6E5E0`) veya anodize koyu grafit (`#1C1D1F`), siyah/beyaz keskin etiketler, tek imza güvenlik turuncusu (`#FF5500`) + durum LED yeşili.
- **Köşe:** Kasa 12-16px, tuşlarda 6-8px, döner knob ve LED'lerde tam daire (`50%`).
- **Gölge:** Fiziksel derinlik: tuş altında kısa sert kabartma gölgesi (`0 3px 0 #b8b6ae`), basılı durumda `translateY(2px)` ve gölge küçülmesi.
- **Tipografi:** Keskin teknik grotesk (Space Grotesk / Inter) + LCD/etiketlerde monospace (`IBM Plex Mono`, uppercase mikro-etiketler).

## Renk paleti
- `#E6E5E0` - matte warm aluminum chassis
- `#D6D4CC` - recessed deck / border
- `#F4F3EF` - physical keycap surface
- `#1A1B1E` - OLED screen & deep ink
- `#FF5500` - safety orange primary actuator
- `#22C55E` - hardware LED active green
- `#EAB308` - standby LED amber
- `#EF4444` - peak / power red
- `#52525B` - silkscreen technical label

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana / Etiket fontu:** Space Grotesk, Inter, Helvetica Neue
- **OLED / Değer fontu:** JetBrains Mono, IBM Plex Mono, monospace (`tabular-nums`)
- **Silkscreen mikro-etiket:** 9-10px, 700, uppercase, `0.08em` tracking
- **OLED ana okuma:** 20-26px, 700
- **Tuş etiketi:** 11-12px, 700

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Cihaz kasası çerçevesi: üstte model kodu (`OP-UI // REV 02`), güç LED'i ve mod seçici.
2. Gömülü yüksek kontrastlı OLED bilgi ekranı: aktif parametre, dalga/grafik ve sayısal değer.
3. Kontrol güvertesi (control deck): 4 sütunlu hizalı döner knob'lar veya kademeli sürgüler.
4. Fiziksel tuş matrisi: basılabilir tuş başlıkları (keycaps) + güvenlik turuncusu ana yürütme tuşu.
5. Alt teknik şerit: port/bağlantı durumu ve kısayol baskı etiketleri.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Recessed OLED display screen
- Physical keycap button (3D bottom bevel + press travel)
- Rotary knob control with indicator notch
- Tactile notched slider / fader
- Hardware toggle switch with LED dot
- Segmented mechanical mode selector
- Silkscreen micro-label & grid divider
- LED level / status meter strip
- Safety-orange primary trigger key
- Compact hardware readout badge

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --hw-chassis: #e6e5e0;
  --hw-recess: #d6d4cc;
  --hw-key: #f4f3ef;
  --hw-key-shadow: #b5b3aa;
  --hw-oled: #141518;
  --hw-oled-text: #f8fafc;
  --hw-ink: #1a1b1e;
  --hw-label: #52525b;
  --hw-orange: #ff5500;
  --hw-led-on: #22c55e;
  --hw-radius: 10px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Her tuş basıldığında fiziksel çökme (`translateY(2px)`) ve alt gölgenin kısalmasıyla gerçek mekanik tepki vermeli.
- Knob veya fader değiştiğinde gömülü OLED ekran anında ilgili parametreyi ve değeri göstermeli.
- Aktif mod tuşlarının üstündeki minik LED noktası yanmalı (renk + parlaklık + metin durumu).
- Klavye kısayolları tuş başlıklarının köşesinde silkscreen baskı gibi gösterilebilir.
- Odak halkası yüksek kontrastlı siyah veya güvenlik turuncusu çerçeve ile net görünmeli.

## Yap
- Tüm tuş, knob ve etiketleri katı bir donanım ızgarasına hizala.
- Güvenlik turuncusunu yalnızca 1-2 kritik tetikleyici (Play, Record, Apply) için kullan.
- Gömülü OLED ekran ile mat kasa arasında net görsel kontrast oluştur.
- Teknik etiketleri kısa, net ve tutarlı tut (`GAIN`, `FREQ`, `MODE`).
- Mekanik basma geri bildirimini hızlı (`60-90ms`) yap.

## Yapma
- Eski tarz parlak deri/ahşap skeuomorphism dokuları kullanma; mat modern endüstriyel kal.
- Uzun metinli CRUD formlarını veya 20 sütunlu tabloları donanım kasasına zorla sığdırma.
- Gerçekçi olmayan rastgele gölge yönleri karıştırma.
- Turuncu rengi her arka plana döküp vurguyu öldürme.
- Etiketleri okunmayacak kadar küçük (8px altı) yapma.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Tactile Hardware UI (Teenage Engineering / Braun) stilinde bir masaüstü ses/parametre kontrol konsolu tasarla. Mat sıcak gri alüminyum kasa (#E6E5E0), üstte model kodu ve LED göstergesi, gömülü koyu OLED bilgi ekranı, 3D basılma hissili fiziksel keycap butonlar, güvenlik turuncusu (#FF5500) ana aksiyon tuşu, kademeli fader/slider ve silkscreen teknik etiketler olsun. Tüm aktif/basılı/odak/devre dışı durumları eksiksiz uygulansın.
```

## Kabul kriterleri
- Mat endüstriyel kasa + gömülü OLED ekran kontrastı net ve özgün.
- Fiziksel tuşlar basıldığında gerçekçi mekanik çökme geri bildirimi veriyor.
- Güvenlik turuncusu ve LED göstergeleri kontrollü ve anlamlı kullanılmış.
- Tüm kontroller sıkı bir endüstriyel ızgaraya hizalı.
- Teknik etiketler okunaklı ve erişilebilir.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 31 - E-Ink Paper Focus UI

## Amaç
Bu skill, **E-Ink Paper Focus UI** stilinde göz yorgunluğunu en aza indiren, sıfır gradient ve sıfır dikkat dağıtan hareket içeren, kağıt-mürekkep netliğinde okuma, yazma ve derin çalışma masaüstü uygulamaları üretmek için kullanılır.

Bu stil HTML oyun alanındaki `E-Ink Paper Focus UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Uzun süreli yazarlık (kitap, makale, senaryo), günlük ve markdown odak editörleri.
- PDF/e-kitap okuyucular, akademik makale inceleme ve not alma araçları.
- Derin çalışma (deep work) zamanlayıcıları, sade görev listeleri ve dijital detoks araçları.
- Kullanıcının renkli bildirimler ve animasyonlar olmadan yalnızca içeriğe odaklanması istendiğinde.

## Görsel kimlik
- **Atmosfer:** Sakin, monokrom, analog kağıt hissi, yavaş-teknoloji ve sıfır gürültü.
- **Kompozisyon:** Merkezde ideal okuma genişliğinde (640-740px) tek sütun sayfa, kenarlarda gizlenebilir ince mürekkep çizgili araçlar.
- **Renk:** Yalnızca sıcak kağıt beyazı (`#FDFBF7`), mürekkep siyahı (`#1A1A1A`) ve iki gri tonu; renkli vurgu yok (gerekirse yalnızca tek soluk kurşun/sepya alt çizgi).
- **Köşe:** Keskin `0px-4px` köşeler.
- **Gölge:** Sıfır gölge; her sınır 1px veya 1.5px mürekkep çizgisiyle tanımlanır.
- **Tipografi:** Okuma için yüksek kaliteli serif (Newsreader, Literata, Charter, Georgia), UI kontrolleri için temiz mono veya sans.

## Renk paleti
- `#FDFBF7` - warm e-ink paper background
- `#F5F1E8` - subtle pressed / secondary paper
- `#1A1A1A` - deep carbon ink
- `#4A4A46` - secondary graphite ink
- `#8A877F` - muted pencil metadata
- `#1A1A1A` - 1.5px active border
- `#D8D3C8` - hairline divider

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Okuma / İçerik fontu:** Literata, Newsreader, Georgia, serif
- **Kontrol / İstatistik fontu:** IBM Plex Mono, Inter, sans-serif
- **Belge başlığı:** 28-34px, 700, satır aralığı `1.2`
- **Gövde metni:** 16-18px, 400, satır aralığı `1.75`
- **Alt bilgi / Sayfa numarası:** 11-12px, 500, `tabular-nums`

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Minimal üst şerit: belge adı, bölüm seçici ve tek tıkla 'Focus Mode' (üst şeridi gizle).
2. Merkez kağıt sütunu (`max-width: 720px`): geniş yan boşluklar, rahat okuma ölçüsü.
3. İsteğe bağlı katlanabilir kenar notu (margin note) veya içindekiler (TOC) paneli.
4. Alt ince durum çizgisi: kelime sayısı, okuma süresi, sayfa ilerlemesi (`Page 14 / 42`).

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Distraction-free centered paper editor
- Ink-bordered sharp button (inverted black/white on active)
- Minimalist TOC / chapter index list
- Typography comfort bar (font size, line height, margin)
- Underline-only text input
- Crisp monochrome checkbox & radio
- Page / reading progress hairline bar
- Highlight / margin annotation block (sol dikey çizgi)
- Instant monochrome modal dialog
- Focus-mode toggle pill

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --eink-paper: #fdfbf7;
  --eink-paper-alt: #f4f0e6;
  --eink-ink: #1a1a1a;
  --eink-graphite: #4a4a46;
  --eink-muted: #78756d;
  --eink-rule: #d8d3c8;
  --eink-radius: 2px;
  --eink-measure: 70ch;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Geçişler E-Ink doğasına uygun olarak anlık (0ms veya 60ms) olmalı; blur, bounce, parallax kesinlikle kullanma.
- Seçili veya aktif kontrol ters kontrastla (mürekkep siyahı zemin + kağıt beyazı metin) anında belli olmalı.
- Hata veya uyarılar parlak kırmızı yerine kalın siyah çerçeve + ikon + net metinle (veya tek koyu bordo tonla) verilmeli.
- Yazı boyutu ve satır aralığı kullanıcının rahatlığı için tek tıkla ayarlanabilmeli.
- Klavye odak halkası keskin 2px siyah kesikli/düz çizgiyle görünür olmalı.

## Yap
- Metin kontrastını WCAG AAA (7:1+) seviyesinde tut.
- Satır genişliğini 60-75 karakter ile sınırla ve cömert satır aralığı (`1.65-1.8`) ver.
- Ters kontrast (siyah zemin / beyaz yazı) ile aktif sekme ve birincil butonu vurgula.
- Tüm animasyonları ve görsel gürültüyü sıfıra indir.
- Kelime sayacı ve ilerleme bilgisini sakin bir alt şeritte tut.

## Yapma
- Renkli gradient, blur gölge, cam efekti veya titreşen bildirim rozeti ekleme.
- Düşük kontrastlı açık gri gövde metni kullanma.
- Ekranı 4-5 farklı widget paneliyle bölüp odak akışını kırma.
- Yavaş fade-in / slide animasyonları ekleme.
- Saf `#FFFFFF` + `#000000` yerine sıcak kağıt tonunu (`#FDFBF7`) unutma.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
E-Ink Paper Focus UI stilinde dikkat dağıtmayan bir okuma ve yazma masaüstü uygulaması tasarla. Sıcak kağıt zemini (#FDFBF7), mürekkep siyahı (#1A1A1A) yüksek kontrast, sıfır gölge ve sıfır gradient, merkezde 70ch okuma/yazma alanı, katlanabilir içindekiler listesi, ters kontrastlı (siyah/beyaz) keskin butonlar, yazı boyutu/satır aralığı kontrolleri ve alt kelime/sayfa ilerleme çubuğu olsun.
```

## Kabul kriterleri
- Sıfır gradient, sıfır blur gölge ve anlık (efektsiz) geçişler korunmuş.
- Okuma genişliği, satır aralığı ve WCAG AAA seviyesinde kontrast mükemmel.
- Aktif/seçili durumlar ters mürekkep kontrastıyla net anlaşılıyor.
- Arayüz uzun okuma ve yazmada göz yormuyor.
- Klavye odağı ve boş/hata durumları aynı monokrom dille çözülmüş.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 32 - Technical Blueprint CAD UI

## Amaç
Bu skill, **Technical Blueprint CAD UI** stilinde mühendislik çizim paftası hassasiyeti taşıyan, koordinat/ölçü notasyonları, ince teknik çizgiler ve yüksek okunaklı teknik diyagram düzeniyle çalışan masaüstü mühendislik uygulamaları üretmek için kullanılır.

Bu stil HTML oyun alanındaki `Technical Blueprint CAD UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- CAD, PCB devre tasarımı, mimari çizim, 3D yazıcı dilimleyici (slicer) ve simülasyon yazılımları.
- Robotik, drone telemetrisi, donanım şeması ve endüstriyel konfigüratör araçları.
- Ölçü, tolerans, koordinat (`X: 124.50mm`) ve teknik katman görünürlüğünün merkezde olduğu ekranlar.
- Mühendislik kimliğini güçlü şekilde yansıtmak isteyen teknik geliştirici araçları.

## Görsel kimlik
- **Atmosfer:** Mühendislik, hassas, şematik, teknik ve ölçülü.
- **Kompozisyon:** Büyük/küçük teknik kare ızgaralı koyu blueprint zemini, köşe kılavuz işaretleri (`+`), şematik panel başlıkları ve altta koordinat/ölçek şeridi.
- **Renk:** Derin ozalit/blueprint laciverti (`#0A192F` veya `#0B2545`), ince teknik çizgi (`rgba(125,211,252,0.22)`), keskin beyaz-camgöbeği çizim çizgisi (`#E0F2FE`, `#38BDF8`), ölçü/uyarı kehribarı (`#FBBF24`).
- **Köşe:** Keskin `0px` köşeler + köşelerde 6px teknik L-işaretleri (corner ticks).
- **Gölge:** Sıfır gölge; derinlik yalnızca çizgi kalınlığı (1px vs 2px) ve kesikli kılavuz çizgilerle verilir.
- **Tipografi:** Teknik monospace (`IBM Plex Mono`, `JetBrains Mono`) + net geometrik sans.

## Renk paleti
- `#081B33` - blueprint deep prussian blue
- `#0D2442` - panel surface
- `rgba(56, 189, 248, 0.16)` - minor technical grid
- `rgba(56, 189, 248, 0.38)` - primary hairline border
- `#E0F2FE` - technical chalk white text
- `#7DD3FC` - dimension & vector cyan
- `#38BDF8` - active vector accent
- `#FBBF24` - tolerance / warning amber
- `#F87171` - constraint error red

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Ana teknik font:** IBM Plex Mono, JetBrains Mono, monospace
- **Başlık / Şema kodu:** 12-14px, 700, uppercase, `0.08em` tracking
- **Ölçü / Koordinat:** 11-12px, 500, `tabular-nums`
- **Gövde / Açıklama:** 12-13px, 400

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Üst teknik başlık çubuğu: çizim numarası (`DWG-042 // REV B`), birim seçici (`mm`/`in`), Snap ve Grid aç/kapa.
2. Sol araç ve katman paneli: çizim araçları + katman listesi (Outline, Dimensions, Annotations, Silkscreen).
3. Merkez Blueprint çizim alanı: çift katmanlı teknik ızgara (10px/50px), vektör nesne önizlemesi ve ölçü okları.
4. Sağ Teknik Özellikler / Tolerans Paneli: kesin sayısal girdiler, kısıt (constraint) durumu ve malzeme/parametre bloğu.
5. Alt Koordinat & Ölçek Şeridi: `X: 142.00 Y: 88.50 | SCALE 1:1 | GRID 5mm | SNAP ON`.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Corner-ticked blueprint panel frame
- Dual-density technical grid viewport
- Dimension readout badge (`120.0 ± 0.05 mm`)
- Layer visibility & color switch row
- Precision unit numeric input (`mm`, `deg`, `%`)
- Snap / Ortho / Grid toggle buttons
- Title block (pafta bilgi kutusu: DWG No, Rev, Scale)
- Constraint status indicator (Fully Constrained / Under / Error)
- Schematic toolbar button with crosshair cue
- Coordinate status footer bar

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --bp-bg: #081b33;
  --bp-panel: #0d2442;
  --bp-grid: rgba(125, 211, 252, 0.12);
  --bp-grid-major: rgba(125, 211, 252, 0.24);
  --bp-line: rgba(125, 211, 252, 0.4);
  --bp-chalk: #e0f2fe;
  --bp-cyan: #38bdf8;
  --bp-warn: #fbbf24;
  --bp-err: #f87171;
  --bp-radius: 0px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Çizim alanında imleç `crosshair` olmalı ve alt koordinat şeridi imleç konumunu anlık göstermeli.
- Ölçü veya parametre değiştiğinde şematik önizleme ve kısıt durumu anında güncellenmeli.
- Seçili çizim elemanı kesikli kılavuz çizgi + kehribar/parlak camgöbeği vurgu almalı.
- Kısıt hatası (over-constrained / collision) oluştuğunda kırmızı çizgi + net açıklayıcı kod gösterilmeli.
- Birim değişimi (`mm` <-> `in`) tüm girdi ve ölçü etiketlerini tutarlı dönüştürmeli.

## Yap
- Köşeleri keskin (`0px`) tut ve teknik çizim çizgilerini 1px tutarlılıkla kullan.
- Birimleri (`mm`, `deg`, `Hz`) her sayısal girdinin sağında açıkça göster.
- Izgara çizgilerini düşük opaklıkta tutup ana şema ve metnin okunmasını koru.
- Pafta bilgi bloğu (DWG kodu, ölçek, revizyon) ile kimliği güçlendir.
- Tüm sayısal alanlarda `tabular-nums` monospace kullan.

## Yapma
- Cyberpunk neon pembe/mor glow efektleriyle mühendislik ciddiyetini bozma.
- Yuvarlatılmış yumuşak balon butonlar ve bulanık gölgeler kullanma.
- Izgarayı ana içerikten daha parlak yapıp gözü yorma.
- Birimsiz belirsiz çıplak sayılar bırakma.
- Kontrastı düşüren koyu mavi üzerine orta mavi metin yazma.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Technical Blueprint CAD UI stilinde bir mühendislik şema ve parametre masaüstü uygulaması tasarla. Derin ozalit lacivert zemin (#081B33), çift katmanlı ince teknik ızgara, 0px keskin köşeli ve köşe işaretli paneller, üstte DWG numarası + birim (mm/in) + Snap/Grid kontrolleri, ortada ölçü oklarına sahip şematik önizleme, sağda birimli sayısal parametre/tolerans formu ve altta canlı X/Y koordinat ve ölçek çubuğu olsun.
```

## Kabul kriterleri
- Blueprint lacivert zemin, çift katmanlı teknik ızgara ve keskin 0px geometri tutarlı.
- Sayısal girdiler birim etiketli ve monospace `tabular-nums` ile hizalı.
- Koordinat, ölçek ve katman kontrolleri işlevsel ve okunaklı.
- Cyberpunk neon karmaşasına kaymadan mühendislik netliği korunmuş.
- Metin ve çizgi kontrastı WCAG AA gereksinimlerini karşılıyor.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 33 - Retro Pixel OS UI

## Amaç
Bu skill, **Retro Pixel OS UI** stilinde klasik Macintosh System 7 / HyperCard ve 1-bit piksel işletim sistemi estetiğini modern erişilebilirlik ve kullanılabilirlikle birleştiren nostaljik masaüstü arayüzleri üretmek için kullanılır. Mevcut `16-classic-windows-form-ui` (Win98) stilinin Macintosh/Pixel tarafındaki tamamlayıcısıdır.

Bu stil HTML oyun alanındaki `Retro Pixel OS UI` tasarımına karşılık gelir.

## Ne zaman kullanılmalı?
- Piksel-art editörleri, chiptune/retro müzik araçları, bağımsız oyun başlatıcıları (launcher).
- Nostaljik not defteri, hesap makinesi, zamanlayıcı ve yaratıcı mini masaüstü araçları.
- Eğlenceli, samimi ve anında akılda kalan retro bilgisayar kimliği hedeflendiğinde.
- Minimal renk paletiyle çok yüksek kontrast ve keskin pikselli sadelik isteniyorsa.

## Görsel kimlik
- **Atmosfer:** Nostaljik, keskin, oyuncu, 1-bit grafiksel ve ikonografik.
- **Kompozisyon:** Üstte klasik sistem menü çubuğu, dither noktalı masaüstü zemininde çizgili başlık çubuklu pencere ve sert 2px gölge.
- **Renk:** Krem-beyaz pencere içi (`#FBFBF8`), saf siyah 2px çizgi (`#111111`), 1-bit dither gri masaüstü deseni ve tek opsiyonel retro vurgu (klasik mavi veya yeşil).
- **Köşe:** Pencere ve girdilerde `0px-2px`, klasik Mac birincil butonda çift çerçeveli 6-8px yuvarlak çerçeve.
- **Gölge:** Blur yok; keskin `3px 3px 0 #111111` piksel gölgesi.
- **Tipografi:** Piksel/retro monospace (Silkscreen / VT323 / Press Start 2P yalnızca başlıkta) + yüksek okunaklı temiz mono/sans gövde.

## Renk paleti
- `#D4D4CE` - dithered desktop backdrop
- `#FBFBF8` - crisp paper window surface
- `#111111` - 1-bit pure ink border & text
- `#FFFFFF` - highlight fill
- `#525252` - muted retro gray
- `#2563EB` - classic Mac highlight blue (opsiyonel)
- `#16A34A` - pixel status green
- `#DC2626` - alert bomb red

### Renk kullanım kuralları
- Ana yüzey ve ikincil yüzey arasında en az bir ton farkı koru; kart ve panel sınırları net okunsun.
- Vurgu rengini yalnızca birincil CTA, aktif sekme/seçim ve odak halkası için kullan.
- Başarı, uyarı ve hata renklerini metin + ikon birlikte kullanarak yalnızca renge bağımlı bırakma.
- Tüm gövde metinlerinde en az WCAG AA (4.5:1), büyük başlıklarda en az 3:1 kontrast sağla.

## Tipografi
- **Başlık / Pencere fontu:** Chicago / Silkscreen / Courier Prime / monospace
- **Gövde / Form fontu:** IBM Plex Mono, Inter, system-ui (okunabilirlik için piksel fontu uzun metinde zorlama)
- **Pencere başlığı:** 13-14px, 700
- **Menü çubuğu:** 12px, 700
- **Gövde:** 13px, 500

### Hiyerarşi
- Sayfa/pencere başlığı tek bakışta bağlamı vermeli; alt başlık veya açıklama ikincil renkte kalmalı.
- Sayısal veriler ve hizalanmış değerler için `font-variant-numeric: tabular-nums` kullan.
- Etiketler kısa (1-3 kelime), buton metinleri eylem fiiliyle başlamalı ("Kaydet", "Dışa Aktar", "Uygula").

## Yerleşim sistemi
1. Üst Klasik Menü Çubuğu (28px): logo ikonu, `File`, `Edit`, `View`, `Special` menüleri ve sağda saat.
2. Dither noktalı masaüstü arka planı: ortada 2px siyah çerçeveli ve sert piksel gölgeli ana pencere.
3. Pencere Başlık Çubuğu: sol üstte kare kapatma kutusu, ortada yatay 6 çizgili klasik başlık şeridi.
4. Pencere içi: net siyah ayırıcılarla bölünmüş form/liste alanı ve sağda klasik kare kaydırma çubuğu.
5. Alt buton şeridi: çift çerçeveli (double-ring) varsayılan Enter butonu + ikincil Cancel butonu.

### Responsive masaüstü davranışı
- 1440px+ geniş ekranlarda tüm yardımcı paneller açık ve rahat nefes alan boşluklarla görünmeli.
- 1024px-1366px dizüstü ekranlarda yan paneller daraltılabilir veya katlanabilir olmalı; yatay taşma oluşmamalı.
- Minimum pencere boyutunda (ör. 900x600 veya kompakt araçlarda 280x220) birincil aksiyonlar erişilebilir kalmalı.

## Bileşenler
- Classic striped window title bar + close box
- Top OS menu bar (File, Edit, View, Clock)
- Double-bordered default primary button (Mac Return ring)
- 1-bit crisp checkbox & radio button
- Dithered progress bar
- Retro text input & recessed field
- Pixel icon list / file browser row
- Classic alert dialog box (with icon)
- Square-arrow retro scrollbar
- Status strip with item count & memory readout

### Bileşen üretim kuralları
- Her etkileşimli bileşen için `default`, `hover`, `active`, `focus-visible` ve `disabled` durumlarını tanımla.
- Uzun işlemlerde anlık geri bildirim (loading spinner, progress veya skeleton) göster; arayüz donmuş gibi görünmesin.
- Boş durum (empty state) ve hata durumu için kullanıcıyı yönlendiren kısa metin + kurtarma aksiyonu ekle.

## CSS / Tasarım tokenları

```css
:root {
  --px-desktop: #d4d4ce;
  --px-surface: #fbfbf8;
  --px-ink: #111111;
  --px-muted: #525252;
  --px-accent: #2563eb;
  --px-border: 2px solid #111111;
  --px-shadow: 3px 3px 0 #111111;
  --px-radius: 2px;
}
```

### Spacing standardı
- 4px temel ızgara (4 / 8 / 12 / 16 / 24 / 32px) dışına çıkma.
- İlişkili elemanlar arasında 6-8px, bileşen grupları arasında 12-16px, ana bölümler arasında 20-24px boşluk bırak.
- Tıklanabilir kontrollerde minimum 28-32px yükseklik ve rahat iç dolgu (padding) kullan.

## Etkileşim kuralları
- Buton tıklandığında anlık ters kontrast (siyah dolgu + beyaz metin) ile klasik Mac geri bildirimi ver.
- Menü çubuğu öğeleri tıklandığında keskin siyah çerçeveli açılır menü göstersin.
- Enter tuşu çift çerçeveli varsayılan butonu tetiklemeli, Esc iptal/kapatma yapmalı.
- Dither desen yalnızca masaüstü arka planında ve progress bar'da kullanılmalı; metin arkasını bozmamalı.
- Focus durumu net kesikli siyah çerçeve (`outline: 2px dotted #111`) ile görünmeli.

## Yap
- Klasik yatay çizgili pencere başlığını ve çift halkalı birincil butonu imza detay olarak kullan.
- Uzun gövde metinlerinde okunaklı monospace/sans kullan; süslü piksel fontu yalnızca kısa başlıklarda tut.
- Siyah-beyaz yüksek kontrastı temel al; vurgu rengini çok ölçülü ekle.
- Pencere çerçevesi ve gölge yönünü (sağ-alt `3px 3px 0`) tutarlı koru.
- Klavye erişilebilirliğini ve ekran okuyucu etiketlerini eksiksiz ver.

## Yapma
- Blur gölge, cam efekti veya modern gradient karıştırma.
- Tüm paragrafları okunması zor 8px piksel fontla yazma.
- Dither arka planı metin kutularının içine koyup okunabilirliği yok etme.
- Windows 98 3D gri bevel (`16-classic-windows-form-ui`) ile Macintosh 1-bit estetiğini birbirine karıştırma.
- Renkli neo-brutalist pastel bloklara kayma; bu stilin özü 1-bit retro OS sadeliğidir.

## Derinleştirme kontrol listesi
- [ ] Renk kontrastı tüm tema ve durumlarda WCAG AA standardını karşılıyor mu?
- [ ] Klavye ile gezinme (Tab, Enter, Esc, kısayollar) ve görünür focus halkası çalışıyor mu?
- [ ] Boş, yükleniyor ve hata durumları tasarım diline uygun şekilde ele alındı mı?
- [ ] Pencere yeniden boyutlandırıldığında metin kesilmesi veya taşma oluşuyor mu?
- [ ] Tüm tokenlar tek merkezden (CSS variables / tema dosyası) yönetiliyor mu?

## Uygulama iskeleti önerisi
- `src/theme/tokens.css` (veya platform tema sözlüğü): renk, tipografi, radius, gölge ve spacing sabitleri.
- `src/layout/AppShell.*`: ana pencere iskeleti, başlık çubuğu, yan panel ve içerik yerleşimi.
- `src/components/*`: tekrar kullanılabilir buton, kart, girdi, durum rozeti ve modal/drawer bileşenleri.
- `src/views/*`: bu stilin ana kullanım senaryosuna uygun ekranlar ve etkileşimli durum örnekleri.

## AI üretim promptu

```text
Retro Pixel OS UI (Classic Macintosh System 7 / 1-bit OS) stilinde nostaljik bir masaüstü uygulaması tasarla. Üstte File/Edit/View menü çubuğu ve saat, dither noktalı masaüstü arka planı, yatay çizgili başlık çubuğuna ve 3px sert siyah gölgeye sahip ana pencere, 1-bit checkbox/radio/input kontrolleri, dither progress bar ve çift çerçeveli klasik birincil buton olsun. Ters kontrastlı active durumu ve tam klavye erişilebilirliği sağlansın.
```

## Kabul kriterleri
- Klasik çizgili başlık çubuğu, dither masaüstü ve 2px siyah sınırlar tutarlı.
- Çift çerçeveli varsayılan buton ve ters kontrastlı tıklama geri bildirimi çalışıyor.
- Uzun metinler okunaklı, piksel estetiği başlık ve kontrollerde dengeli.
- Win98 3D bevel veya Neo-Brutalism ile karışmadan özgün 1-bit OS kimliği korunmuş.
- Kontrast WCAG AAA düzeyinde ve odak/hata durumları tam.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 34 - Neo Industrial

## Amaç
Line B / Pressure örneğindeki temel işi merkeze al. Basınç göstergesini birimiyle hizala. Eşik aşımını metinle bildir, eski ölçümü canlı gösterme.

## Ne zaman kullanılmalı?
Fabrika, makine, scada, plant controls. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
monospace yazı, 2px köşe ve #181B1C zemin. Ana eylem: Show limits.

## Renk paleti
- #181B1C canvas
- #FFC354 accent
- #F5F4EC text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
monospace, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Basınç göstergesini birimiyle hizala. Eşik aşımını metinle bildir, eski ölçümü canlı gösterme.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, Line B / Pressure görünümü, Show limits kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Basınç göstergesini birimiyle hizala. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Gecikmiş ölçümü güncel değer gibi gösterme.

## Derinleştirme kontrol listesi
- Show limits işlemini yalnız klavyeyle açıp kapat.
- Working range 4 to 8 bar yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Neo IndustrialView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Neo Industrial interface for Line B / Pressure. Implement "Show limits" with a keyboard-accessible disclosure showing "Working range 4 to 8 bar". Preserve the host theme and navigation.

## Kabul kriterleri
- Show limits açıldığında Working range 4 to 8 bar görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 35 - AI Agent Workspace

## Amaç
Review queue örneğindeki temel işi merkeze al. Görev kuyruğunu solda, seçili ajanın araç çağrılarını sağda tut. İzin beklerken akışı durdur ve iptali sun.

## Ne zaman kullanılmalı?
Çoklu ajan, multi-agent, orchestration. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
system-ui yazı, 10px köşe ve #111825 zemin. Ana eylem: Review request.

## Renk paleti
- #111825 canvas
- #88D7FF accent
- #F2F6FF text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
system-ui, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Görev kuyruğunu solda, seçili ajanın araç çağrılarını sağda tut. İzin beklerken akışı durdur ve iptali sun.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, Review queue görünümü, Review request kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Görev kuyruğunu solda, seçili ajanın araç çağrılarını sağda tut. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Kullanıcı izni gerektiren bir çağrıyı kendiliğinden başlatma.

## Derinleştirme kontrol listesi
- Review request işlemini yalnız klavyeyle açıp kapat.
- Reviewer needs read access to src/ yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → AI Agent WorkspaceView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a AI Agent Workspace interface for Review queue. Implement "Review request" with a keyboard-accessible disclosure showing "Reviewer needs read access to src/". Preserve the host theme and navigation.

## Kabul kriterleri
- Review request açıldığında Reviewer needs read access to src/ görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 36 - Spatial UI

## Amaç
Listening room örneğindeki temel işi merkeze al. Öndeki panelin odak sırasını koru. Derinliği örtüşme ve gölgeyle anlat, bulanıklık kapalıyken opak yüzeye geç.

## Ne zaman kullanılmalı?
Uzamsal, visionOS, spatial computing. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
system-ui yazı, 32px köşe ve #20334B zemin. Ana eylem: Track details.

## Renk paleti
- #20334B canvas
- #C4DBFF accent
- #FFFFFF text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
system-ui, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Öndeki panelin odak sırasını koru. Derinliği örtüşme ve gölgeyle anlat, bulanıklık kapalıyken opak yüzeye geç.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, Listening room görünümü, Track details kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Öndeki panelin odak sırasını koru. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Odaklanılan kontrolü arkadaki yüzeyde bırakma.

## Derinleştirme kontrol listesi
- Track details işlemini yalnız klavyeyle açıp kapat.
- Piano · 4 min 12 sec yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Spatial UIView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Spatial UI interface for Listening room. Implement "Track details" with a keyboard-accessible disclosure showing "Piano · 4 min 12 sec". Preserve the host theme and navigation.

## Kabul kriterleri
- Track details açıldığında Piano · 4 min 12 sec görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 37 - Warm Organic

## Amaç
Garden notes örneğindeki temel işi merkeze al. Okuma sütununu 62 karakterle sınırla. Zeytin tonunu yalnız seçime ayır, tarih başlığını kayıtla birlikte taşı.

## Ne zaman kullanılmalı?
Doğa, günlük, wellness, journal. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
Georgia yazı, 24px köşe ve #F6EFDB zemin. Ana eylem: Read entry.

## Renk paleti
- #F6EFDB canvas
- #385939 accent
- #302C1F text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
Georgia, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Okuma sütununu 62 karakterle sınırla. Zeytin tonunu yalnız seçime ayır, tarih başlığını kayıtla birlikte taşı.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, Garden notes görünümü, Read entry kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Okuma sütununu 62 karakterle sınırla. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Gövde metninin arkasında dokulu desen kullanma.

## Derinleştirme kontrol listesi
- Read entry işlemini yalnız klavyeyle açıp kapat.
- Rotate the pot on Sunday for even light. yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Warm OrganicView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Warm Organic interface for Garden notes. Implement "Read entry" with a keyboard-accessible disclosure showing "Rotate the pot on Sunday for even light.". Preserve the host theme and navigation.

## Kabul kriterleri
- Read entry açıldığında Rotate the pot on Sunday for even light. görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 38 - Luxury Editorial

## Amaç
Atelier Nord örneğindeki temel işi merkeze al. Ürün adını geniş serif başlıkla öne çıkar. Fiyatı ve varyantı aynı bakış alanında tut, görsel yüklenmezse ölçüleri koru.

## Ne zaman kullanılmalı?
Moda, lüks, fashion, premium collection. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
Georgia yazı, 0px köşe ve #F9F6F0 zemin. Ana eylem: Fabric details.

## Renk paleti
- #F9F6F0 canvas
- #72462E accent
- #261F1A text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
Georgia, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Ürün adını geniş serif başlıkla öne çıkar. Fiyatı ve varyantı aynı bakış alanında tut, görsel yüklenmezse ölçüleri koru.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, Atelier Nord görünümü, Fabric details kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Ürün adını geniş serif başlıkla öne çıkar. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Fiyat ve varyantı yalnız fareyle üzerine gelince gösterme.

## Derinleştirme kontrol listesi
- Fabric details işlemini yalnız klavyeyle açıp kapat.
- 100% flax · 230 g/m² yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Luxury EditorialView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Luxury Editorial interface for Atelier Nord. Implement "Fabric details" with a keyboard-accessible disclosure showing "100% flax · 230 g/m²". Preserve the host theme and navigation.

## Kabul kriterleri
- Fabric details açıldığında 100% flax · 230 g/m² görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 39 - IDE Workbench

## Amaç
src / theme.ts örneğindeki temel işi merkeze al. Dosya ağacı, editör ve tanı paneli arasında klavye geçişi sağla. Sekme kapanınca odağı son dosyaya döndür, kaydedilmemiş değişikliği koru.

## Ne zaman kullanılmalı?
Kod editörü, IDE, source code editor. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
monospace yazı, 4px köşe ve #191A23 zemin. Ana eylem: Show references.

## Renk paleti
- #191A23 canvas
- #B7A3FF accent
- #F4F3FF text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
monospace, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Dosya ağacı, editör ve tanı paneli arasında klavye geçişi sağla. Sekme kapanınca odağı son dosyaya döndür, kaydedilmemiş değişikliği koru.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, src / theme.ts görünümü, Show references kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Dosya ağacı, editör ve tanı paneli arasında klavye geçişi sağla. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Dosya değiştirirken imleç konumunu sıfırlama.

## Derinleştirme kontrol listesi
- Show references işlemini yalnız klavyeyle açıp kapat.
- layout.ts · line 18 yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → IDE WorkbenchView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a IDE Workbench interface for src / theme.ts. Implement "Show references" with a keyboard-accessible disclosure showing "layout.ts · line 18". Preserve the host theme and navigation.

## Kabul kriterleri
- Show references açıldığında layout.ts · line 18 görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 40 - Geographic GIS

## Amaç
River survey örneğindeki temel işi merkeze al. Katman sırası ve koordinat sistemini görünür tut. Yakınlaştırmada ölçeği güncelle, seçili objeye listeden erişim ver.

## Ne zaman kullanılmalı?
Harita, coğrafi, GIS, mapping, watershed. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
system-ui yazı, 6px köşe ve #E5EFE3 zemin. Ana eylem: Inspect crossing.

## Renk paleti
- #E5EFE3 canvas
- #154E46 accent
- #102F2B text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
system-ui, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Katman sırası ve koordinat sistemini görünür tut. Yakınlaştırmada ölçeği güncelle, seçili objeye listeden erişim ver.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, River survey görünümü, Inspect crossing kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Katman sırası ve koordinat sistemini görünür tut. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Koordinat sistemini belirtmeden konum kopyalama.

## Derinleştirme kontrol listesi
- Inspect crossing işlemini yalnız klavyeyle açıp kapat.
- Site C · WGS 84 · 39.10 N, 39.22 E yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Geographic GISView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Geographic GIS interface for River survey. Implement "Inspect crossing" with a keyboard-accessible disclosure showing "Site C · WGS 84 · 39.10 N, 39.22 E". Preserve the host theme and navigation.

## Kabul kriterleri
- Inspect crossing açıldığında Site C · WGS 84 · 39.10 N, 39.22 E görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 41 - Monitoring NOC

## Amaç
Edge latency örneğindeki temel işi merkeze al. Kesintileri şiddete ve başlangıca göre sırala. Yenileme sırasında satır odağını kaybetme, gecikmiş örnekte zaman damgasını göster.

## Ne zaman kullanılmalı?
Ağ operasyon, NOC, uptime, incident. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
monospace yazı, 2px köşe ve #071B21 zemin. Ana eylem: Show peak.

## Renk paleti
- #071B21 canvas
- #66E6BB accent
- #E5FCF7 text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
monospace, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Kesintileri şiddete ve başlangıca göre sırala. Yenileme sırasında satır odağını kaybetme, gecikmiş örnekte zaman damgasını göster.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, Edge latency görünümü, Show peak kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Kesintileri şiddete ve başlangıca göre sırala. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Yenilemede kullanıcının incelediği satırı taşıma.

## Derinleştirme kontrol listesi
- Show peak işlemini yalnız klavyeyle açıp kapat.
- 96 ms at 14:32 UTC yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Monitoring NOCView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Monitoring NOC interface for Edge latency. Implement "Show peak" with a keyboard-accessible disclosure showing "96 ms at 14:32 UTC". Preserve the host theme and navigation.

## Kabul kriterleri
- Show peak açıldığında 96 ms at 14:32 UTC görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 42 - Mobile Adaptive

## Amaç
My trips örneğindeki temel işi merkeze al. Dar ekranda liste ve ayrıntıyı sırayla aç, tablette yan yana göster. Geri dönüşte kaydırmayı ve seçimi geri yükle.

## Ne zaman kullanılmalı?
Mobil, tablet, adaptive, phone. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
system-ui yazı, 16px köşe ve #F1F4FE zemin. Ana eylem: Ticket details.

## Renk paleti
- #F1F4FE canvas
- #294BBC accent
- #121D43 text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
system-ui, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 16/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
Dar ekranda liste ve ayrıntıyı sırayla aç, tablette yan yana göster. Geri dönüşte kaydırmayı ve seçimi geri yükle.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, My trips görünümü, Ticket details kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
Dar ekranda liste ve ayrıntıyı sırayla aç, tablette yan yana göster. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Geri gezinmede filtreleri sıfırlama.

## Derinleştirme kontrol listesi
- Ticket details işlemini yalnız klavyeyle açıp kapat.
- Coach 4 · Seat 12A yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Mobile AdaptiveView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Mobile Adaptive interface for My trips. Implement "Ticket details" with a keyboard-accessible disclosure showing "Coach 4 · Seat 12A". Preserve the host theme and navigation.

## Kabul kriterleri
- Ticket details açıldığında Coach 4 · Seat 12A görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.

---

# Skill 43 - Accessibility First

## Amaç
Reading preferences örneğindeki temel işi merkeze al. İçeriğe atlama bağlantısı ve açık alan etiketleri sun. Hata özetini ilgili alana bağla, büyütmede okuma sırasını koru.

## Ne zaman kullanılmalı?
Erişilebilirlik, yüksek kontrast, screen reader, accessibility. Kullanıcının mevcut tasarım sistemiyle çakışıyorsa yalnız ilgili bileşeni uyarla.

## Görsel kimlik
system-ui yazı, 4px köşe ve #FFFFFF zemin. Ana eylem: Appointment time.

## Renk paleti
- #FFFFFF canvas
- #003EAD accent
- #111111 text

### Renk kullanım kuralları
Vurgu üzerinde zemin rengini kullan. Hata durumunu ikon ve metinle de belirt.

## Tipografi
system-ui, sistem yedekli. Metin büyütmeyi engelleme.

### Hiyerarşi
Başlık 28/34, içerik 18/26, etiket 14/20. Sayılarda eş genişlik.

## Yerleşim sistemi
İçeriğe atlama bağlantısı ve açık alan etiketleri sun. Hata özetini ilgili alana bağla, büyütmede okuma sırasını koru.

### Responsive masaüstü davranışı
1024px altında yardımcı bölmeyi çekmeceye taşı. 640px altında tek sütun ve 16px kenar kullan.

## Bileşenler
Başlık, Reading preferences görünümü, Appointment time kontrolü ve ayrıntı alanı.

### Bileşen üretim kuralları
Ayrıntı açıldığında açık durumunu bildir. Kapanınca odağı tetikleyiciye döndür.

### Spacing standardı
4px temel birim, 8px öğe arası, 16px grup içi, 24px bölüm arası.

## Etkileşim kuralları
default metin, hover alt çizgi, active dolgu, focus 3px halka, disabled gerekçe.
loading sırasında tekrar çalıştırmayı önle. empty için ilk adım, error için tekrar dene sun.

## Yap
İçeriğe atlama bağlantısı ve açık alan etiketleri sun. Uzun içerikte başlığı ve işlemleri erişilebilir tut.

## Yapma
Form hatasını yalnız renk değişimiyle bildirme.

## Derinleştirme kontrol listesi
- Appointment time işlemini yalnız klavyeyle açıp kapat.
- Friday at 10:30 AM yerine uzun bir çeviri ve eksik veri dene.

## Uygulama iskeleti önerisi
Theme → Accessibility FirstView → DetailDisclosure. Veriyi ayrı bir adaptörden al.
Web CSS değişkenleri, WPF kaynak sözlüğü, Qt palet veya WinForms token sınıfı kullan.

## AI üretim promptu
Build a Accessibility First interface for Reading preferences. Implement "Appointment time" with a keyboard-accessible disclosure showing "Friday at 10:30 AM". Preserve the host theme and navigation.

## Kabul kriterleri
- Appointment time açıldığında Friday at 10:30 AM görünür, kapatıldığında gizlenir.
- 390px ve 1280px genişlikte ana eylem görünür kalır.

## Design review workflow
- Read project design decisions first. Choose one primary workflow. If mixing styles, borrow only color and typography from the second. Preserve navigation, spacing and keyboard order.
- Remove decorative counters, repeated subtitles, fake status dots and generic card grids. Keep real status, accessible labels and product credits.
- Check normal text at 4.5:1, large text and essential controls at 3:1. Test Tab, Shift+Tab, Escape, visible focus, meaningful names, screen reader announcements and 200% zoom. Respect prefers-reduced-motion and native equivalents by removing nonessential motion.
- Capture before and after with identical data, theme and viewport at 390x844 and 1440x900. Inspect clipping, overlap, alignment, empty, loading and error states. Report untested checks explicitly.
- Score task completion, keyboard access, contrast, layout and feedback separately (0 broken, 1 partial, 2 verified). Attach evidence and fix blockers before rescoring. Record agreed tokens and decisions in the project design notes, excluding secrets and user data.
