---
name: ai-agent-workspace
description: Use AI Agent Workspace for Çoklu ajan, multi-agent, orchestration. Görev kuyruğunu solda, seçili ajanın araç çağrılarını sağda tut. İzin beklerken akışı durdur ve iptali sun.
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
