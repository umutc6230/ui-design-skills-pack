---
name: geographic-gis
description: Use Geographic GIS for Harita, coğrafi, GIS, mapping, watershed. Katman sırası ve koordinat sistemini görünür tut. Yakınlaştırmada ölçeği güncelle, seçili objeye listeden erişim ver.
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
