# Owner verification checklist

Confirmed items go into `src/data/business.ts` and the matching page in `src/content/`.

## Decide first
- [ ] **D1** Which domain becomes the main argan oil site: this one or WholesaleArganOil.com? See `docs/seo/DOORWAY-RISK-REMEDIATION.md`. Indexing stays off until then.

## Company
- [ ] **C1** Legal name and registration (RC, ICE). Other sites show both "Organica Group LTD" and "SARL".
- [ ] **C2** Correct address. This site shows JW8W+XC8, Rue El Bayrouni, 40150 Marrakech. Other group sites show Lot 377 N°3/6, Sidi Ghanem, 40110.
- [ ] **C3** orders@moroccanorganica.com and +212 648-273228 are right for argan enquiries.

## Products
- [ ] **P1** Cosmetic and culinary oil are both in regular supply.
- [ ] **P2** Deodorized oil: do you supply it? If yes, send the data sheet and process, and a product page can be added.
- [ ] **P3** Data sheet (TDS) for each grade: limits, methods, shelf life.
- [ ] **P4** One recent COA per grade, which can be anonymised.
- [ ] **P5** SDS and INCI declaration.
- [ ] **P6** Culinary oil: food registration or authorisation, contaminant tests, allergen statement.
- [ ] **P7** Pressing method and temperature, and whether the oil is settled or filtered.
- [ ] **P8** Who presses it: your own workshop, a partner, a cooperative?

## Commercial terms shown as "published by our group"
- [ ] **M1** 5 L bulk minimum.
- [ ] **M2** 50 pieces private label, and for which bottles.
- [ ] **M3** Samples: free oil, courier paid by new customers and deducted later.
- [ ] **M4** About 15 days after confirmation and deposit.
- [ ] **M5** Bank transfer and letter of credit; Casablanca, Tanger Med and Agadir.
- [ ] **M6** Containers 1, 5, 25, 200 and 1,000 L: materials, drum lining, new or reconditioned IBC, food-contact statement.

## Certificates: none shown
For each one send issuer, holder, number, scope, products, expiry and permission to use the logo: ECOCERT, USDA Organic, CCPB, COSMOS, ISO 9001, ISO 22716, HACCP, GMP, ONSSA. FDA registration must never be shown as approval.

## Photographs
- [ ] **A1** Confirm you own the 16 photographs in `public/images/`, above all `argan/argan-nuts.webp`, which may be stock.
- [ ] **A2** Send the original files. The current ones were captured from the websites and are smaller.
- [ ] **A3** Still needed: argan trees, culinary oil in use, a labelled 25 L can, sampling, a lot label close-up, label application.
- [ ] **A4** The FedEx name is visible in `packaging/pallet-loading.webp`. Keep it only if you're comfortable with that.

## Text and legal
- [ ] **T1** Native-speaker review of French, Spanish and Arabic.
- [ ] **T2** Adviser review of the privacy policy (Law 09-08, GDPR), the terms, and the label and import summaries.

## Launch
- [ ] **L1** SMTP details (`.env.example`), then a real test of each form.
- [ ] **L2** Hosting, and `ALLOW_INDEXING=true` on production only after D1.
- [ ] **L3** Search Console: submit `/sitemap.xml`.
