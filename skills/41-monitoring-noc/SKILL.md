---
name: monitoring-noc
description: Use Monitoring NOC for Ağ operasyon, NOC, uptime, incident. Kesintileri şiddete ve başlangıca göre sırala. Yenileme sırasında satır odağını kaybetme, gecikmiş örnekte zaman damgasını göster.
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
