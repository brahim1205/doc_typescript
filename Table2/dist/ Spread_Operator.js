"use strict";
// Le spread operator en TypeScript (et JavaScript) est représenté par .... 
// Il permet de décomposer (ou "étendre") les éléments d’un objet ou d’un tableau, 
// généralement pour les copier ou les fusionner.
// 1. Spread sur les tableaux
const fathie1 = ['PabouGate', 'JeueneMbacké-mbacké'];
const fathie2 = ['taphy', 'khalil'];
const akhloufathie = [...fathie1, ...fathie2];
console.log(akhloufathie); // ['PabouGate', 'JeuenMbacké-mbacké', 'taphy', 'khalil']
//  Ici, ... déplie les éléments des tableaux pour en créer un nouveau.
// 2. Spread sur les objets
