---
name: accessibility-first
description: Use Accessibility First for Erişilebilirlik, yüksek kontrast, screen reader, accessibility. İçeriğe atlama bağlantısı ve açık alan etiketleri sun. Hata özetini ilgili alana bağla, büyütmede okuma sırasını koru.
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
