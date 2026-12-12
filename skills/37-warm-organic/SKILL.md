---
name: warm-organic
description: Use Warm Organic for Doğa, günlük, wellness, journal. Okuma sütununu 62 karakterle sınırla. Zeytin tonunu yalnız seçime ayır, tarih başlığını kayıtla birlikte taşı.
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
