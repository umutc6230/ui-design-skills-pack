---
name: ide-workbench
description: Use IDE Workbench for Kod editörü, IDE, source code editor. Dosya ağacı, editör ve tanı paneli arasında klavye geçişi sağla. Sekme kapanınca odağı son dosyaya döndür, kaydedilmemiş değişikliği koru.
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
