/* Pronomen — generado por tools/build_pronomen_app.py desde tools/pronomen_data.py (no editar a mano). v1.0.1 */
window.PRON_DATA = {
"VERSION": "1.0.1",
"CASE": {
"N": {
"de": "Nominativ",
"q": "wer oder was?",
"col": "#b8322a",
"bg": "#fbe9e7",
"dot": "🔴",
"es": "¿quién o qué?"
},
"A": {
"de": "Akkusativ",
"q": "wen oder was?",
"col": "#1d7a3e",
"bg": "#e6f4ea",
"dot": "🟢",
"es": "¿a quién o qué?"
},
"D": {
"de": "Dativ",
"q": "wem?",
"col": "#2257b5",
"bg": "#e8effb",
"dot": "🔵",
"es": "¿a quién le…?"
}
},
"ROWS": [
{
"p": "ich",
"label": "ich",
"es": "yo",
"forms": [
"ich",
"mich",
"mir"
],
"ex": [
{
"de": "Ich bin neun Jahre alt.",
"es": "Tengo nueve años.",
"ctx": ""
},
{
"de": "Rufst du mich an?",
"es": "¿Me llamas?",
"ctx": ""
},
{
"de": "Kannst du mir helfen?",
"es": "¿Me puedes ayudar?",
"ctx": ""
}
]
},
{
"p": "du",
"label": "du",
"es": "tú",
"forms": [
"du",
"dich",
"dir"
],
"ex": [
{
"de": "Wie alt bist du?",
"es": "¿Cuántos años tienes?",
"ctx": ""
},
{
"de": "Ich sehe dich.",
"es": "Te veo.",
"ctx": ""
},
{
"de": "Wie geht es dir?",
"es": "¿Cómo estás?",
"ctx": ""
}
]
},
{
"p": "er",
"label": "er",
"es": "él (der)",
"forms": [
"er",
"ihn",
"ihm"
],
"ex": [
{
"de": "Er spielt Fußball.",
"es": "Él juega fútbol.",
"ctx": "der Bruder"
},
{
"de": "Ich finde ihn nicht.",
"es": "No lo encuentro.",
"ctx": "der Ball"
},
{
"de": "Ich helfe ihm.",
"es": "Le ayudo (a él).",
"ctx": "der Opa"
}
]
},
{
"p": "sie",
"label": "sie",
"es": "ella (die)",
"forms": [
"sie",
"sie",
"ihr"
],
"ex": [
{
"de": "Sie liest ein Buch.",
"es": "Ella lee un libro.",
"ctx": "die Schwester"
},
{
"de": "Ich sehe sie nicht.",
"es": "No la veo.",
"ctx": "die Katze"
},
{
"de": "Ich gebe ihr ein Geschenk.",
"es": "Le doy un regalo (a ella).",
"ctx": "die Oma"
}
]
},
{
"p": "es",
"label": "es",
"es": "neutro (das)",
"forms": [
"es",
"es",
"ihm"
],
"ex": [
{
"de": "Es ist klein.",
"es": "Es pequeño.",
"ctx": "das Baby"
},
{
"de": "Ich lese es.",
"es": "Lo leo.",
"ctx": "das Buch"
},
{
"de": "Ich gebe ihm Milch.",
"es": "Le doy leche.",
"ctx": "das Baby"
}
]
},
{
"p": "wir",
"label": "wir",
"es": "nosotros",
"forms": [
"wir",
"uns",
"uns"
],
"ex": [
{
"de": "Wir spielen im Park.",
"es": "Jugamos en el parque.",
"ctx": ""
},
{
"de": "Besuchst du uns?",
"es": "¿Nos visitas?",
"ctx": ""
},
{
"de": "Kommst du mit uns?",
"es": "¿Vienes con nosotros?",
"ctx": ""
}
]
},
{
"p": "ihr",
"label": "ihr",
"es": "ustedes (amigos, familia)",
"forms": [
"ihr",
"euch",
"euch"
],
"ex": [
{
"de": "Was macht ihr?",
"es": "¿Qué hacen ustedes?",
"ctx": ""
},
{
"de": "Ich höre euch nicht.",
"es": "No los oigo (a ustedes).",
"ctx": ""
},
{
"de": "Wie geht es euch?",
"es": "¿Cómo están ustedes?",
"ctx": ""
}
]
},
{
"p": "siepl",
"label": "sie",
"es": "ellos / ellas",
"forms": [
"sie",
"sie",
"ihnen"
],
"ex": [
{
"de": "Heute kommen sie.",
"es": "Hoy vienen ellos.",
"ctx": "die Kinder"
},
{
"de": "Ich rufe sie an.",
"es": "Los llamo.",
"ctx": "die Großeltern"
},
{
"de": "Ich spiele mit ihnen.",
"es": "Juego con ellos.",
"ctx": "die Freunde"
}
]
},
{
"p": "Sie",
"label": "Sie",
"es": "usted (con respeto)",
"forms": [
"Sie",
"Sie",
"Ihnen"
],
"ex": [
{
"de": "Wie heißen Sie?",
"es": "¿Cómo se llama usted?",
"ctx": ""
},
{
"de": "Ich verstehe Sie nicht.",
"es": "No le entiendo (a usted).",
"ctx": ""
},
{
"de": "Wie geht es Ihnen?",
"es": "¿Cómo está usted?",
"ctx": ""
}
]
}
],
"PISTA": [
{
"c": "N",
"de": "wer oder was?",
"words": "Wer spielt? → <b>Ich</b> spiele.<br>Was ist blau? → Der Pullover. <b>Er</b> ist blau.",
"say": "Wer spielt? Ich spiele. Was ist blau? Der Pullover. Er ist blau.",
"es": "¿Quién o qué? De quién o de qué se habla: quién hace algo («Ich spiele») o cómo es algo («Er ist blau»). Casi siempre está al lado del verbo."
},
{
"c": "A",
"de": "wen oder was?",
"words": "sehen · mögen · lieb haben · anrufen · besuchen · fragen · finden · hören · kennen · suchen · brauchen · essen · lesen<br>für → für <b>dich</b><br>der Ball → Ich finde <b>ihn</b> nicht.",
"say": "Ich sehe dich. Das ist für dich. Ich finde ihn nicht.",
"es": "¿A quién o qué? Personas: te veo, te llamo, te visito. Cosas: no lo encuentro (la pelota), lo leo (el libro). Después de «für» (para) también va Akkusativ."
},
{
"c": "D",
"de": "wem?",
"words": "helfen · danken · gefallen · gehören · schmecken · geben · zeigen · schenken · schreiben<br>mit · bei · von · zu → mit <b>dir</b> · zu <b>mir</b><br>Wie geht es <b>dir</b>?",
"say": "Ich helfe dir. Ich spiele mit dir. Kommst du zu mir? Wie geht es dir?",
"es": "¿A quién le…? Le / les / me / te: te ayudo, me gusta, es mío. Después de «mit, bei, von, zu» siempre va Dativ («Kommst du zu mir?» = ¿vienes a mi casa?). «Wie geht es …?» también."
}
],
"SAETZE": [
{
"de": "Wie geht es dir?",
"es": "¿Cómo estás?",
"c": "D"
},
{
"de": "Mir geht es gut.",
"es": "Estoy bien.",
"c": "D"
},
{
"de": "Wie geht es Ihnen?",
"es": "¿Cómo está usted?",
"c": "D"
},
{
"de": "Kannst du mir helfen?",
"es": "¿Me puedes ayudar?",
"c": "D"
},
{
"de": "Ich helfe dir.",
"es": "Te ayudo.",
"c": "D"
},
{
"de": "Das gefällt mir.",
"es": "Eso me gusta.",
"c": "D"
},
{
"de": "Gib mir bitte das Heft.",
"es": "Dame el cuaderno, por favor.",
"c": "D"
},
{
"de": "Das gehört mir.",
"es": "Eso es mío.",
"c": "D"
},
{
"de": "Kommst du mit uns?",
"es": "¿Vienes con nosotros?",
"c": "D"
},
{
"de": "Ich danke dir!",
"es": "¡Te lo agradezco!",
"c": "D"
},
{
"de": "Ich sehe dich.",
"es": "Te veo.",
"c": "A"
},
{
"de": "Ich rufe dich an.",
"es": "Te llamo.",
"c": "A"
},
{
"de": "Ich habe dich lieb.",
"es": "Te quiero mucho.",
"c": "A"
},
{
"de": "Ich mag ihn.",
"es": "Me cae bien (él).",
"c": "A"
},
{
"de": "Ich mag sie.",
"es": "Me cae bien (ella).",
"c": "A"
},
{
"de": "Besuchst du mich?",
"es": "¿Me visitas?",
"c": "A"
},
{
"de": "Das ist für dich.",
"es": "Esto es para ti.",
"c": "A"
}
],
"NOUNS": [
{
"g": "der",
"ex": "der Ball",
"forms": [
"er",
"ihn",
"ihm"
],
"say": [
"Er ist rot.",
"Ich finde ihn nicht.",
"Ich spiele mit ihm."
],
"es": "la pelota: «Es roja. No la encuentro. Juego con ella.»"
},
{
"g": "die",
"ex": "die Katze",
"forms": [
"sie",
"sie",
"ihr"
],
"say": [
"Sie ist klein.",
"Ich sehe sie.",
"Ich gebe ihr Milch."
],
"es": "la gata: «Es pequeña. La veo. Le doy leche.»"
},
{
"g": "das",
"ex": "das Baby",
"forms": [
"es",
"es",
"ihm"
],
"say": [
"Es schläft.",
"Ich sehe es.",
"Ich gebe ihm die Flasche."
],
"es": "el bebé: «Duerme. Lo veo. Le doy la pacha (el biberón).»"
},
{
"g": "pl",
"ex": "die Kinder",
"forms": [
"sie",
"sie",
"ihnen"
],
"say": [
"Sie lachen.",
"Ich rufe sie.",
"Ich spiele mit ihnen."
],
"es": "los niños: «Se ríen. Los llamo. Juego con ellos.»"
}
]
};
