---
name: mobile-adaptive
description: Use Mobile Adaptive for Mobil, tablet, adaptive, phone. Dar ekranda liste ve ayrıntıyı sırayla aç, tablette yan yana göster. Geri dönüşte kaydırmayı ve seçimi geri yükle.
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
