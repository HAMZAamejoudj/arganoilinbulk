# Doorway risk and recommended action

## The rule

Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) describe doorway abuse as sites or pages made to rank for similar searches that lead people to less useful intermediate pages. Their examples include several sites with small variations aimed at the same query. The [scaled content](https://developers.google.com/search/docs/essentials/spam-policies) section also names running multiple sites to hide that content is mass-produced. No percentage threshold is published, and nobody can promise how Google will judge a case.

## Assessment

| Factor | Before | Now |
|---|---|---|
| Sends visitors elsewhere to buy | Yes | No, the whole journey is here |
| Useful on its own | Little | Yes |
| Hides who runs it | Partly | No: Moroccan Organica is named in the footer, About, FAQ, Contact and structured data |
| Different service from WholesaleArganOil.com | No | **Still no.** Better tools and information, same commercial offer |

The new build is a much better website. It does **not** by itself make two argan oil wholesale sites two different businesses.

## Recommendation: consolidate into one argan oil domain

Run one specialist argan oil site, not two. Choose the domain with the better Search Console record (clicks, queries, linking sites) and enquiries.

**If ArganOilInBulk.com is stronger:** launch this build, move anything unique from WholesaleArganOil.com, then 301-redirect each old page to its closest equivalent.

**If WholesaleArganOil.com is stronger:** publish this build on that domain and redirect www.arganoilinbulk.com to it. The code needs `NEXT_PUBLIC_SITE_URL`, the brand name, the logo and some text changed.

**If both must stay:** they need a real operational difference, for example one selling only industrial volumes with lot reservation and published lot data, the other only bottled private label. Product pages that remain equivalent should use one canonical URL. Different names, colours and wording aren't enough.

## Safeguards in this build

- `ALLOW_INDEXING` is off: every page carries `noindex`.
- No pages per size, city, country or keyword.
- No network of links between group sites. One disclosure link to MoroccanOrganica.com on /about.
- No redirects or canonicals were added to or from other domains. No other site was touched.

## Decisions needed from the owner

1. Which domain becomes the primary argan oil site?
2. Who can export Search Console data for both, last 16 months?
3. Approval before any redirect, canonical change or launch.
