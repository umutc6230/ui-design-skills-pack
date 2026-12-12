---
name: spatial-ui
description: Use Spatial UI for Uzamsal, visionOS, spatial computing. Öndeki panelin odak sırasını koru. Derinliği örtüşme ve gölgeyle anlat, bulanıklık kapalıyken opak yüzeye geç.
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
