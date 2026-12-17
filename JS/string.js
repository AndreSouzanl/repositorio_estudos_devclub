// Tipos de dados String (cadeia de caracteres) em JavaScript são usados para representar texto. Eles podem ser definidos usando aspas simples (' '), aspas duplas (" ") ou crases (` `) para template literals.

// Exemplos de declaração de strings:
let string1 = 'Olá, mundo!';
let string2 = "Olá, mundo!";
let string3 = `Olá, mundo!`;

console.log(string1); // Saída: Olá, mundo!
console.log(string2); // Saída: Olá, mundo!
console.log(string3); // Saída: Olá, mundo!

// Template literals permitem a interpolação de variáveis e expressões dentro de strings, usando a sintaxe ${expressão}.

let nome = 'André';
let idade = 30;
let mensagem = `Meu nome é ${nome} e eu tenho ${idade} anos.`;
console.log(mensagem); // Saída: Meu nome é André e eu tenho 30 anos.