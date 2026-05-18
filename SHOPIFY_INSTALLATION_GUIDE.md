# NØRA Shopify Liquid Integration - Installationsanleitung

## 🎯 Überblick

Dieser Liquid-Code bindet Ihre externe NØRA E-Commerce Website direkt in Ihr Shopify Theme ein. Die Website wird in einem sicheren iFrame angezeigt, sodass Besucher Produkte kaufen können, ohne Shopify zu verlassen.

**Website URL:** `https://norashop-jldxzykl.manus.space`

---

## 📋 Schritt-für-Schritt Installation

### Schritt 1: Shopify Admin öffnen
1. Gehen Sie zu [Shopify Admin](https://admin.shopify.com)
2. Wählen Sie Ihren Shop aus
3. Navigieren Sie zu **Online Store** → **Themes**

### Schritt 2: Theme Editor öffnen
1. Klicken Sie auf den Button **"Edit code"** bei Ihrem aktiven Theme
2. Sie sehen jetzt den Theme Code Editor

### Schritt 3: Neue Sektion erstellen
1. Klicken Sie im linken Sidebar auf **"Add a new section"**
2. Geben Sie einen Namen ein: `nora-storefront` (oder `nora-shop`)
3. Klicken Sie **"Create section"**

### Schritt 4: Code einfügen
1. Der neue Datei-Editor öffnet sich
2. **Löschen Sie den gesamten vorhandenen Code** (falls vorhanden)
3. Kopieren Sie den gesamten Code aus `shopify-liquid-snippet.liquid`
4. **Fügen Sie den Code komplett ein** (einschließlich `<style>` und `<script>` Tags)
5. Klicken Sie **"Save"**

### Schritt 5: Sektion zum Theme hinzufügen
1. Navigieren Sie zu **Online Store** → **Pages** oder **Products**
2. Öffnen Sie die Seite, auf der Sie die NØRA Website anzeigen möchten
3. Klicken Sie auf **"Edit in Theme Editor"**
4. Klicken Sie auf **"Add section"**
5. Suchen Sie nach **"nora-storefront"** und wählen Sie es aus
6. Klicken Sie **"Save"** (oben rechts)
7. Klicken Sie **"Publish"** um die Änderungen live zu nehmen

---

## 🔧 Alternative: Direkt in Template einfügen

Wenn Sie die Sektion direkt in einem Template einfügen möchten:

1. Öffnen Sie den Theme Code Editor
2. Navigieren Sie zu **Templates** (z.B. `page.liquid` oder `index.liquid`)
3. Fügen Sie diese Zeile an der gewünschten Stelle ein:
   ```liquid
   {% section 'nora-storefront' %}
   ```
4. Speichern Sie die Datei

---

## 📱 Features des Liquid Codes

✅ **Responsive Design** - Funktioniert auf Desktop, Tablet und Mobilgeräten
✅ **Loading Spinner** - Zeigt einen Lade-Spinner während die Website lädt
✅ **Fehlerbehandlung** - Zeigt eine Fehlermeldung, falls die Website nicht erreichbar ist
✅ **Sichere iFrame** - Sandbox-Attribute für maximale Sicherheit
✅ **Analytics Integration** - Kompatibel mit Shopify Analytics
✅ **Mobile Optimierung** - Automatische Höhenanpassung auf mobilen Geräten

---

## 🛡️ Sicherheit

Der Liquid Code verwendet folgende Sicherheitsmaßnahmen:

- **iFrame Sandbox:** Beschränkt die Funktionen des iFrames auf notwendige Operationen
- **Origin Verification:** Überprüft die Herkunft von Nachrichten
- **No External Scripts:** Keine externen Skripte werden geladen
- **HTTPS Only:** Die Website wird nur über HTTPS geladen

---

## 🔄 Wie es funktioniert

1. **Besucher öffnet die Seite** → Der Liquid Code lädt die NØRA Website in einem iFrame
2. **Website lädt** → Ein Lade-Spinner wird angezeigt
3. **Website ist bereit** → Der Spinner verschwindet, die Website ist sichtbar
4. **Besucher kauft** → Der Kauf wird auf der externen Website abgewickelt
5. **Bestellung abgeschlossen** → Eine Bestätigung wird angezeigt

---

## 📊 Tracking & Analytics

Der Code sendet automatisch Bestelldaten an Shopify Analytics:

```javascript
window.Shopify.analytics.publish('purchase', {
  currency: 'EUR',
  value: data.payload.total,
  items: data.payload.items
});
```

Dies ermöglicht es Ihnen, Verkäufe in Ihrem Shopify Analytics Dashboard zu verfolgen.

---

## ⚠️ Wichtige Hinweise

1. **Bestellungen werden NICHT automatisch in Shopify erstellt**
   - Bestellungen werden auf der externen Website verwaltet
   - Sie können diese später manuell oder über eine API synchronisieren

2. **Zahlungen werden über die externe Website abgewickelt**
   - Nicht über Shopify Payments
   - Sie müssen Zahlungen auf der externen Website konfigurieren

3. **Kundendaten werden separat verwaltet**
   - Kunden müssen sich möglicherweise auf der externen Website registrieren
   - Shopify Kundendaten sind getrennt

---

## 🐛 Fehlerbehebung

### Problem: Website lädt nicht
**Lösung:**
1. Überprüfen Sie, ob die Website `https://norashop-jldxzykl.manus.space` erreichbar ist
2. Überprüfen Sie Ihre Shopify Content Security Policy (CSP)
3. Kontaktieren Sie den Support

### Problem: iFrame ist zu klein/groß
**Lösung:**
Ändern Sie die Höhe im Code:
```liquid
<iframe
  class="nora-storefront-iframe"
  style="height: 1200px;" {# Ändern Sie diesen Wert #}
  ...
>
</iframe>
```

### Problem: Zahlungen funktionieren nicht
**Lösung:**
1. Überprüfen Sie, ob die externe Website Zahlungen akzeptiert
2. Überprüfen Sie die Stripe/Zahlungs-Konfiguration auf der externen Website
3. Kontaktieren Sie den Support

---

## 📞 Support & Kontakt

Für Fragen oder Probleme:
- **Email:** support@nora-socks.de
- **Website:** https://norashop-jldxzykl.manus.space
- **Shopify Support:** https://help.shopify.com

---

## 🚀 Nächste Schritte

1. ✅ Installieren Sie den Liquid Code (siehe oben)
2. ✅ Testen Sie die Website auf verschiedenen Geräten
3. ✅ Überprüfen Sie, ob Zahlungen funktionieren
4. ✅ Konfigurieren Sie Analytics (optional)
5. ✅ Veröffentlichen Sie die Änderungen

---

**Version:** 1.0  
**Letztes Update:** Mai 2026  
**Kompatibilität:** Alle Shopify Themes
