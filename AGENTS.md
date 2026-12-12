# AGENTS.md

Bu repoda masaustu uygulama UI/UX tasarimlari icin tekrar kullanilabilir ve kurulabilir Markdown skill dosyalari bulunur.

## Genel talimat

- Kullanici bir UI stili istediginde once `skills/` klasorundeki ilgili `SKILL.md` dosyasini oku.
- Tasarim uretirken ilgili skill icindeki renk paleti, tipografi, layout, bilesenler, platforma uygun tasarim tokenlari ve kabul kriterlerine uy.
- Kod uretiminde hedef platforma uygun token sistemi kullan:
  - Web/Electron/Tauri web UI: CSS degiskenleri veya theme tokens.
  - WinForms: C#/VB.NET token sinifi/modulu, helper style metotlari ve custom controls.
  - WPF/WinUI/Avalonia: resource dictionary veya theme resources.
  - PyQt/PySide: QSS, palette ve ortak component helperlari.
- Kullanici ozellikle istemedikce tek seferde tum uygulamayi yeniden yazma; sadece gereken component, style veya screen dosyalarini uret.
- Masaustu hedefleri: Electron, Windows Forms, WPF, WinUI, Avalonia, Tauri, PyQt/PySide veya web tabanli desktop UI.

## Stil secimi

- Glassmorphism: premium dashboard, AI tools, modern sunum.
- Dark Developer: kodlama araclari, terminal, repo manager.
- Minimal Sidebar: CRUD, yonetim paneli, sade is uygulamasi.
- Command Palette: hizli komut ve klavye odakli launcher.
- Card Dashboard: KPI, grafik, butce, abonelik, satis panelleri.
- Neumorphism: kisisel yardimci araclar, soft UI.
- Fluent Windows 11: Windows'a dogal gorunen uygulamalar.
- Split Panel Workspace: not, dosya, markdown, kural/skill yoneticisi.
- Kanban Board: gorev ve proje yonetimi.
- Terminal + GUI Hybrid: CLI wrapper, log izleme, sistem monitoru.
- Floating Tool Window: OCR capture, clipboard manager, quick launcher, mini arac penceresi.
- Workspace UI: Codex/Claude/OpenCode benzeri cok panelli calisma alani.
- Settings-First UI: API key, model, entegrasyon, guvenlik ve ayar panelleri.
- Data Table Admin UI: filtrelenebilir tablo, bulk action, admin liste ekranlari.
- AI Chat + Tool Panel UI: sohbet + parametre/export paneli olan AI araclari.
- Classic Windows Form UI: retro Windows 95/98/2000 tarzinda legacy form arayuzu.
- Cyberpunk HUD UI: neon, sci-fi, veri yogun kontrol ve oyun panelleri.
- Neo-Brutalism UI: kalin border, sert shadow, pastel ve bold SaaS/task panelleri.
- Claymorphism UI: pastel, buyuk radius, yumusak ic/dis golgeli yaratici paneller.
- Liquid Glass macOS UI: optik kirilmali cam, yuzen kapsul toolbar, macOS yerel kabuk.
- Bento Grid Dashboard: 12 sutunlu asimetrik moduler KPI ve ozet panelleri.
- Swiss Editorial UI: 1px cizgili izgaralar, serif/sans tipografi, yayin ve dokumantasyon.
- Material 3 Expressive UI: tonal yuzey katmanlari, navigation rail ve adaptif sekiller.
- Linear Precision Dark UI: 1px ince sinirlar, klavye oncelikli hizli SaaS listeleri.
- Node-Based Graph Editor: dugum-kablo tabanli AI akis, otomasyon ve shader editorleri.
- Timeline & DAW Editor: cok kanalli video, ses, animasyon ve trace zaman cizelgesi.
- Infinite Canvas + Inspector: Figma/CAD tarzi tuval, katman agaci ve ozellik paneli.
- Master-Detail 3-Pane UI: klasor agaci + taranabilir liste + detay/okuma alani.
- Dense Telemetry Terminal: Bloomberg/Grafana tarzi yuksek yogunluklu monospace izleme terminali.
- Tactile Hardware UI: Teenage Engineering/Braun tarzi mat donanim kasasi ve fiziksel tuslar.
- E-Ink Paper Focus UI: kagit beyazi, murekkep siyahi, sifir animasyonlu odak arayuzu.
- Technical Blueprint CAD UI: ozalit lacivert teknik izgara, birimli olcu ve muhendislik semasi.
- Retro Pixel OS UI: klasik Macintosh System 7 / 1-bit dither piksel pencere arayuzu.

- Neo Industrial: Fabrika, makine, scada, plant controls.
- AI Agent Workspace: Çoklu ajan, multi-agent, orchestration.
- Spatial UI: Uzamsal, visionOS, spatial computing.
- Warm Organic: Doğa, günlük, wellness, journal.
- Luxury Editorial: Moda, lüks, fashion, premium collection.
- IDE Workbench: Kod editörü, IDE, source code editor.
- Geographic GIS: Harita, coğrafi, GIS, mapping, watershed.
- Monitoring NOC: Ağ operasyon, NOC, uptime, incident.
- Mobile Adaptive: Mobil, tablet, adaptive, phone.
- Accessibility First: Erişilebilirlik, yüksek kontrast, screen reader, accessibility.

## Kurulum ve dagitim

- Paket kurulumu icin `install.sh`, `install.ps1` veya `scripts/install-apply.js` kullanilir.
- Desteklenen hedefler: `claude`, `claude-project`, `codex`, `codex-project`, `cursor`, `opencode`, `antigravity`, `agents`.
- Claude plugin manifesti `.claude-plugin/plugin.json` icindedir.
- Codex plugin manifesti `.codex-plugin/plugin.json` icindedir.
- `manifests/skills.json` skill katalog manifestidir.
- `ALL_SKILLS.md` dosyasi `skills/` klasorunden yeniden uretilmelidir; elle drift olusturma.

## Uygulama ilkeleri

- Her skill icin `default`, `hover`, `active`, `focus`, `disabled`, `loading`, `empty`, `error` durumlari dusunulmelidir.
- Icon-only butonlarda tooltip ve accessible label kullan.
- Uzun tablo, terminal, log ve chat alanlarinda scroll davranisini net tanimla.
- Kritik islemler icin onay dialogu veya ikinci adim kullan.
- Tasarim yalnizca guzel gorunmemeli; gercek veri baglama, hata ve bos durum senaryolarina hazir olmalidir.
