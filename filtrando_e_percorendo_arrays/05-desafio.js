const anunciantes = [
    {
        nome: "João",
        anuncioAtivo: false,
        diasNoAr: 30,
        impressoes: 100
    },
        {
        nome: "Maria",
        anuncioAtivo: true,
        diasNoAr: 70,
        impressoes: 500
    },
        {
        nome: "Romeu",
        anuncioAtivo: false,
        diasNoAr: 10,
        impressoes: 1
    },
        {
        nome: "Julieta",
        anuncioAtivo: true,
        diasNoAr: 10,
        impressoes: 1500
    },
        {
        nome: "Napoleão",
        anuncioAtivo: true,
        diasNoAr: 50,
        impressoes: 300
    },
];

    const exibirRelatorio = anunciantes
    .filter(function(anunciante) {
        return anunciante.anuncioAtivo;
    })

    exibirRelatorio.forEach(function(anunciante){
        console.log(`O anuncio de ${anunciante.nome} está ativo a ${anunciante.diasNoAr} dias e tem ${anunciante.impressoes} impressões`);
    })