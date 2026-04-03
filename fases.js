const FASES = {
  1: {
    1: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 100 }
      ],
	  boss:false
    }
  },
  2: {
    1: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 100 }
      ]
    },
    2: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 100 },
        { tipo: 2, peso: 0 } //adicionais
      ],
	  boss:false
    }
  },

  3: {
    1: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ]
    },
	2: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ],
	  boss:false
    }
  },

  4: {
    1: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ]
    },
	2: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ],
	  boss:false
    }
  },

  5: {
    1: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ]
    },
	2: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ],
	  boss:false
    }
  },

  6: {
    1: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ]
    },
	2: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ],
	  boss:false
    }
  },

  7: {
    1: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ]
    },
	2: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 9001, peso: 100 }
      ],
	  aleatorio:true
    },
	3: {
      totalInimigos: 1,
      inimigosPossiveis: [
        { tipo: 1, peso: 60 },
        { tipo: 2, peso: 40 }
      ],
	  boss:false
    }
  }
};

 const UNIDADES_CONTADOR = [
    '', 'K', 'M', 'B', 'T',
    'Qa', 'Qi', 'Sx', 'Sp', 'Oc',
    'No', 'Dc', 'Ud', 'Dd', 'Td',
    'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd',
    'Nod', 'Vg', 'Uvg', 'Dvg', 'Tvg'
  ];

const ITENS_EQUIPAMENTOS = [
  { key: 'item-armadura', nome: 'Armadura', custo: 120 },
  { key: 'item-capacete', nome: 'Capacete', custo: 80 },
  { key: 'item-anel', nome: 'Anel', custo: 60 },
  { key: 'item-machado', nome: 'Machado', custo: 150 },
  { key: 'item-anel', nome: 'Amuleto', custo: 200 }
];

const ATRIBUTOS = [
  { key: 'atributo-forca', nome: 'Força', getValor: scene => scene.statusAtributos.forca },
  { key: 'atributo-forcaManual', nome: 'Força do Clique', getValor: scene => scene.statusAtributos.forcaManual },
  { key: 'atributo-velocidade', nome: 'Velocidade', getValor: scene => scene.statusAtributos.velocidade },
  { key: 'atributo-destreza', nome: 'Destreza', getValor: scene => scene.statusAtributos.destreza },
  { key: 'atributo-vitalidade', nome: 'Vitalidade', getValor: scene => scene.statusAtributos.vitalidade },
  { key: 'atributo-defesa', nome: 'Defesa', getValor: scene => scene.statusAtributos.defesa }
];
