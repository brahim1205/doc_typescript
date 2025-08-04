// Comparatif rapide

// | Mot-clé | Portée (scope)    | Re-déclarable ? | Re-assignable ? | Hoisting                | Utilisation recommandée |
// | ------- | ----------------- | --------------- | --------------- | ----------------------- | ----------------------- |
// | `var`   | **fonctionnelle** | ✅ Oui           | ✅ Oui           | ✅ Oui                   | ❌ Obsolète              |
// | `let`   | **bloc**          | ❌ Non           | ✅ Oui           | ✅ (mais pas initialisé) | ✅ Oui                   |
// | `const` | **bloc**          | ❌ Non           | ❌ Non           | ✅ (mais pas initialisé) | ✅ Oui (par défaut)      |





// Bonnes pratiques
// Utilise const par défaut

// Si la valeur doit changer, utilise let

// N’utilise jamais var sauf si tu as une très bonne raison (rare)