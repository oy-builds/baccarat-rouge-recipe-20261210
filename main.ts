import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `ROUGE AT HOME - an original blend inspired by Baccarat Rouge 540, not a copy of its formula.
Airy saffron-jasmine over warm amber, woods and sugar.

Materials (cosmetic-grade oils/aroma chemicals from perfumery suppliers; perfumer's alcohol from a pharmacy):
- Ambroxan 10% dilution: 14 drops
- Amberwood-type woody oil: 10 drops
- Ambergris accord oil: 6 drops
- Saffron accord oil: 4 drops
- Jasmine oil/absolute: 5 drops
- Fir balsam oil: 3 drops
- Cedarwood oil: 4 drops
- Oakmoss accord, IFRA-compliant: 2 drops
- Sugar-cane/ethyl maltol 10%: 4 drops
- Perfumer's alcohol: 8 ml

Blend base first (ambroxan, amberwood, ambergris, oakmoss, cedar, fir), then sugar, jasmine, saffron last. Add alcohol, top to 10 ml in an atomiser: ~15% wearable strength.
Macerate sealed in the dark for 2-3 weeks, shaking daily during week one.
Use 1-2 sprays on pulse points. Patch-test first; stop if irritated, keep load as written. Store cool, dark, upright; use within a year.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
console.log(`wrote ${recipe.length} chars`);
