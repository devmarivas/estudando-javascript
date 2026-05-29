const anuncios = [
    {
        anunciante: "Adulto Ney",
        anuncioAtivo: true,
        diasNoAr: 25,
        impressoes: 1600,
    },
        {
        anunciante: "Endrik",
        anuncioAtivo: true,
        diasNoAr: 15,
        impressoes: 800,
    },
        {
        anunciante: "Pai do Bebê",
        anuncioAtivo: false,
        diasNoAr: 0,
        impressoes: 0,
    },
        {
        anunciante: "Danilo Subiu Muito",
        anuncioAtivo: true,
        diasNoAr: 500,
        impressoes: 2500,
    },
        {
        anunciante: "Thiago Silva",
        anuncioAtivo: false,
        diasNoAr: 0,
        impressoes: 0,
    },
]

for (let i = 0; i < anuncios.length; i++) {
    if (anuncios[i].anuncioAtivo) {
        console.log(`Anúncio Ativo: ${anuncios[i].anunciante} - ${anuncios[i].diasNoAr} dias no ar`);
    }
}


function analisarAnuncio(anuncio) {
    if (anuncio.anuncioAtivo && anuncio.diasNoAr > 20 && anuncio.impressoes > 1000) {
        return "Alta chance de estar escalado";
    } else if (anuncio.anuncioAtivo && anuncio.diasNoAr > 20 && anuncio.impressoes < 1000) {
        return "Rodando mas sem tração";
    } else if (anuncio.anuncioAtivo && anuncio.diasNoAr <= 20) {
        return "Ainda em fase de aprendizado";
    } else {
        return "Anúncio pausado";
    }
}

function exibirRelatorio(anuncio) {
    const status = analisarAnuncio(anuncio);
    console.log(`Anunciante: ${anuncio.anunciante}`);
    console.log(`Dias no ar: ${anuncio.diasNoAr}`);
    console.log(`Impressões: ${anuncio.impressoes}`);
    console.log(`Status: ${status}`);
    console.log("---");
}

for (let i = 0; i < anuncios.length; i++) {
    exibirRelatorio(anuncios[i]);
}