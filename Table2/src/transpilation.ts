// 🌐 Qu’est-ce que la transpilation ?
// Le mot transpilation vient de la combinaison de "transformation" et "compilation". En TypeScript, transpiler signifie transformer du code TypeScript (TS) en code JavaScript (JS), que les navigateurs comprennent.

// 💡 TypeScript n’est pas compris par le navigateur. Il faut le transformer (le transpiler) en JavaScript standard.


// 🔁 Exemple simple et concret
// Voici un petit code TypeScript :


let age: number = 25;
console.log(`Tu as ${age} ans.`);




// 🧪 Étapes de transpilation
// Tu écris ce code dans un fichier exemple.ts

// Tu exécutes la commande :


// tsc exemple.ts


// ➡️ Le : number a disparu, car JavaScript ne comprend pas les types.
// ➡️ La syntaxe moderne est aussi simplifiée (ex: les template strings peuvent être remplacées selon la configuration).




// ⚙️ À quoi sert la transpilation ?
// ✔️ Détection d’erreurs avant exécution : TypeScript te dit si tu utilises un type incorrect.

// ✔️ Traduction vers un JavaScript compatible avec tous les navigateurs.

// ✔️ Séparation claire entre développement (TS) et exécution (JS).