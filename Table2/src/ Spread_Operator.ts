// Le spread operator en TypeScript (et JavaScript) est représenté par .... 
// Il permet de décomposer (ou "étendre") les éléments d’un objet ou d’un tableau, 
// généralement pour les copier ou les fusionner.


// 1. Spread sur les tableaux
const fathie1 : string[] = ['PabouGate', 'JeueneMbacké-mbacké'];
const fathie2 : string[] = ['taphy', 'khalil'];

const akhloufathie : string[] = [...fathie1, ...fathie2];

console.log(akhloufathie); // ['PabouGate', 'JeuenMbacké-mbacké', 'taphy', 'khalil']
//  Ici, ... déplie les éléments des tableaux pour en créer un nouveau.



// 🔹 2. Spread avec objets
// Très pratique pour copier ou fusionner des objets.

const personne = { nom: 'thier', age: 30 };
const nouvellePersonne = { ...personne, ville: 'Dakar' };

console.log(nouvellePersonne);
// Résultat : { nom: 'thier', age: 30, ville: 'Dakar' }


// ⚠️ Attention aux propriétés identiques

const a = { x: 1 };
const b = { x: 2, y: 3 };

const fusion = { ...a, ...b };
console.log(fusion); // { x: 2, y: 3 }

// Si deux propriétés ont le même nom, la dernière écrase la première.






