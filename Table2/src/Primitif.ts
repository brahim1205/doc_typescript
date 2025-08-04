// 

let a: number = 10;
let b = a; // Copie la valeur

b = 20;

console.log(a); // 10
console.log(b); // 20


// 🧪 Types primitifs en TypeScript
number (ex: 10),

string (ex: "bonjour"), 

boolean (ex: true),

null,

undefined,

bigint,

symbol?




// 📦 2. Les types de référence
// Ce sont les objets, tableaux, fonctions, etc.
// Ils sont copiés par référence, c’est-à-dire qu’on pointe vers la même valeur en mémoire.

// ✅ Exemple simple avec un objet
let obj1 = { nom: 'Ali' };
let obj2 = obj1;

obj2.nom = 'Fatou';

console.log(obj1.nom); // 'Fatou' !

// ⚠️ obj1 a aussi été modifié, car obj2 référence le même objet.


//  Résumé : Primitif vs Référence

// | Aspect                | Type primitif                 | Type de référence             |
// | --------------------- | ----------------------------- | ----------------------------- |
// | Exemple               | `number`, `string`, `boolean` | `object`, `array`, `function` |
// | Copie                 | Par **valeur**                | Par **référence**             |
// | Modification de copie | N’affecte pas l’original      | Modifie aussi l’original      |
// | Comparaison (`===`)   | Compare les **valeurs**       | Compare les **références**    |

