// // En utilisant  tsconfig.json

// // En invoquant tsc sans fichiers d'entrée, auquel cas le compilateur recherche le tsconfig.jsonfichier 
// // en commençant dans le répertoire actuel et en continuant dans la chaîne de répertoires parent.


// // En invoquant tsc sans fichiers d'entrée et une option de ligne de commande 
// // --project(ou simplement -p) qui spécifie le chemin d'un répertoire contenant un tsconfig.jsonfichier, 
// // ou un chemin vers un .jsonfichier valide contenant les configurations.

// // Lorsque des fichiers d'entrée sont spécifiés sur la ligne de commande, tsconfig.jsonles fichiers sont ignorés.

// // Exemples
// // Exemples tsconfig.jsonde fichiers :

// // Utilisation de la filespropriété



// {
//   "compilerOptions": {
//     "module": "commonjs",
//     "noImplicitAny": true,
//     "removeComments": true,
//     "preserveConstEnums": true,
//     "sourceMap": true
//   },
//   "files": [
//     "core.ts",
//     "sys.ts",
//     "types.ts",
//     "scanner.ts",
//     "parser.ts",
//     "utilities.ts",
//     "binder.ts",
//     "checker.ts",
//     "emitter.ts",
//     "program.ts",
//     "commandLineParser.ts",
//     "tsc.ts",
//     "diagnosticInformationMap.generated.ts"
//   ]
// }



// {
//   "extends": "@tsconfig/node12/tsconfig.json",
//   "compilerOptions": {
//     "preserveConstEnums": true
//   },
//   "include": ["src/**/*"],
//   "exclude": ["**/*.spec.ts"]
// }