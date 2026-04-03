const gameState = {
  gold: 950,
  goldPerSecond: 0,
  lastTick: 0,
  interacao: 0, // 1 = inimigo, 2 = moeda
  fase: 7,
  subfase: 1,
  ascensao: 1
};

class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }
  
  preload() {
	  
	  this.load.json('dados_falas', 'js/falas.json');
	  this.load.font('Enchanted', 'css/fontes/EnchantedLand.otf', 'opentype');
	  
	  this.load.image('cenario', 'assets/cenario1.jpg');
	  this.load.image('mapa1', 'assets/mapa1.jpg');
	  this.load.image('castelo_2_1', 'assets/castelo_2_1.png');
	  this.load.image('castelo_2_2', 'assets/castelo_2_2.png');
	  
	  this.load.image('moeda', 'assets/moeda.png');
	  this.load.image('bau', 'assets/bau.png');
	  this.load.image('bau_a', 'assets/bau_a.png');
	  this.load.image('cabeca', 'assets/cabeca.png');
	  
	  this.load.image('item-armadura', 'assets/item-teste.png');
	  this.load.image('item-anel', 'assets/item-teste.png');
	  this.load.image('item-machado', 'assets/item-teste.png');
	  this.load.image('item-capacete', 'assets/item-teste.png');
	  
	  this.load.image('marcadorSubfase', 'assets/marcadorSubfase.png');
	  this.load.image('hexagono', 'assets/hexagono.png');	  
	  this.load.image('hexagono_boss', 'assets/hexagono_boss.png');	  
	  this.load.image('seta', 'assets/seta.png');	  
	  
	  this.load.image('btAtaque', 'assets/btAtaque.png');
	  this.load.image('btOptions', 'assets/btOptions.png');
	  this.load.image('particleDamage', 'assets/particleDamage.png');
	  	  
	  this.load.image('atributos', 'assets/atributos.png');
	  this.load.image('atributo-forca', 'assets/item-teste.png');
	  this.load.image('atributo-forcaManual', 'assets/item-teste.png');
	  this.load.image('atributo-velocidade', 'assets/item-teste.png');
	  this.load.image('atributo-destreza', 'assets/item-teste.png');
	  this.load.image('atributo-vitalidade', 'assets/item-teste.png');
	  this.load.image('atributo-defesa', 'assets/item-teste.png');
	  
	  this.load.image('dialogo-medieval', 'assets/dialogo-medieval.png');
	  
	  this.load.spritesheet('moedas', 'assets/moedas.png', {
		  frameWidth: 169,
		  frameHeight: 218
		});
	  
	  this.load.spritesheet('portal', 'assets/portal.png', {
		  frameWidth: 200,
		  frameHeight: 263
		});

	  this.load.spritesheet('legion', 'assets/legion_sprite.png', {
		frameWidth: 180,
		frameHeight: 180
	  });

	  this.load.spritesheet('estrela', 'assets/estrela_amarela.png', {
		frameWidth: 87,
		frameHeight: 90
	  });
	this.load.spritesheet('fumaca', 'assets/fumaca_sprite.png', {
	  frameWidth: 250,
	  frameHeight: 250
	});
	this.load.spritesheet('icones', 'assets/icones.png', {
	  frameWidth: 205,
	  frameHeight: 200
	});
	
	this.load.spritesheet('brilho', 'assets/brilhoEstrela_sprite.png', {
	  frameWidth: 31,
	  frameHeight: 31
	});
	
	this.load.atlas('spriteBtsIcons', 'assets/spriteBtsIcons.png', 'assets/spriteBtsIcons.json');
	
	this.load.atlas('spriteDungeon', 'assets/spriteDungeon.png', 'assets/spriteDungeon.json');
  }

   create() {
	  
	   // === VOLUMES ===
	  this.volumeMusica = 70;
	  this.volumeSFX = 70;
	  
	 // this.carregarProgresso();
	  this.createVariaveisDeControle();
	  this.debug = true;
	  this.createAtributosDoPlayer();
	  this.createEquipamentosDoPlayer();
	  this.createMapa();
	  return;
	  
	  this.createCenario();
	  this.createPortalIntro();
	  if(this.debug){
		this.createPersonagem();
		this.createAnimacoesGenericas();
	  }
  }
  
  createVariaveisDeControle(){
	  this.exibindoDialogo = false;
  }
  
  createMapa(){
	  this.containerMapa = this.add.container(0, 960 / 2);
	  
	  var mapa1 = this.add.image(0, 0, 'mapa1')
	  mapa1.setOrigin(0, 0.5);
	  //mapa1.setInteractive({draggable: true});
	  
	  var castelo_2_1 = this.add.image(240, -140, 'castelo_2_1');
	  castelo_2_1.setOrigin(0, 0.5);
	  //castelo_2_1.setInteractive({draggable: true});
	  
	  castelo_2_1.setInteractive()
	  .on('pointerdown', () => {
			this.clicouCastelo(0);
		});
	  
	  var sombra_castelo_2_1 = this.add.image(castelo_2_1.x, castelo_2_1.y, 'castelo_2_1')
	  .setTint(0x000000)
	  .setAlpha(0.3)
	  .setScale(1, 0.42)
	  .setOrigin(0, -1.0);
	  sombra_castelo_2_1.setFlipY(true);
	  
	  var castelo_2_2 = this.add.image(480, -190, 'castelo_2_2');
	  castelo_2_2.setOrigin(0, 0.5);
	  //castelo_2_1.setInteractive({draggable: true});
	  
	  castelo_2_2.setInteractive()
	  .on('pointerdown', () => {
			this.clicouCastelo(1);
		});
	  
	  var sombra_castelo_2_2 = this.add.image(castelo_2_2.x, castelo_2_2.y, 'castelo_2_2')
	  .setTint(0x000000)
	  .setAlpha(0.3)
	  .setScale(1, 0.42)
	  .setOrigin(0, -1.0);
	  sombra_castelo_2_2.setFlipY(true);
	  
	  this.containerMapa.add([mapa1, sombra_castelo_2_1, castelo_2_1, sombra_castelo_2_2, castelo_2_2]);
	  this.containerMapa.setSize(1880, 720);
	  this.containerMapa.setInteractive({draggable: true});
	  
	  const limiteDireito = 500 - 1280
	  const limiteEsquerdo = 0;
	  
	  this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
		  if(gameObject === this.containerMapa){
			gameObject.x = Phaser.Math.Clamp(dragX, limiteDireito, limiteEsquerdo);
			const fatorParalaxe = 0.05;
			castelo_2_1.x = 240 - (gameObject.x * fatorParalaxe);
			sombra_castelo_2_1.x = 240 - (gameObject.x * fatorParalaxe);
		  }
	  });
	  this.containerMapa.x = -400
  }
  
  clicouCastelo(castelo){
	  if(castelo == 0)
		this.entrarFadeTrocaCena(this.casteloCombateSelecionado.bind(this));
	  else if(castelo == 1)
		this.entrarFadeTrocaCena(this.casteloHabilidadesSelecionado.bind(this));
  }
  
  casteloHabilidadesSelecionado(){
	  this.containerMapa.destroy();
	  //this.toggleTelaEquipamentos();
	  this.criarTelaAtributos();
	  this.toggleTelaAtributos();
	  this.createMoeda("castelo");	  
	  this.btBack = this.add.sprite(540/2, 700, 'spriteBtsIcons', 'btBack');
	  this.btBack.setOrigin(0.5);
	  this.btBack.setInteractive()
	  .on('pointerdown', () => {
			this.entrarFadeTrocaCena(this.casteloHabilidadesRetornar.bind(this));
			//this.toggleTelaAtributos();			
		});
  }
  
  casteloHabilidadesRetornar(){
	  this.toggleTelaAtributos();
	  this.btBack.destroy();
	  this.createMapa();
  }
  
  casteloCombateSelecionado(){
	  this.containerMapa.destroy();
	  this.iniciarCenarioDeCombate();
  }
  
  iniciarCenarioDeCombate(){
	  this.createCenario();
	  this.createPortalIntro();
	  if(this.debug){
		this.createPersonagem();
		this.createAnimacoesGenericas();
	  }
  }
  
  createAnimacoesGenericas(){
	  if (!this.anims.exists('fumaca_explosao')) {
		  this.anims.create({
			key: 'fumaca_explosao',
			frames: this.anims.generateFrameNumbers('fumaca', {
			  start: 0,
			  end: 3
			}),
			frameRate: 12,
			repeat: 0
		  });
		}
  }
  
  createPortalIntro(){
	  this.portal = this.add.sprite(140, 160, 'portal').setOrigin(0.5, 0.5);
	  
		this.tweens.add({
		  targets: this.portal,
		  angle: 360,
		  duration: 1000,
		  repeat: -1
		});
		if (!this.anims.exists('portal_entrada')) {
		  this.anims.create({
			key: 'portal_entrada',
			frames: this.anims.generateFrameNumbers('portal', {
			  start: 0,
			  end: 5
			}),
			frameRate: 5,
			repeat: 0
		  });

		  this.anims.create({
			key: 'portal_loop',
			frames: this.anims.generateFrameNumbers('portal', {
			  frames: [4, 5]
			}),
			frameRate: 6,
			repeat: -1
		  });

		  this.anims.create({
			key: 'portal_saida',
			frames: this.anims.generateFrameNumbers('portal', {
			  start: 5,
			  end: 0
			}),
			frameRate: 4,
			repeat: 0
		  });
		}
		this.ativarPortal(500); // fica 3s aberto

  }
  
  ativarPortal(tempoPermanencia = 2000) {
	  this.portal.play('portal_entrada');

	  this.portal.once('animationcomplete-portal_entrada', () => {
		  if(!this.debug){
		    this.createPersonagem();
			this.createAnimacoesGenericas();
		  }
		
		this.portal.play('portal_loop');

		this.time.delayedCall(tempoPermanencia, () => {
		  this.portal.stop();
		  this.portal.play('portal_saida');
		   this.portal.once('animationcomplete-portal_saida', () => {
			   this.portal.stop();
			   this.portal.destroy();
		   });
		});
	  });
	}

  
  createCenario() {
	  this.subfaseAtual = null;
	  var cenario = this.add.image(0, 0, 'cenario')
	  .setOrigin(0, 0)
	  .setDisplaySize(this.scale.width, this.scale.height);	  
  }
  
	surgirDoPortal(player) {
	  player.setScale(0.8, 0.05);
	  player.setAlpha(0);

	  this.tweens.add({
		targets: player,
		scaleX: 1,
		scaleY: 1.2,
		alpha: 1,
		duration: 280,
		ease: 'Expo.Out',
		onComplete: () => {
		  this.tweens.add({
			targets: player,
			scaleY: 1,
			duration: 440,
			ease: 'Quad.Out'
		  });
		}
	  });
	}
	
	imagePlayerSetFrame(frame){
		this.imagePlayer.setFrame(frame);
		this.sombraPersonagem.setFrame(frame);
	}
	
	imagePlayerAnimPlay(animacao){
		
		this.imagePlayer.play(animacao);
		this.sombraPersonagem.play(animacao);
	}
	
	createAtributosDoPlayer(){
		this.statusAtributos = {};
		this.statusAtributos.forca = 50;
		this.statusAtributos.forcaManual = 1;
		this.statusAtributos.velocidade = 1;
		this.statusAtributos.destreza = 1;
		this.statusAtributos.vitalidade = 20;
		this.statusAtributos.defesa = 1;
		this.statusAtributos.xp = 1;
		this.statusAtributos.nivel = 1;
		this.statusAtributos.xpNecessarioParaPassarDeNivel = this.statusAtributos.nivel * 5 * gameState.ascensao;
	}
	
	createEquipamentosDoPlayer(){
		this.statusEquipamentos = {};
		this.statusEquipamentos.armadura = 1;
		this.statusEquipamentos.capacete = 1;
		this.statusEquipamentos.anel = 1;
		this.statusEquipamentos.machado = 1;
		this.statusEquipamentos.amuleto = 1;
	}
	
  createPersonagem(){
	this.imagePlayer = this.add.sprite(0, /*850*/ 0, 'legion');
	this.sombraPersonagem = this.add.sprite(0, 58, 'legion')
	  .setTint(0x000000)
	  .setAlpha(0.1)
	  .setScale(1, 0.35)
	  .setOrigin(0.5);
	  
	this.sombraPersonagem.setFlipY(true);
	this.player = this.add.container(50, /*850*/ 220, [this.sombraPersonagem, this.imagePlayer]);
	
	this.imagePlayer.setOrigin(0, 1); // canto inferior esquerdo
	this.sombraPersonagem.setOrigin(0, 1); // canto inferior esquerdo
	this.imagePlayerSetFrame(43);

	this.statusAtributos.pontosDeVida = this.statusAtributos.forca + this.statusAtributos.velocidade + this.statusAtributos.destreza + this.statusAtributos.defesa + (this.statusAtributos.vitalidade*3)
	
	this.statusAtributos.pontosDeVida = 2; //teste
	
	if (localStorage.getItem('saveGame')) {
		  console.log('Save encontrado!');
		   const data = localStorage.getItem('saveGame');
		   const saveData = JSON.parse(data);
			  
		  if (saveData.statusAtributos) {
			  if(saveData.statusAtributos.forca != 0){
				this.statusAtributos.forca = saveData.statusAtributos.forca ?? this.statusAtributos.forca;
				this.statusAtributos.forcaManual = saveData.statusAtributos.forcaManual ?? this.statusAtributos.forcaManual;
				this.statusAtributos.velocidade = saveData.statusAtributos.velocidade ?? this.statusAtributos.velocidade;
				this.statusAtributos.destreza = saveData.statusAtributos.destreza ?? this.statusAtributos.destreza;
				this.statusAtributos.vitalidade = saveData.statusAtributos.vitalidade ?? this.statusAtributos.vitalidade;
				this.statusAtributos.defesa = saveData.statusAtributos.defesa ?? this.statusAtributos.defesa;
			  }
		  }
		} else {
		  console.log('Nenhum save encontrado.');
	}

	this.surgirDoPortal(this.player);

	this.anims.create({
	  key: 'legion_idle',
	  frames: this.anims.generateFrameNumbers('legion', {
		frames: [0, 1]
	  }),
	  frameRate: 2,
	  repeat: -1
	});
	this.anims.create({
	  key: 'legion_jump_start',
	  frames: this.anims.generateFrameNumbers('legion', { frames: [40, 41] }),
	  frameRate: 12,
	  repeat: 0
	});
	this.anims.create({
	  key: 'legion_attack',
	  frames: this.anims.generateFrameNumbers('legion', {
		frames: [11, 12, 0]
	  }),
	  frameRate: 6,
	  repeat: 0
	});
	this.anims.create({
	  key: 'legion_apanha',
	  frames: this.anims.generateFrameNumbers('legion', {
		frames: [61, 1]
	  }),
	  frameRate: 6,
	  repeat: 0
	});
	this.anims.create({
	  key: 'legion_derrotado',
	  frames: this.anims.generateFrameNumbers('legion', {
		frames: [61, 46, 47, 48]
	  }),
	  frameRate: 6,
	  repeat: 0
	});
	this.anims.create({
	  key: 'legion_reergue',
	  frames: this.anims.generateFrameNumbers('legion', {
		frames: [48,50, 48, 50, 51, 52, 53, 54, 55, 56]
	  }),
	  frameRate: 6,
	  repeat: 0
	});
	this.anims.create({
	  key: 'legion_comemora',
	  frames: this.anims.generateFrameNumbers('legion', {
		frames: [34, 35,34,34,35,34,34,35]
	  }),
	  frameRate: 6,
	  repeat: 0
	});
	var duracaoQueda = 1600;
	if(this.debug){
		duracaoQueda = 200;
	}
	this.tweens.add({
	  targets: this.player,
	  y: 770,
	  duration: duracaoQueda,
	  ease: 'Expo.easeIn',
	  onStart: () => {
		this.imagePlayerSetFrame(44); // no ar descendo
	  },
	  onComplete: () => {
		  //this.player.play('legion_idle');
		  this.imagePlayerAnimPlay('legion_idle');
		   this.time.delayedCall(150, () => {
			
			this.player.encontros = [2,51, 99];
			//this.sorteiaEncontro();
			this.personagemPronto();
		   });
	  }
	});
  }
  
  personagemPronto() {
	this.createUI();
	this.createUpgradeSystem();
	this.createProductionTimer();
	this.criarTelaOptions()
	this.criarTelaEquipamentos();
	this.criarTelaInventario();
	this.criarTelaAtributos();
	this.criarIndicadorSubfases(gameState.fase, gameState.subfase);
	this.verificarSeHaDialogoAntesSubFase();
	//this.carregarSubfase();	  
  }
  
  verificarSeHaDialogoAntesSubFase(){
	  //this.verificarAcoesDisponiveisParaJogador();
	  var temDialogo = this.exibirDialogo(gameState.fase);
	  console.log("temDialogo: ");
	  console.log(temDialogo);
	  
	  if(!temDialogo)
		this.carregarSubfase();
	  
  }
  
  //verificarAcoesDisponiveisParaJogador(){
  
  carregarSubfase() {
	  const dados = FASES[gameState.fase][gameState.subfase];
      this.MAX_FASES = Object.keys(FASES).length;
	  
	  if(dados.aleatorio){
		  console.log("tem encontro aleatorio tipo: ");
		  console.log(dados);
		  
		  this.subfaseAtual = {
			restantes: dados.totalInimigos,
			inimigosPossiveis: dados.inimigosPossiveis
		  };
		  this.spawnAleatorioSubfase();
		  this.atualizarMarcadorSubfase(gameState.fase, gameState.subfase);
		  this.aparecerBau();
		  this.sumirBotaoAtaque();
		  //this.aparecerBtAtributos();
	  }
	  else{
		  this.sumirBau();
		  //this.sumirBtAtributos();
		  this.subfaseAtual = {
			restantes: dados.totalInimigos,
			inimigosPossiveis: dados.inimigosPossiveis
		  };
		  
		  this.spawnInimigoSubfase();
		  this.atualizarMarcadorSubfase(gameState.fase, gameState.subfase);
	  }
	}
	
	atualizarMarcadorSubfase(faseAtual, subfaseAtual) {
	  const totalSubfases = Object.keys(FASES[faseAtual]).length;
	  
	  const esquerdaX = 80;
	  const direitaX = this.scale.width - 80;
	  const larguraTrilho = direitaX - esquerdaX;

	  const progresso = (subfaseAtual - 1) / (totalSubfases - 1);
	  const novoX = esquerdaX + progresso * larguraTrilho;

	  this.tweens.add({
		targets: this.marcadorSubfase,
		x: novoX,
		duration: 400,
		ease: 'Sine.easeInOut'
	  });
	}

  
  passarSubfase(){
	  const faseAtual = FASES[gameState.fase];
	  
	  if (faseAtual[gameState.subfase + 1]) {
		gameState.subfase++;
		console.log("passar fase para: " + gameState.subfase);
		this.carregarSubfase();
	  } else {
		this.abrirParaPassarFase();
	  }	  
  }
  
  criarIndicadorSubfases(faseAtual, subfaseAtual) {
	  if(this.containerIndicadorSubfase) this.containerIndicadorSubfase.destroy();
	  const subfases = Object.keys(FASES[faseAtual]).map(n => parseInt(n));
	  const totalSubfases = subfases.length;

	  const topoY = 40;
	  const esquerdaX = 80;
	  const direitaX = this.scale.width - 80;
	  	
		//this.containerIndicadorSubfase = {};
		
	  // hexágonos intermediários
	  if(subfases == 1){
		  /*console.log("1 subfase");
		  const textureKey = subfases[0].boss ? 'hexagono_boss' : 'hexagono';
		  const hex = this.add.image(540/2, topoY, textureKey)
			  .setScale(0.15)
			  .setAlpha(0.6);
		   this.containerIndicadorSubfase = this.add.container(0, 0, hex);
		   */
	  }
	  else{
		  const larguraTrilho = direitaX - esquerdaX;

		  // trilho
		  const trilho = this.add.rectangle(
			esquerdaX,
			topoY,
			larguraTrilho,
			10,
			0x3a2a1a,
			0.8
		  ).setOrigin(0, 0.5);
		  console.log("+ de 1 subfase");
		  // hexágono inicial
		const hexInicio = this.add.image(esquerdaX, topoY, 'hexagono');
		
		// hexágono final
		const dados = FASES[gameState.fase][subfases.length].boss;
		
		console.log("dados:");
		console.log(dados);
		const textureKeyFim = dados
		  ? 'hexagono_boss'
		  : 'hexagono';

		const hexFim = this.add.image(direitaX, topoY, textureKeyFim)
		
		hexInicio.setScale(0.25);
		hexFim.setScale(0.25);
		
		this.containerIndicadorSubfase = this.add.container(0, 0, [trilho, hexInicio, hexFim]);
		
		  subfases.forEach((sub, index) => {
			if (index === 0 || index === totalSubfases - 1) return;

			const progresso = index / (totalSubfases - 1);
			const x = esquerdaX + progresso * larguraTrilho;
			
			const textureKey = sub.boss ? 'hexagono_boss' : 'hexagono';
			
			const hex = this.add.image(x, topoY, textureKey)
			  .setScale(0.15)
			  .setAlpha(0.6);
			  
			  this.containerIndicadorSubfase.add(hex);
		  });
	  
		  // marcador de subfase atual
		  const progressoAtual = (subfaseAtual - 1) / (totalSubfases - 1);
		  const marcadorX = esquerdaX + progressoAtual * larguraTrilho;

		  this.marcadorSubfase = this.add.image(
			marcadorX,
			topoY - 25,
			'marcadorSubfase'
		  );
		  this.marcadorSubfase.setScale(0.5);
		  this.containerIndicadorSubfase.add(this.marcadorSubfase);	
		   this.containerIndicadorSubfase.y = 40;
	  }
	
	}

  
	abrirParaPassarFase() {
		// 1️⃣ Comemora fim da fase
		this.comemorarFimFase();
		this.aparecerBau();
		this.sumirBotaoAtaque();
		
		// 2️⃣ Cria botão "Avançar" centralizado
		const centerX = this.cameras.main.centerX;
		const centerY = this.cameras.main.centerY;

		// 1. Definições de Estilo e Cores (As mesmas da reestilização anterior)
		const corPapelNormal = 0xd9c5a3;     // Bege Papiro (Cor base)
		const corPapelHover = 0xe9d5b3;      // Papiro um pouco mais claro (efeito hover)
		const corBordaExterna = 0x3d2b1f;    // Marrom ferro escuro
		const corBordaInterna = 0x8b5a2b;     // Bronze envelhecido

		// 2. Container do botão
		const btnAvancarContainer = this.add.container(centerX, centerY + 400).setDepth(100);

		// 3. Graphics para criar a Moldura do Botão
		// Em vez de usar add.rectangle, desenhamos a moldura em camadas
		const btnGraphics = this.add.graphics();
		const larguraBtn = 180;
		const alturaBtn = 50;
		// Centralizamos o desenho no (0,0) do container
		const posX = -larguraBtn / 2;
		const posY = -alturaBtn / 2;

		// --- CAMADA 1: A Borda Externa (O "Peso" de ferro) ---
		btnGraphics.fillStyle(corBordaExterna, 1);
		btnGraphics.fillRoundedRect(posX - 3, posY - 3, larguraBtn + 6, alturaBtn + 6, 4);

		// --- CAMADA 2: O Fundo do Papel (Papiro) ---
		btnGraphics.fillStyle(corPapelNormal, 1);
		btnGraphics.fillRoundedRect(posX, posY, larguraBtn, alturaBtn, 2);

		// --- CAMADA 3: Moldura Interna (Detalhe de bronze) ---
		btnGraphics.lineStyle(1.5, corBordaInterna, 0.7);
		btnGraphics.strokeRect(posX + 4, posY + 4, larguraBtn - 8, alturaBtn - 8);

		btnAvancarContainer.add(btnGraphics);

		// 4. Área de Clique Invisível (HitArea)
		// Como o Graphics não é interativo por si só, precisamos de um shape invisível para capturar o clique
		const hitArea = this.add.rectangle(0, 0, larguraBtn, alturaBtn, 0x000000, 0)
			.setOrigin(0.5)
			.setInteractive({ useHandCursor: true });
		btnAvancarContainer.add(hitArea);


		// 5. Texto do botão
		// Usaremos uma cor de texto mais escura para o fundo claro do papiro
		const btnText = this.add.text(0, 0, 'Avançar', {
			fontFamily: 'Enchanted',
			fontSize: '28px',
			color: '#1a1a1a' // Quase preto para o papiro
			//fontStyle: 'Regular'
		}).setOrigin(0.5);

		btnAvancarContainer.add(btnText);


		// 6. Lógica de Hover / Toque (Agora no hitArea)
		// Para o hover, vamos apenas "clarear" o papiro interno mantendo a borda
		hitArea.on('pointerover', () => {
			btnGraphics.clear(); // Limpa o desenho anterior
			
			// Repete o desenho da borda externa
			btnGraphics.fillStyle(corBordaExterna, 1);
			btnGraphics.fillRoundedRect(posX - 3, posY - 3, larguraBtn + 6, alturaBtn + 6, 4);
			
			// Desenha o fundo com a cor de HOVER
			btnGraphics.fillStyle(corPapelHover, 1);
			btnGraphics.fillRoundedRect(posX, posY, larguraBtn, alturaBtn, 2);
			
			// Repete a borda interna
			btnGraphics.lineStyle(1.5, corBordaInterna, 0.7);
			btnGraphics.strokeRect(posX + 4, posY + 4, larguraBtn - 8, alturaBtn - 8);
			
			// Adiciona um pequeno Tween de pulsação no texto para o hover
			this.tweens.add({ targets: btnText, scaleX: 1.1, scaleY: 1.1, duration: 100 });
		});

		hitArea.on('pointerout', () => {
			btnGraphics.clear(); // Restaura o desenho original
			
			// Repete o desenho original exato (CAMADA 1, 2, 3)
			btnGraphics.fillStyle(corBordaExterna, 1);
			btnGraphics.fillRoundedRect(posX - 3, posY - 3, larguraBtn + 6, alturaBtn + 6, 4);
			
			btnGraphics.fillStyle(corPapelNormal, 1);
			btnGraphics.fillRoundedRect(posX, posY, larguraBtn, alturaBtn, 2);
			
			btnGraphics.lineStyle(1.5, corBordaInterna, 0.7);
			btnGraphics.strokeRect(posX + 4, posY + 4, larguraBtn - 8, alturaBtn - 8);
			
			// Restaura o tamanho do texto
			this.tweens.add({ targets: btnText, scaleX: 1, scaleY: 1, duration: 100 });
		});


		// 7. Clique: avança fase e remove botão
		hitArea.on('pointerdown', () => {
			// Adiciona um pequeno efeito visual de "pressionado"
			btnAvancarContainer.setScale(0.9);
			
			this.time.delayedCall(50, () => {
				btnAvancarContainer.destroy();
				this.avancarFase();
			});
		});
	}
	
	avancarFase(){
		// Incrementa fase e reseta subfase
		gameState.fase++;
		gameState.subfase = 1;
		
		this.verificarSeTemMaisFase();
	}
	
	verificarSeTemMaisFase(){
		//numeroDeFases = Object.keys(FASES).length;
		if(this.MAX_FASES < gameState.fase){
			this.ascenderJogador();
		}
		else{
			// Carrega a subfase
			this.criarIndicadorSubfases(gameState.fase, gameState.subfase);
			//this.carregarSubfase();
			this.verificarSeHaDialogoAntesSubFase();
		}
	}
	
	ascenderJogador(){
		console.log("ascensao!");
		gameState.ascensao++;
		gameState.fase = 2;
		this.criarIndicadorSubfases(gameState.fase, gameState.subfase);
		this.verificarSeHaDialogoAntesSubFase();
	}

  
  comemorarFimFase(){
	   this.imagePlayerAnimPlay('legion_comemora');
	   console.log("sem mais fases!");
  }
  
  apanha(){
	   this.imagePlayerAnimPlay('legion_apanha');
  }
  
  derrotado(){
	  //this.cameras.main.shake(250, 0.002);
	  if (this.timerAtaqueLegion) {
			this.timerAtaqueLegion.remove(false);
			this.timerAtaqueLegion = null;
		}
	  if (this.inimigoPreparaAtaque) {
			this.inimigoPreparaAtaque.remove(false);
			this.inimigoPreparaAtaque = null;
		}
		
		this.time.delayedCall(1000, () => {
		  //this.apagarCenaDeCombate();
		  this.entrarFadeTrocaCena(this.createMapa.bind(this));
	  });
		
	  this.imagePlayerAnimPlay('legion_derrotado');
	  this.imagePlayer.once('animationcomplete-legion_derrotado', () => {
		  console.log("reerguer?");
		//this.reergue();
	  });
  }
  
  reergue(){
	  this.imagePlayerAnimPlay('legion_reergue');
	  console.log("recomeçando!");
  }
  
  //apagarCenaDeCombate(){
	entrarFadeTrocaCena(chamarFuncao) {
	  let fadeRect = this.add.rectangle(0, 0, 540, 960, 0x000000);
		fadeRect.setOrigin(0, 0);
		fadeRect.setAlpha(0); // Começa invisível
		fadeRect.setDepth(1500); // Garante que fique acima de tudo

		// 2. Criar a animação (Tween)
		this.tweens.add({
			targets: fadeRect,
			alpha: 1,            // Vai até a opacidade total
			duration: 500,       // Tempo para escurecer (0.5 seg)
			ease: 'Linear',
			hold: 100,           // Pequena pausa com a tela toda preta
			yoyo: true,          // Faz o caminho de volta (regride de 1 a 0)
			
			onUpdate: (tween) => {
				// No exato momento em que o alpha chega em 1 (ponto alto do yoyo)
				if (tween.progress >= 0.5 && !this.limpezaFeita) {
					this.limpezaFeita = true; // Flag para não repetir o comando no progresso
					 this.children.removeAll(true);
					 chamarFuncao();
					 fadeRect.setDepth(1501); // Garante que fique acima de tudo
					console.log("Cena limpa no auge do fade!");
				}
			},
			
			onComplete: () => {
				fadeRect.destroy();  // Remove o retângulo da memória ao terminar
				this.limpezaFeita = false; // Reseta a flag para a próxima vez
				
			}
		});
	 
  }
  
  spawnAleatorioSubfase() {	  
	  if (this.subfaseAtual.restantes <= 0) {
		  this.passarSubfase();
		  return;
	  }

	  const atributosInimigo = this.sortearTipo(this.subfaseAtual.inimigosPossiveis);
		
		//const tipo = atributosInimigo.tipo;
		
	  this.subfaseAtual.restantes--;

	  //this.createInimigo(tipo);
	  this.createAleatorio(atributosInimigo);
	}
	
	spawnInimigoSubfase() {	  
	  if (this.subfaseAtual.restantes <= 0) {
		  this.passarSubfase();
		  return;
	  }

	  const atributosInimigo = this.sortearTipo(this.subfaseAtual.inimigosPossiveis);
		
		//const tipo = atributosInimigo.tipo;
		
	  this.subfaseAtual.restantes--;

	  //this.createInimigo(tipo);
	  this.createInimigo(atributosInimigo);
	}
	
	sortearTipo(lista) {
	  const total = lista.reduce((s, i) => s + i.peso, 0);
	  let r = Phaser.Math.Between(1, total);

	  for (const item of lista) {
		r -= item.peso;
		if (r <= 0) return item;
	  }
	}

  ativarIdleLegion(){
	  this.imagePlayerAnimPlay('legion_idle');
  }
  
	interromperAtaqueLegion() {
		console.log("interromper ataque");
		if (this.timerAtaqueLegion) {
			this.timerAtaqueLegion.remove(false);
			this.timerAtaqueLegion = null;
		}

		// garante estado visual correto
		this.imagePlayerAnimPlay('legion_idle');		
	}

	ativarAtaqueLegion() {
		console.log("ativar Ataque Legion");
		if(gameState.interacao == 0) return;
	  // ataque começa
	  //this.player.play('legion_attack');
	   this.imagePlayerAnimPlay('legion_attack');
	  this.time.delayedCall(210, () => {
		  if(this.enemy) {
			if(this.enemy.hpBg) {
				this.aplicarGolpe();
			}
		  }
	  });

	  // volta pro idle quando a animação termina
	  this.imagePlayer.once('animationcomplete-legion_attack', () => {
		 this.imagePlayerAnimPlay('legion_idle');
	  });

	  // agenda o próximo ataque baseado na velocidade atual
	  const tempoProximoAtaque = 1000 / this.statusAtributos.velocidade;
		console.log("vai dar próximo?");
	  this.timerAtaqueLegion = this.time.delayedCall(
		tempoProximoAtaque,
		() => {
			console.log("deu próximo?");
		  this.ativarAtaqueLegion();
		}
	  );
	}
	
	aplicarGolpeManual(){
		console.log("golpe manual");
		
			this.receberDano(1);
	}
  
  aplicarGolpe(){
	  this.exibirImpactoChute(this.enemy);
	  this.receberDano(0);
  }
  
  exibirImpactoChute(inimigo) {
    // 1. Onda de Impacto Direcional (Arco de Energia)
    const kickWave = this.add.graphics();
    
    // Cor: Amarelo brilhante ou Laranja (energia cinética)
    const corChute = 0xffaa00; 
    kickWave.fillStyle(corChute, 1);
    
    // Desenha um arco (fatia de pizza)
    // Começa pequeno (raio 10px), angulo de 120 graus virado para a direita (0 a 120)
    kickWave.slice(0, 0, 10, Phaser.Math.DegToRad(0), Phaser.Math.DegToRad(120), false);
    kickWave.fillPath();
    
    // Posiciona no ponto de impacto (um pouco à frente do centro do inimigo)
    kickWave.x = inimigo.x + 30;
    kickWave.y = inimigo.y;

    // 2. Animação da Onda (Violenta e Projetada)
    // Usamos 'Expo.out' para começar EXTREMAMENTE rápido e frear brusco
    this.tweens.add({
        targets: kickWave,
        alpha: 0,
        // Expande o arco brutalmente na horizontal (X) para 20 vezes o tamanho original
        scaleX: 20, 
        // Expande menos na vertical (Y) para manter a forma direcional
        scaleY: 8,
        // Projeta o arco para a frente (no X)
        x: kickWave.x - 20, 
        duration: 500, // Muito rápido, é um estalo
        ease: 'Expo.out', 
        onComplete: () => {
            kickWave.destroy(); // Limpa da memória
        }
    });
}
  
  exibirImpactoSoco(inimigo) {
    // 1. Onda de Choque Central (Círculo Brilhante)
    const shockwave = this.add.graphics();
    
    // Cor: Branco brilhante ou Amarelo claro (energia do impacto)
    const corSoco = 0xff00ff; 
    shockwave.fillStyle(corSoco, 1);
    
    // Desenha um círculo inicial pequeno (10px de raio)
    shockwave.fillCircle(0, 0, 5); 
    
    // Posiciona exatamente no centro do inimigo
    shockwave.x = inimigo.x;
    shockwave.y = inimigo.y;

    // 2. Animação da Onda (Violenta e Rápida)
    // Usamos 'Expo.out' para começar EXTREMAMENTE rápido e frear brusco
    this.tweens.add({
        targets: shockwave,
        alpha: 0,
        // Expande o círculo 15 vezes o tamanho original (vai de 10px para 150px de raio)
        scaleX: 15, 
        scaleY: 15,
        duration: 150, // Muito rápido, é um estalo
        ease: 'Expo.out', 
        onComplete: () => {
            shockwave.destroy(); // Limpa da memória
        }
    });
}
  
  exibirImpactoMachado(inimigo) {
    // 1. Criamos um objeto de Graphics "volátil"
    // Usamos 'preendido' (fill) em vez de 'linha' (lineStyle)
    const impacto = this.add.graphics();
    
    // Cor: Vermelho escuro/sangue ou um cinza chumbo
    // Vou usar um vermelho sangue escuro para dar a pegada "grotesca"
    const corImpacto = 0x880000; 
    impacto.fillStyle(corImpacto, 1); // Cor, Alpha

    // 2. Desenhamos a "massa" do impacto (um polígono irregular)
    // As coordenadas são RELATIVAS ao centro do Graphics, que moveremos para o inimigo
    impacto.beginPath();
    impacto.moveTo(-50, -30); // Ponto superior esquerdo (largo)
    impacto.lineTo(50, -10);  // Ponto superior direito (estreito, simulando direção)
    impacto.lineTo(30, 40);   // Ponto inferior direito
    impacto.lineTo(-40, 50);  // Ponto inferior esquerdo (largo)
    impacto.closePath();
    impacto.fillPath();

    // Posicionamos o Graphics sobre o inimigo
    impacto.x = inimigo.x;
    impacto.y = inimigo.y;
    
    // Rotacionamos levemente para dar o ângulo do "golpe de cima para baixo"
    impacto.angle = -20; 

    // 3. Animamos o desvanecimento com "Peso"
    // Usamos 'Power3' para um easing que começa rápido e freia bruscamente
    this.tweens.add({
        targets: impacto,
        alpha: 0,
        // Em vez de crescer, ele se "esmaga" levemente na vertical (Y)
        scaleY: 0.2, 
        // E expande um pouquinho na horizontal (X) como se espalhasse o impacto
        scaleX: 1.2,
        duration: 250, // Um pouco mais lento que o slash fino
        ease: 'Power3', 
        onComplete: () => {
            impacto.destroy(); // Limpa da memória
        }
    });
}
  
  exibirEfeitoCorte(inimigo) {
		// 1. Criamos um objeto de Graphics "volátil"
		const slash = this.add.graphics();
		
		// Definimos uma cor (ex: branco brilhante ou azul aço)
		const corCorte = 0xffffff;
		slash.lineStyle(4, corCorte, 1);

		// 2. Desenhamos uma curva simples (simulando a trajetória da lâmina)
		// Usamos coordenadas relativas ao centro do inimigo
		const x = inimigo.x;
		const y = inimigo.y;
		
		slash.beginPath();
		slash.moveTo(x - 40, y - 20); // Início do corte
		slash.lineTo(x + 40, y + 20); // Fim do corte
		slash.strokePath();

		// 3. Animamos o desaparecimento (Fade e Escala)
		this.tweens.add({
			targets: slash,
			alpha: 0,
			scaleX: 1.5, // O corte "se espalha" enquanto some
			duration: 200,
			ease: 'Power2',
			onComplete: () => {
				slash.destroy(); // Limpa da memória
			}
		});
	}
  
  receberDano(modo) {
	  var forcaAplicada = 
	  (modo == 0 ? this.statusAtributos.forca : this.statusAtributos.forcaManual);
	  
	  this.enemy.vida -= forcaAplicada;
	  this.atualizarBarraVida(this.enemy);
	  this.mostrarParticleDano(this.enemy);
	  const direcao = this.enemy.flipX ? 1 : -1; // empurra pra trás correto

	  this.tweens.add({
		targets: this.enemy,
		x: this.enemy.x - (20 * direcao),
		duration: 80,
		ease: 'Quad.Out',
		yoyo: true
	  });
	  
	  this.verificarVidaInimigo();
	}
	
	mostrarParticleDano(inimigo) {
	  const particle = this.add.image(
		inimigo.x,
		inimigo.y - 40,
		'particleDamage'
	  );

	  particle.setScale(0.8);

	  this.tweens.add({
	targets: particle,
	  y: particle.y - 25,
	  alpha: { from: 1, to: 0 },
	  duration: 200,
	  ease: 'Sine.Out'
	  });
	}

  
  verificarVidaInimigo(){
	  if(this.enemy.vida <= 0){
		this.enemy.hpBg.destroy();
		this.enemy.hpText.destroy();
		this.enemy.vida = 0;
		this.eliminarInimigo();
	  }	 
  }
  
  eliminarInimigo(){
	  this.interromperAtaqueLegion();
	   if (this.inimigoPreparaAtaque) {
			this.inimigoPreparaAtaque.remove(false);
			this.inimigoPreparaAtaque = null;
		}
		const x = this.enemy.x;
		const y = this.enemy.y;
		
		this.spawnMoeda(x, y, this.enemy.vidaMax);
		//this.ganharMoedasInimigo();
		
		// destrói inimigo imediatamente
		this.enemy.destroy();
		this.enemy = null;
		
		this.spawnFumaca(x, y);
		
	 // this.ativarIdleLegion();
	  //this.passarSubfase();
  }
  
  spawnFumaca(x, y){
  // cria fumaça na posição exata
	const fumaca = this.add.sprite(x, y, 'fumaca');
	// toca animação
	fumaca.play('fumaca_explosao');
	
	var sombraFumaca = this.add.sprite(x, y+120, 'fumaca')
	  .setTint(0x000000)
	  .setAlpha(0.1)
	  .setScale(1, 0.25)
	  .setOrigin(0.5);
	  
	sombraFumaca.play('fumaca_explosao');
	// quando terminar, destrói a fumaça
	fumaca.once('animationcomplete-fumaca_explosao', () => {
		this.determinarInteracao(0);
		this.spawnInimigoSubfase();
		fumaca.destroy();
		sombraFumaca.destroy();
	});
  }
  
  spawnMoeda(x, yInicial, valorMoedas) {
	  const moeda = this.add.sprite(x, yInicial, 'moedas', 0)
		.setOrigin(0.5);
		// moeda.setFrame(3);
		//return;
		moeda.setScale(0.2);
	  // 1️⃣ pequena pausa → frame diagonal
	  this.time.delayedCall(120, () => {
		moeda.setFrame(1);

		//tremida/cartoon enquanto está no ar		
		this.tweens.add({
		  targets: moeda,
		  angle: { from: -20, to: 20 },
		  duration: 0,
		  yoyo: true,
		  repeat: 3
		});
	  });
	  
	  var direcao = Phaser.Math.Between(x - 40, x + 40);
		if(direcao < x){
			moeda.setFlipX(true)
		}
	  // 2️⃣ queda até o chão
	  this.tweens.add({
		targets: moeda,
		x: direcao,
		y: 770 + (Phaser.Math.Between(-10, 30)),
		ease: 'Quad.easeIn',
		duration: 220,
		onComplete: () => {
		  moeda.setFrame(2);
		  moeda.angle = 0;

		  // espera 200ms antes de "ser sugada"
		  this.time.delayedCall(500, () => {

			// brilho rápido antes de ir
			this.tweens.add({
			  targets: moeda,
			  scale: 1.2,
			  duration: 80,
			  yoyo: true
			});

			// movimento até o player
			this.tweens.add({
			  targets: moeda,
			  x: this.player.x,
			  y: this.player.y - 40,
			  scale: 0.2,
			  alpha: 0,
			  ease: 'Quad.easeIn',
			  duration: 350,
			  onComplete: () => {
				moeda.destroy();
				// aqui você soma o ouro
				// gameState.gold += X;
				this.ganharXPInimigo();
				this.ganharMoedasInimigo(valorMoedas);
			  }
			});

		  });
		}

	  });

	  return moeda;
	}
  ganharXPInimigo(){
	  this.statusAtributos.xp += Phaser.Math.CeilTo(((gameState.ascensao - 1) * this.MAX_FASES) + (gameState.fase/4));
	  this.xpText.setText(this.statusAtributos.xp);
	  this.verificarNivelJogador();
  }
  
  verificarNivelJogador(){
	  if(this.statusAtributos.xp >= this.xpNecessarioParaPassarDeNivel){
		  console.log("passou de nivel");
		  this.statusAtributos.nivelAtual++;
		  this.statusAtributos.xp = this.xpNecessarioParaPassarDeNivel - this.statusAtributos.xp;
	  }	  
  }
  
  ganharMoedasInimigo(gold){
	  gameState.gold += gold;
	  //gameState.gold += gold * 50000;
  }
  
  determinarInteracao(tipo) {
	  gameState.interacao = tipo;
	  if(tipo == 0){
		  //this.player.play('legion_idle');
		   this.imagePlayerAnimPlay('legion_idle');
	  }
	  else if(tipo == 1){
		  this.ativarAtaqueLegion();
	  }
	  else if(tipo == 9000){
		  console.log("interacao encontro aleatório");
	  }
	  else if(tipo == 9999){
		  this.ativarComemoraLegion();
	  }
  }
  
  ativarComemoraLegion(){
	  
	   //this.player.play('legion_comemora');
	    this.imagePlayerAnimPlay('legion_comemora');
	  //this.enemy.destroy();
	  //this.enemy = null;
	  this.coletarMoeda(this.enemy);
		this.enemy = null;
	   this.time.delayedCall(1500, () => {
		this.determinarInteracao(0);
	   });
  }
  
  coletarMoeda(moeda) {
	  this.tweens.add({
		targets: moeda,
		y: moeda.y - 40,
		scale: 1.3,
		alpha: 0,
		duration: 300,
		ease: 'Back.Out',
		onComplete: () => {
		  moeda.destroy();
		}
	  });
	}
	
	realizarTweenEntradaSimples(){
		this.tweens.add({
		  targets: this.enemy,
		  x: 400,
		  duration: 500,
		  ease: 'Back.Out',
		  onComplete: () => {
			// segundo tween — volta para o destino
			this.tweens.add({
			  targets: this.enemy,
			  x: 420,
			  duration: 200,
			  ease: 'Power2.Out',
			  onComplete: () => {
				  console.log("this.enemy.tipo:");
				  console.log(this.enemy.tipo);
				  if(this.enemy.tipo <= 9000){
					  this.criarBarraVida(this.enemy);
					  if(this.enemy.atributos.armadura){
						  this.criarBarraArmadura(this.enemy);
					  }
					  if(this.enemy.tipo == 1)
						this.imageEnemy.play('estrela_spin');
					this.determinarInteracao(1);
					this.inimigoAtacar(this.enemy);
				  }
				  else if(this.enemy.tipo >= 9000){
					  
					  this.determinarInteracao(9000);
				  }
				  else {
					this.determinarInteracao(9999);  
				  }
			  }
			});
		  }
	})
	}	
	
	acionarInteratividadeInimigo(){
		this.enemyAnimacao = this.tweens.chain({
			targets: this.imageEnemy, // O objeto que vai tremer
			loop: -1,           // Repetir para sempre
			tweens: [
				// 1. O PULO: Ele sobe rápido e já inclina para um lado
				{
					y: '-=30',          // Levita 30 pixels
					angle: -15,         // Inclina 15 graus para a esquerda
					duration: 150,
					ease: 'Back.easeOut',
					delay: 800
				},
				// 2. O TOQUE: Ele vibra no ar (o balanço de 30º total)
				{
					angle: 15,          // Vai para 15 graus na direita (totalizando os 30º de curso)
					duration: 100,       // Muito rápido para parecer vibração
					yoyo: true,         // Vai e volta
					repeat: 4           // Faz o "trim-trim" 6 vezes
				},
				// 3. A QUEDA: Volta para a posição original com um "quique"
				{
					y: '+=30',          // Cai os 30 pixels de volta
					angle: 0,           // Volta ao ângulo reto
					duration: 200,
					ease: 'Bounce.out'  // Efeito de mola ao tocar o "chão"
				},
				// 4. A ESPERA: Fica parado por 1 segundo antes de tocar de novo
				{
					targets: this.imageEnemy,
					delay: 2000,
					duration: 8000      // Pausa de 1000ms (1 segundo)
				}
			]
		});
		
		this.enemyAnimacaoSombra = this.tweens.chain({
			targets: this.sombraEnemy, // O objeto que vai tremer
			loop: -1,           // Repetir para sempre
			tweens: [
				// 1. O PULO: Ele sobe rápido e já inclina para um lado
				{
					y: '+=20',          // Levita 30 pixels
					angle: 15,         // Inclina 15 graus para a esquerda
					duration: 150,
					ease: 'Back.easeOut',
					delay: 800
				},
				// 2. O TOQUE: Ele vibra no ar (o balanço de 30º total)
				{
					angle: -15,          // Vai para 15 graus na direita (totalizando os 30º de curso)
					duration: 100,       // Muito rápido para parecer vibração
					yoyo: true,         // Vai e volta
					repeat: 4           // Faz o "trim-trim" 6 vezes
				},
				// 3. A QUEDA: Volta para a posição original com um "quique"
				{
					y: '-=20',          // Cai os 30 pixels de volta
					angle: 0,           // Volta ao ângulo reto
					duration: 200,
					ease: 'Bounce.out'  // Efeito de mola ao tocar o "chão"
				},
				// 4. A ESPERA: Fica parado por 1 segundo antes de tocar de novo
				{
					targets: this.sombraEnemy,
					delay: 2000,
					duration: 8000      // Pausa de 1000ms (1 segundo)
				}
			]
		});
		
		this.imageEnemy.setInteractive();
		this.imageEnemy.on('pointerdown', () => {
			this.clicouEnemy();
		});
	}
	
	clicouEnemy(){
		console.log("clicou enemy");
		console.log(this.enemy.tipo);
		if (this.enemyAnimacao) {
			console.log("Sinalizado para parar após este ciclo!");

			// Escutamos o evento 'loop' (que dispara toda vez que um ciclo termina)
			this.enemyAnimacao.once('loop', () => {
				this.enemyAnimacao.stop(); // Para o chain completamente
				this.revelarClicouEnemy(); // Chama sua função
			});
			// Escutamos o evento 'loop' (que dispara toda vez que um ciclo termina)
			this.enemyAnimacaoSombra.once('loop', () => {
				this.enemyAnimacaoSombra.stop(); // Para o chain completamente
				//this.revelarClicouEnemy(); // Chama sua função
			});
		}
	}
	
	revelarClicouEnemy(){
		this.enemy.destroy();
		this.enemy = null;
		this.spawnInimigoSubfase();
	}
	
	createAleatorio(atributosInimigo){
		const tipo = atributosInimigo.tipo;
		if(tipo == 9001){
			this.imageEnemy = this.add.sprite(0, 70, 'spriteDungeon', 'bauzinho');
			this.sombraEnemy = this.add.sprite(0, 120, 'spriteDungeon', 'bauzinho')
			  .setTint(0x000000)
			  .setAlpha(0.1)
			  .setScale(1, 0.25)
			  .setOrigin(0.5);
		  this.sombraEnemy.setFlipY(true);
			this.sombraEnemy.setFlipX(true);
			this.enemy = this.add.container(this.scale.width + 100, 650, [this.sombraEnemy, this.imageEnemy]);
			this.imageEnemy.setFlipX(true);
			this.sombraEnemy.setFlipX(true);
			this.sombraEnemy.setFlipY(true);
			this.enemy.tipo = tipo;
			this.realizarTweenEntradaSimples();
			this.acionarInteratividadeInimigo();
		}
	}

  createInimigo(atributosInimigo){
	  const tipo = atributosInimigo.tipo;
	  if(tipo == 1) {
		  this.imageEnemy = this.add.sprite(0, 0, 'estrela');
		  
			this.sombraEnemy = this.add.sprite(0, 120, 'estrela')
			  .setTint(0x000000)
			  .setAlpha(0.1)
			  .setScale(1, 0.25)
			  .setOrigin(0.5);
		  this.sombraEnemy.setFlipY(true);
			this.sombraEnemy.setFlipX(true);
		  
		  this.enemy = this.add.container(this.scale.width + 100, 650, [this.sombraEnemy, this.imageEnemy]);
		  this.enemy.tipo = tipo;
		  this.enemy.atributos = atributosInimigo;
		  this.enemy.forca = ((gameState.ascensao - 1) * this.MAX_FASES) + gameState.fase;
		  this.enemy.vidaMax = 
		  this.enemy.vida = Phaser.Math.RoundTo(((gameState.ascensao - 1) * this.MAX_FASES) * gameState.fase + (Phaser.Math.Between(1, 5*((gameState.ascensao - 1) * this.MAX_FASES))));
			
		  if (!this.anims.exists('estrela_spin')) {
			  this.anims.create({
				key: 'estrela_spin',
				frames: this.anims.generateFrameNumbers('estrela', {
				  frames: [0, 1]
				}),
				frameRate: 4,
				repeat: -1
			  });
			}
			
			this.imageEnemy.setFlipX(true);
			this.realizarTweenEntradaSimples();
	  }
	  else if(tipo == 2) {
		  this.imageEnemy = this.add.image(0, 0, 'cabeca');
		  this.sombraEnemy = this.add.sprite(0, 120, 'cabeca')
			  .setTint(0x000000)
			  .setAlpha(0.1)
			  .setScale(1, 0.25)
			  .setOrigin(0.5);
			 this.enemy = this.add.container(this.scale.width + 100, 650, [this.sombraEnemy, this.imageEnemy]);
			 this.enemy.tipo = tipo;
			 this.enemy.atributos = atributosInimigo;
		  this.enemy.forca = ((gameState.ascensao - 1) * this.MAX_FASES) + gameState.fase;
		  this.enemy.vidaMax = 
		 this.enemy.vida = Phaser.Math.RoundTo(((gameState.ascensao - 1) * this.MAX_FASES) * gameState.fase + (Phaser.Math.Between(1, 5*((gameState.ascensao - 1) * this.MAX_FASES))));
		  this.imageEnemy.setFlipX(true);
		  this.sombraEnemy.setFlipY(true);
	      this.sombraEnemy.setFlipX(true);
		  this.realizarTweenEntradaSimples();
	  }		
		
  }
  
  inimigoAtacar(inimigo) {
	  this.inimigoPreparaAtaque = this.time.delayedCall(1500, () => {
		  
		this.heroiTomarDano(inimigo);
	   });
  }
  
  heroiTomarDano(inimigo) {
	  this.statusAtributos.pontosDeVida -= inimigo.forca;
		//this.player.list[1].setTint(0xff0000);
		this.apanha();
		// 2. Cria um timer para limpar o efeito após 100ms
		//this.time.delayedCall(100, () => {
			//this.player.clearTint();
		//	this.player.list[1].clearTint();
		//});
	  if(this.statusAtributos.pontosDeVida <= 0){
		  console.log("pontos de vida <= 0 entrou");
		  this.statusAtributos.pontosDeVida = 0;
		  this.playerDerrotado();
	  }
	  else{
		  if(inimigo){
			  console.log("inimigo ainda vivo e vai atacar!");
			  this.inimigoAtacar(inimigo);
		  }
		  else{
			  console.log("aquele não vai mais atacar");
		  }
	  }
	  this.vidaText.setText(this.statusAtributos.pontosDeVida);
  }
  
  playerDerrotado(){
	  this.derrotado();
  }
  
  criarBarraArmadura(inimigo) {
	  console.log("tem armadura!");
  }
  
  criarBarraVida(inimigo) {
	  const largura = 60;
	  const altura = 8;

	  inimigo.hpBg = this.add.rectangle(
		inimigo.x,
		inimigo.y - (inimigo.height/2) - 60,
		largura,
		altura,
		0x000000
	  ).setOrigin(0.5);

	  inimigo.hpBar = this.add.rectangle(
		inimigo.x - largura / 2,
		inimigo.y - (inimigo.height/2) - 60,
		largura,
		altura,
		0xff3333
	  ).setOrigin(0, 0.5);

		inimigo.hpText = this.add.text(
		  inimigo.x,
		  inimigo.y - (inimigo.height/2) - 80,
		  `${inimigo.vida}`,
		  {
			fontFamily: 'Georgia, Times, serif',
			fontSize: '16px',
			color: '#f5e6c8',
			stroke: '#2b1b0e',
			strokeThickness: 3,
			shadow: {
			  offsetX: 1,
			  offsetY: 1,
			  color: '#000000',
			  blur: 2,
			  stroke: false,
			  fill: true
			}
		  }
		).setOrigin(0.5);

	}

	atualizarBarraVida(inimigo) {
	  const porcentagem = Phaser.Math.Clamp(
		inimigo.vida / inimigo.vidaMax,
		0,
		1
	  );

	  inimigo.hpBar.width = 60 * porcentagem;
	  inimigo.hpText.setText(`${Math.ceil(inimigo.vida)}`);
	}

	createGoldText(x, y, txt = "") {
		var tempText = this.add.text(x, y, txt, {
		  fontFamily: 'Georgia, Times, serif',
		  fontSize: '26px',
		  align: 'rigth',
		  color: '#ffd76a',
			stroke: '#3b1f0b',
			strokeThickness: 5,
		  shadow: {
			offsetX: 2,
			offsetY: 2,
			color: '#000000',
			blur: 4,
			fill: true
		  }
		});
		return tempText
	}

 createUI() {
	 this.volumeMusica = 100;
	 
	 this.createMoeda("combate");
	this.createVida();
	
	this.criarBotaoAtaque();
	
	this.createBau();

	//this.createBtAtributos();
	
	this.createBtOptions();
	
	this.createXP();
  }
  
  createXP(){
	  this.iconeXP = this.add.sprite(45, 280, 'icones', 6);
	  this.iconeXP.setScale(0.30);
	  this.xpText = this.createGoldText(80, 250);
	  this.xpText.setText(this.statusAtributos.xp);
  }
  
  createBtOptions(){
	  this.btOptions = this.add.image(480, 870, 'btOptions');
	this.btOptions.status = 0;
	this.btOptions.setScale(0.60);
	this.btOptions.setInteractive()
    .on('pointerdown', () => {
		this.ativarOptions();
	});
	if(gameState.fase <= 4 && gameState.ascensao == 1)
		this.btOptions.visible = false;
  }
  
  createMoeda(layout){
	  if(layout == "combate"){
		 this.moedaGold = this.add.image(45, 170, 'moeda');
		 this.moedaGold.setScale(0.3);
		 this.goldText = this.createGoldText(80, 150);
	  }
	  else if(layout == "castelo"){
		 this.moedaGold = this.add.image(45, 100, 'moeda');
		 this.moedaGold.setScale(0.3);
		 this.goldText = this.createGoldText(80, 80);
	  }
	  //this.moedaGold.visible = false;
	  //this.goldText.visible = false;
  }
  
  createVida(){
	  this.vida = this.add.sprite(45, 220, 'spriteBtsIcons', 'vida');
	  this.vida.setScale(0.3);
	  this.vidaText = this.createGoldText(80, 200);
	  this.vidaText.setText(this.statusAtributos.pontosDeVida);
	  
	  //this.vida.visible = false;
	  //this.vidaText.visible = false;
  }
  
  createBtAtributos(){
	  
	  this.atributos = this.add.image(200, 870, 'atributos');
	this.atributos.status = 0;
	this.atributos.setScale(0.35);
	this.atributos.setInteractive()
    .on('pointerdown', () => {
		this.ativarAtributos();
	});	
	
  }
  
  sumirBtAtributos(){
	  //this.atributos.visible = false;
  }
  
  aparecerBtAtributos(){
	  //this.atributos.visible = true;
  }
  
  createBau(){
	this.bau = this.add.image(70, 870, 'bau');
	this.bau.status = 0;
	this.bau.setScale(0.5);
	this.bau.setFlipX(true);
	this.bau.setInteractive()
    .on('pointerdown', () => {
		this.ativarBau();
	});
  }
  
  sumirBau(){
	  this.bau.visible = false;
  }
  
  aparecerBau(){
	  this.bau.visible = true;
  }
  
  criarTelaOptions() {
	  this.telaOptions = this.add.container(100, 120);
	  this.telaOptions.setVisible(false);

	  // === FUNDO ===
	  const bg = this.add.rectangle(0, 0, 360, 420, 0x15120c, 0.96)
		.setOrigin(0);

	  this.telaOptions.add(bg);

	  // === TÍTULO ===
	  const titulo = this.add.text(180, 20, 'Opções', {
		fontFamily: 'Georgia, serif',
		fontSize: '22px',
		color: '#e6d5a3'
	  }).setOrigin(0.5);

	  this.telaOptions.add(titulo);

	  const criarSlider = (label, y, valorInicial, onChange) => {
		const texto = this.add.text(30, y, label, {
		  fontFamily: 'Georgia, serif',
		  fontSize: '14px',
		  color: '#f5e6c8'
		});

		const barraFundo = this.add.rectangle(30, y + 28, 260, 10, 0x3b2f1c)
		  .setOrigin(0);

		const barraFill = this.add.rectangle(30, y + 28, 2.6 * valorInicial, 10, 0xc9b37e)
		  .setOrigin(0);

		const knob = this.add.circle(30 + 2.6 * valorInicial, y + 33, 6, 0xe6d5a3)
		  .setInteractive({ draggable: true });

		this.input.setDraggable(knob);

		knob.on('drag', (pointer, dragX) => {
		  const minX = 30;
		  const maxX = 290;
		  const x = Phaser.Math.Clamp(dragX, minX, maxX);

		  knob.x = x;
		  barraFill.width = x - minX;

		  const valor = Math.round((barraFill.width / 260) * 100);
		  onChange(valor);
		});

		this.telaOptions.add([texto, barraFundo, barraFill, knob]);
	  };

	  criarSlider('Música', 70, this.volumeMusica, (valor) => {
		
	  });

	  criarSlider('SFX', 140, this.volumeSFX, (valor) => {
		this.volumeSFX = valor;
	  });

	  // === BOTÃO REINICIAR PROGRESSO ===
	  const btnBg = this.add.rectangle(180, 230, 260, 40, 0x4a2e1f)
		.setInteractive({ useHandCursor: true });

	  const btnTxt = this.add.text(180, 230, 'Reiniciar Progresso', {
		fontFamily: 'Georgia, serif',
		fontSize: '14px',
		color: '#f5e6c8'
	  }).setOrigin(0.5);

	  btnBg.on('pointerdown', () => {
		this.confirmarResetProgresso();
	  });

	  btnBg.on('pointerover', () => btnBg.setFillStyle(0x6b3f2a));
	  btnBg.on('pointerout', () => btnBg.setFillStyle(0x4a2e1f));

	  this.telaOptions.add([btnBg, btnTxt]);

	  // === CRÉDITOS ===
	  const creditos = this.add.text(180, 330,
		'Créditos\nRenato Seabra | Daniel Pedrosa',
		{
		  fontFamily: 'Georgia, serif',
		  fontSize: '12px',
		  color: '#bfae7a',
		  align: 'center'
		}
	  ).setOrigin(0.5);

	  this.telaOptions.add(creditos);
	}
	
	confirmarResetProgresso() {
	  // Se já existe um modal, evita criar duplicado
	  
	  if (this.modalConfirmReset) {
		  
		this.modalConfirmReset.setVisible(true);
		return;
	  }

	  // === CONTAINER DO MODAL ===
	  this.modalConfirmReset = this.add.container(180, 220);

	  // Fundo semi-transparente do modal
	  const modalBg = this.add.rectangle(-180, -120, 360, 240, 0x1a1a1a, 0.95)
		.setOrigin(0);

	  // Texto de confirmação
	  const texto = this.add.text(180 - 180, 30 - 120, 
		'Tem certeza que deseja\nreiniciar o progresso?', 
		{
		  fontFamily: 'Georgia, serif',
		  fontSize: '16px',
		  color: '#f5e6c8',
		  align: 'center'
		}
	  ).setOrigin(0.5);

	  // Botão CONFIRMAR
	  const btnConfirm = this.add.rectangle(90 - 180, 150 - 120, 100, 40, 0x4a2e1f)
		.setInteractive({ useHandCursor: true });

	  const txtConfirm = this.add.text(90 - 180, 150 - 120, 'Confirmar', {
		fontFamily: 'Georgia, serif',
		fontSize: '14px',
		color: '#f5e6c8'
	  }).setOrigin(0.5);

	  btnConfirm.on('pointerdown', () => {
		this.resetProgresso();
		this.modalConfirmReset.setVisible(false);
	  });

	  btnConfirm.on('pointerover', () => btnConfirm.setFillStyle(0x6b3f2a));
	  btnConfirm.on('pointerout', () => btnConfirm.setFillStyle(0x4a2e1f));

	  // Botão CANCELAR
	  const btnCancel = this.add.rectangle(270 - 180, 150 - 120, 100, 40, 0x4a2e1f)
		.setInteractive({ useHandCursor: true });

	  const txtCancel = this.add.text(270 - 180, 150 - 120, 'Cancelar', {
		fontFamily: 'Georgia, serif',
		fontSize: '14px',
		color: '#f5e6c8'
	  }).setOrigin(0.5);

	  btnCancel.on('pointerdown', () => {
		this.modalConfirmReset.setVisible(false);
	  });

	  btnCancel.on('pointerover', () => btnCancel.setFillStyle(0x6b3f2a));
	  btnCancel.on('pointerout', () => btnCancel.setFillStyle(0x4a2e1f));

	  // Adiciona todos ao container
	  this.modalConfirmReset.add([modalBg, texto, btnConfirm, txtConfirm, btnCancel, txtCancel]);
	}

	resetProgresso() {
	  console.log('Progresso reiniciado!');

	  // Limpa localStorage
	  localStorage.removeItem('saveGame');

	  // Reseta variáveis internas
	  gameState.gold = 0;
	  gameState.fase = 1;
	  gameState.subfase = 1;

	  this.statusAtributos.forca = 0;
	  this.statusAtributos.forcaManual = 0;
	  this.statusAtributos.velocidade = 0;
	  this.statusAtributos.destreza = 0;
	  this.statusAtributos.vitalidade = 0;
	  this.statusAtributos.defesa = 0;

	  this.volumeMusica = 70;
	  this.volumeSFX = 70;

	  // Se tiver textos na tela que mostram valores, atualize
	  if (this.textosAtributos) {
		this.textosAtributos['Força'].setText(`Valor: ${this.statusAtributos.forca}`);
		this.textosAtributos['Velocidade'].setText(`Valor: ${this.statusAtributos.velocidade}`);
		// Adapte pros outros atributos que tiver
	  }

	  // Re-salvar estado inicial caso queira persistência imediata
	  this.salvarProgresso();
	  this.reiniciarJogo();
	}

	reiniciarJogo(){
		//this.modalConfirmReset = null;
		//this.modalConfirmReset.destroy();
		this.ativarOptions();
		//this.scene.restart();
	}
   
  ativarOptions(){
	 // this.botaoEquip.on('pointerdown', () => {
	  this.toggleTelaOptions();
	//	});
	  if(this.btOptions.status == 0)
		  this.abrirOptions();
	  else
		  this.fecharOptions();
  }
  
    abrirOptions(){
	  this.btOptions.status = 1;
	  //this.atributos.setTexture("bau_a");
  }
  
  fecharOptions(){
	  this.btOptions.status = 0;
	 // this.atributos.setTexture("bau");
  }
  
  criarBotaoAtaque(){ //fazer com que o botaoAtaque apareça próximo ao inimigo
  //com alterações aleatórios no eixo X e Y e em determinados momentos.
  //ou... talvez combinar este fixo com um espontâneo, como se fosse ponto vulnerável
  //temporário que foi enxergado no inimigo.
	this.btAtaque = this.add.image(60, 880, 'btAtaque').setInteractive();
	
	this.btAtaque.setScale(0.6);
	this.btAtaque.setAngle(180);
	this.btAtaque.setOrigin(0.5)
	this.btAtaqueAtivo = true;
	this.tempoRecargaAtaque = 1000; // 1s inicial
	this.btAtaque.on('pointerdown', () => {
	  if(this.enemy) {
		  if(this.enemy.hpBg) {
			  if (!this.btAtaqueAtivo) return;

			  this.aplicarGolpeManual();
			  this.iniciarRecargaAtaque();
		  }
	  }
	});
	
	this.overlayRecarga = this.add.image(
	  this.btAtaque.x,
	  this.btAtaque.y,
	  this.btAtaque.texture.key
	);

	this.overlayRecarga
	  .setTint(0x000000)
	  .setAlpha(1)
	  .setScale(this.btAtaque.scaleX, this.btAtaque.scaleY)
	  .setOrigin(0.5)
	  .setVisible(false);
	
	this.overlayRecarga.setScale(0.6);
	this.overlayRecarga.setAngle(180);
	
	this.containerBtAtaque = this.add.container(0,0, [this.btAtaque, this.overlayRecarga]);
	if(gameState.faseAtual <= 2 && gameState.ascensao == 1)
		this.containerBtAtaque.visible = false;
  }
  
  sumirBotaoAtaque(){
	  this.containerBtAtaque.visible = false;
  }
  
  aparecerBotaoAtaque(){
	  this.containerBtAtaque.visible = true;
  }
  
	iniciarRecargaAtaque() {
	  this.btAtaqueAtivo = false;

	  this.btAtaque.setAlpha(0.4);

	  this.overlayRecarga
		.setVisible(true)
		.setScale(this.btAtaque.scaleX, this.btAtaque.scaleY);

	  this.tweens.add({
		targets: this.overlayRecarga,
		alpha: 0,
		duration: this.tempoRecargaAtaque,
		ease: 'Linear',
		onComplete: () => {
		  this.overlayRecarga.setVisible(false);
		  this.overlayRecarga.setAlpha(1);
		  this.btAtaque.setAlpha(1);
		  this.btAtaqueAtivo = true;

		  // feedback de prontidão
		  this.tweens.add({
			targets: this.btAtaque,
			scale: this.btAtaque.scale * 1.48,
			duration: 80,
			yoyo: true
		  });
		}
	  });
	}
  
  ativarAtributos(){
	   this.toggleTelaAtributos();
	//	});
	  if(this.atributos.status == 0)
		  this.abrirAtributos();
	  else
		  this.fecharAtributos();
  }
  
  ativarBau(){
	 //this.toggleTelaEquipamentos();
	 this.toggleTelaInventario();
  }
  
  abrirAtributos(){
	  this.atributos.status = 1;
	  //this.atributos.setTexture("bau_a");
  }
  
  fecharAtributos(){
	  this.atributos.status = 0;
	 // this.atributos.setTexture("bau");
  }
  
  criarTelaAtributos() {
	  if(this.telaAtributos) this.telaAtributos.destroy();
	  this.telaAtributos = this.add.container(100, 150);
	  this.telaAtributos.setVisible(false);

	  const bg = this.add.rectangle(0, 0, 320, 420, 0x1a1a1a, 0.95)
		.setOrigin(0);

	  this.telaAtributos.add(bg);

	  this.textosAtributos = {}; // guarda referência pra atualizar depois
		
	  ATRIBUTOS.forEach((atributo, index) => {
		const y = 20 + index * 65;

		const icon = this.add.image(20, y, atributo.key)
		  .setOrigin(0)
		  .setScale(0.5);

		const nome = this.add.text(80, y, atributo.nome, {
		  fontFamily: 'Georgia, serif',
		  fontSize: '14px',
		  color: '#f5e6c8'
		});
		
		const chavePlayer = atributo.key.replace('atributo-', '');
		const nivelAtual = this.statusAtributos[chavePlayer];	
		const nivel = this.add.text(
		  80,
		  y + 20,
		  `Nível: ${this.formatGold(nivelAtual)}`,
		  {
			fontFamily: 'Georgia, serif',
			fontSize: '15px',
			color: '#a8d08d' // verde suave, fantasia-friendly
		  }
		);
		
		const custoCalculado = this.calcularCustoAtributo(atributo);
		
		const valor = this.add.text(
			  80,
			  y + 40,
			  `Custo: ${this.formatGold(custoCalculado)}`,
			  {
				fontFamily: 'Georgia, serif',
				fontSize: '15px',
				color: '#c9b37e'
			  }
			);

		this.textosAtributos[atributo.nome] = {
			  nivel,
			  custo: valor
			};
		
		const seta = this.add.image(190, y, "seta")
		  .setOrigin(0)
		  .setScale(0.5); 
		seta.setInteractive();
		seta.on('pointerdown', () => {		  
		  this.clicouUpgradeAtributos(atributo);
		});
		seta.setFlipY(true);
		this.telaAtributos.add([icon, nome, nivel, valor, seta]);
	  });
	}
	
	clicouUpgradeAtributos(atributo) {
		// 1️⃣ Descobre qual propriedade do atributos deve subir
		const chavePlayer = atributo.key.replace('atributo-', '');
		
		// Segurança básica
		if (!this.statusAtributos.hasOwnProperty(chavePlayer)) {
			console.warn('Atributo inválido:', chavePlayer);
		return;
		}

		// 2️⃣ Calcula custo atual
		const custo = this.calcularCustoAtributo(atributo);

		// 3️⃣ Verifica ouro
		if (gameState.gold < custo) {
			console.log('Ouro insuficiente');
		return;
		}

		// 4️⃣ Paga o custo
		gameState.gold -= custo;

		// 5️⃣ Sobe o atributo (1 ponto)
		this.statusAtributos[chavePlayer] += 1;

		// 6️⃣ Recalcula custo atualizado
		const novoCusto = this.calcularCustoAtributo(atributo);
		
		const novoNivel = this.statusAtributos[chavePlayer];
		this.textosAtributos[atributo.nome].nivel.setText(
		  `Nível: ${novoNivel}`
		);

		// 7️⃣ Atualiza texto na tela
		this.textosAtributos[atributo.nome].custo.setText(
		  `Custo: ${this.formatGold(novoCusto)}`
		);

		console.log(`${atributo.nome} aumentado para`, this.statusAtributos[chavePlayer]);
	}
	
	calcularCustoAtributo(atributo) {
	  const valorBase = atributo.getValor(this);
	  const chavePlayer = atributo.key.replace('atributo-', '');
	  let multiplicador = this.statusAtributos[chavePlayer] || 1;

	  const valorFinal = Math.floor(valorBase * Math.pow(1.15, multiplicador));

	  return valorFinal;
	}

	atualizarTelaAtributos() {
	  ATRIBUTOS.forEach(attr => {
		this.textosAtributos[attr.nome]
		  .setText(`Valor: ${attr.getValor(this)}`);
	  });
	}
  
  abrirBau(){
	  this.bau.status = 1;
	  this.bau.setTexture("bau_a");
  }
  
  fecharBau(){
	  this.bau.status = 0;
	  this.bau.setTexture("bau");
  }
  
  criarOpcoesDoBau(){
	  this.telaBau = this.add.container(100,150);
	  this.telaEquip.setVisible(false).setDepth(100);
  }
  
  criarTelaInventario() {
		// 1. Container Principal (Centralizado ou na posição desejada)
		this.telaInventario = this.add.container(110, 200); // Ajuste conforme necessário
		this.telaInventario.setVisible(false).setDepth(110);

		const larguraMenu = 320;
		const alturaMenu = 250; // Menor que a de equip, pois tem menos itens

		// 2. Fundo (Mesmo estilo Papiro e Ferro)
		const bg = this.add.graphics();
		bg.fillStyle(0x3d2b1f, 1); // Borda Ferro
		bg.fillRoundedRect(-4, -4, larguraMenu + 8, alturaMenu + 8, 4);
		bg.fillStyle(0xd9c5a3, 1); // Papiro
		bg.fillRoundedRect(0, 0, larguraMenu, alturaMenu, 2);
		
		// Moldura interna bronze
		bg.lineStyle(2, 0x8b5a2b, 0.6);
		bg.strokeRect(8, 8, larguraMenu - 16, alturaMenu - 16);
		
		this.telaInventario.add(bg);

		// 3. Título
		const titulo = this.add.text(larguraMenu / 2, 25, "MENU DO HERÓI", {
			fontFamily: 'Enchanted',
			fontSize: '24px',
			color: '#3d2b1f',
			fontStyle: 'bold'
		}).setOrigin(0.5);
		this.telaInventario.add(titulo);

		// 4. Configuração dos Botões (Grid 2x2)
		const botoes = [
			{ nome: 'Atributos', key: 'atributos', acao: () => this.abrirAtributos() },
			{ nome: 'Equipamento', key: 'icon_equip', acao: () => this.toggleTelaEquipamentos() },
			{ nome: 'Metas', key: 'icon_metas', acao: () => this.abrirMetas() },
			{ nome: 'Em breve!', key: 'icon_vazio', acao: null } // O "Ausente"
		];

		const colunas = 2;
		const espacamentoX = 140;
		const espacamentoY = 90;
		const offsetX = 90; // Alinhamento interno
		const offsetY = 90;

		botoes.forEach((btn, index) => {
			const col = index % colunas;
			const row = Math.floor(index / colunas);

			const x = offsetX + col * espacamentoX;
			const y = offsetY + row * espacamentoY;

			// Container individual do botão para facilitar clique e animação
			const btnContainer = this.add.container(x, y);

			// Fundo do slot do botão (Retângulo sutil)
			const btnBg = this.add.graphics();
			btnBg.fillStyle(0x3d2b1f, 0.1);
			btnBg.fillRoundedRect(-50, -40, 100, 80, 5);
			btnContainer.add(btnBg);

			// Ícone
			const img = this.add.image(0, -10, btn.key).setScale(0.7);
			
			// Texto
			const txt = this.add.text(0, 30, btn.nome, {
				fontFamily: 'Arial',
				fontSize: '14px',
				color: '#1a1a1a',
				fontStyle: 'bold'
			}).setOrigin(0.5);

			btnContainer.add([img, txt]);

			// Interatividade (HitArea manual para o container)
			const hitArea = new Phaser.Geom.Rectangle(-50, -40, 100, 80);
			btnContainer.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);

			btnContainer.on('pointerover', () => btnContainer.setScale(1.1));
			btnContainer.on('pointerout', () => btnContainer.setScale(1.0));
			
			btnContainer.on('pointerdown', () => {
				if (btn.acao) {
					// Efeito visual de clique
					btnContainer.setScale(0.9);
					this.time.delayedCall(100, () => {
						btnContainer.setScale(1.0);
						btn.acao();
					});
				}
			});

			this.telaInventario.add(btnContainer);
		});
	}
  
  criarTelaEquipamentos() {
	  this.telaEquip = this.add.container(100, 150);
		this.telaEquip.setVisible(false).setDepth(100);

		// 1. Definições de Estilo (Mesma paleta da moldura de diálogo)
		const corPapel = 0xd9c5a3;      
		const corBordaExterna = 0x3d2b1f; 
		const corBordaInterna = 0x8b5a2b;  
		const larguraTela = 320;
		const alturaTela = 30 + (5*80);

		const bg = this.add.graphics();

		// --- CAMADA 1: Moldura de Ferro (Externa) ---
		bg.fillStyle(corBordaExterna, 1);
		bg.fillRoundedRect(-4, -4, larguraTela + 8, alturaTela + 8, 4);

		// --- CAMADA 2: Fundo de Papiro ---
		bg.fillStyle(corPapel, 1);
		bg.fillRoundedRect(0, 0, larguraTela, alturaTela, 2);

		// --- CAMADA 3: Detalhes de Cantoneira (Rebites) ---
		bg.fillStyle(corBordaExterna, 0.8);
		const s = 10; // tamanho do rebite
		bg.fillRect(0, 0, s, s); // Superior Esq
		bg.fillRect(larguraTela - s, 0, s, s); // Superior Dir
		bg.fillRect(0, alturaTela - s, s, s); // Inferior Esq
		bg.fillRect(larguraTela - s, alturaTela - s, s, s); // Inferior Dir

		this.telaEquip.add(bg);

		// 2. Título da Tela (Opcional, mas dá um charme)
		const titulo = this.add.text(larguraTela / 2, 15, "Equipamentos", {
			fontFamily: 'Enchanted', // Sua fonte OTF
			fontSize: '34px',
			color: '#3d2b1f'
		}).setOrigin(0.5);
		this.telaEquip.add(titulo);
		//const statusEquipamentos = this.statusEquipamentos;
		//console.log("statusEquipamentos:");
		//console.log(statusEquipamentos);
		// 3. Renderização dos Itens
		ITENS_EQUIPAMENTOS.forEach((item, index) => {
			const yBase = 45 + index * 75; // Aumentei o espaçamento para 75px

			// --- Slot Individual (Divisória) ---
			// Desenha uma linha fina bronze embaixo de cada item para separar
			const divisor = this.add.graphics();
			divisor.lineStyle(1, corBordaInterna, 0.3);
			divisor.lineBetween(15, yBase + 65, larguraTela - 15, yBase + 65);
			this.telaEquip.add(divisor);

			// Ícone com um pequeno fundo (Slot de Inventário)
			const slotBg = this.add.rectangle(45, yBase + 25, 50, 50, 0x000000, 0.1);
			
			const icon = this.add.image(45, yBase + 25, item.key)
				.setOrigin(0.5)
				.setScale(0.6);

			// Texto do Nome (Escuro para o Papiro)
			const nome = this.add.text(85, yBase, item.nome.toUpperCase(), {
				fontFamily: 'Arial', // Ou Enchanted se for legível
				fontSize: '18px',
				color: '#1a1a1a',
				fontStyle: 'bold'
			});

			// Texto do Custo (Destaque em marrom escuro)
			const nivel = this.add.text(85, yBase + 20, `Nível: ${this.statusEquipamentos[item.nome.toLowerCase()]}`, {
				fontFamily: 'Georgia',
				fontSize: '16px',
				color: '#5e432d'
			});
			
			const custo = this.add.text(85, yBase + 40, `Custo: ${item.custo}`, {
				fontFamily: 'Georgia',
				fontSize: '16px',
				color: '#5e432d'
			});			

			this.telaEquip.add([slotBg, icon, nome, nivel, custo]);
		});
	}
	
	toggleTelaInventario(){
		if (this.telaInventario.visible) {
			this.telaInventario.visible = false;
			this.destruirOverlay();
			this.telaEquip.visible = false;
			this.btBack.destroy();
			this.fecharBau();
		}
		else{
			this.abrirBau();
			this.bau.setDepth(1000);
			this.telaInventario.visible = true;
			this.fundoEscuro = this.criarOverlay();
		}
	}
	
	toggleTelaOptions() {
		if(this.exibindoDialogo) return;
	  if (this.telaOptions.visible) {
		this.tweens.add({
		  targets: this.telaOptions,
		  alpha: 0,
		  y: this.telaOptions.y - 10,
		  duration: 150,
		  ease: 'Quad.In',
		  onComplete: () => {
			this.telaOptions.setVisible(false);
			this.telaOptions.alpha = 1;
			this.telaOptions.y += 10;
		  }
		});
	  } else {
		  this.telaOptions.setDepth(1000);
		this.telaOptions.setVisible(true);
		this.telaOptions.alpha = 0;
		this.telaOptions.y -= 10;

		this.tweens.add({
		  targets: this.telaOptions,
		  alpha: 1,
		  y: this.telaOptions.y + 10,
		  duration: 180,
		  ease: 'Quad.Out'
		});
	  }
	}
	
	toggleTelaAtributos() {
		if(this.exibindoDialogo) return;
	  if (this.telaAtributos.visible) {
		this.tweens.add({
		  targets: this.telaAtributos,
		  alpha: 0,
		  y: this.telaAtributos.y - 10,
		  duration: 150,
		  ease: 'Quad.In',
		  onComplete: () => {
			this.telaAtributos.setVisible(false);
			this.telaAtributos.alpha = 1;
			this.telaAtributos.y += 10;
		  }
		});
	  } else {
		  this.telaAtributos.setDepth(1000);

		this.telaAtributos.setVisible(true);
		this.telaAtributos.alpha = 0;
		this.telaAtributos.y -= 10;

		this.tweens.add({
		  targets: this.telaAtributos,
		  alpha: 1,
		  y: this.telaAtributos.y + 10,
		  duration: 180,
		  ease: 'Quad.Out'
		});
	  }
	}
	
	toggleTelaEquipamentos() {
		if(this.exibindoDialogo) return;
	  if (this.telaEquip.visible) {
		  //this.fecharBau();
		 // this.destruirOverlay();
		  this.btBack.destroy();
		this.tweens.add({
		  targets: this.telaEquip,
		  alpha: 0,
		  y: this.telaEquip.y - 10,
		  duration: 150,
		  ease: 'Quad.In',
		  onComplete: () => {
			this.telaEquip.setVisible(false);
			this.telaEquip.alpha = 1;
			this.telaEquip.y += 10;
		  }
		});
	  } else {
		  this.abrirBau();
		  this.btBack = this.add.sprite(540/2, 700, 'spriteBtsIcons', 'btBack');
		  this.btBack.setOrigin(0.5);
		  this.btBack.setInteractive()
		  .on('pointerdown', () => {
				this.toggleTelaEquipamentos();
			});
			
		  //this.fundoEscuro = this.criarOverlay();
		  this.btBack.setDepth(1001);
		  this.telaEquip.setDepth(1000);		  
		this.telaEquip.setVisible(true);
		this.telaEquip.alpha = 0;
		this.telaEquip.y -= 10;

		this.tweens.add({
		  targets: this.telaEquip,
		  alpha: 1,
		  y: this.telaEquip.y + 10,
		  duration: 180,
		  ease: 'Quad.Out'
		});
	  }
	}
	
	criarEntidadeComSombra(x, y, spriteKey, frame = 0) {
	  const container = this.add.container(x, y);

	  // sombra (fica atrás)
	  const sombra = this.add.ellipse(0, 20, 60, 18, 0x000000, 0.35);

	  // sprite
	  const sprite = this.add.sprite(0, 0, spriteKey, frame);

	  // ajusta sombra proporcional ao sprite
	  sombra.scaleX = sprite.displayWidth / sprite.width;
	  sombra.scaleY = 0.4;

	  container.add([sombra, sprite]);

	  // referências úteis
	  container.sprite = sprite;
	  container.sombra = sombra;

	  return container;
	}

  createUpgradeSystem() {
    this.upgradeButton = this.add.text(20, 120, 'Upgrade (+1/s)', {
      backgroundColor: '#333',
      padding: { x: 10, y: 5 }
    })
    .setInteractive()
    .on('pointerdown', () => {
      if (gameState.gold >= 10) {
		  
        gameState.gold -= 10;
        gameState.goldPerSecond += 0.1;
      }
	  else{
		  console.log("sem gold");
	  }
    });
	this.upgradeButton.setVisible(false);
  }

  createProductionTimer() {
    this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        gameState.gold += gameState.goldPerSecond;
      }
    });
  }

	formatGold(valor) {
	  let index = 0;
	  let numero = valor;

	  while (numero >= 1000 && index < UNIDADES_CONTADOR.length - 1) {
		numero /= 1000;
		index++;
	  }

	  let casas;

	  if (numero % 1 === 0) {
		casas = 0;
	  } else if (numero < 10) {
		casas = 2;
	  } else if (numero < 100) {
		casas = 1;
	  } else {
		casas = 0;
	  }

	  return `${numero.toFixed(casas)}${UNIDADES_CONTADOR[index]}`;
	}


  update() {
	if(this.goldText){
    this.goldText.setText(
      //`Ouro: ${Math.floor(gameState.gold)}\nProdução: ${gameState.goldPerSecond}/s`
	  `${this.formatGold(gameState.gold)}`
    );
  }
  }
  
  salvarProgresso() {
	  const saveData = {
		gold: gameState.gold,
		fase: gameState.fase,
		subfase: gameState.subfase,

		atributos: {
		  forca: this.atributos.forca,
		  forcaManual: this.atributos.forcaManual,
		  velocidade: this.atributos.velocidade,
		  destreza: this.atributos.destreza,
		  vitalidade: this.atributos.vitalidade,
		  defesa: this.atributos.defesa
		},

		audio: {
		  volumeMusica: this.volumeMusica,
		  volumeSFX: this.volumeSFX
		}
	  };

	  localStorage.setItem('saveGame', JSON.stringify(saveData));
	  console.log('Progresso salvo:', saveData);
	}
	
	carregarProgresso() {
	  const data = localStorage.getItem('saveGame');

	  if (!data) {
		console.log('Nenhum save encontrado');
		return;
	  }

	  const saveData = JSON.parse(data);

	  gameState.gold = saveData.gold ?? gameState.gold;
	  gameState.fase = saveData.fase ?? gameState.fase;
	  gameState.subfase = saveData.subfase ?? gameState.subfase;

	  if (saveData.audio) {
		this.volumeMusica = saveData.audio.volumeMusica ?? this.volumeMusica;
		this.volumeSFX = saveData.audio.volumeSFX ?? this.volumeSFX;
	  }

	  console.log('Progresso carregado:', saveData);
	}
	
	exibirDialogo(idDesejado) {
		this.fundoEscuro = this.criarOverlay();
		this.exibindoDialogo = true;
		// 1. Recuperar os dados do JSON
		const data = this.cache.json.get('dados_falas');
		const dialogoInfo = data.dialogos.find(d => d.id === idDesejado);

		if (!dialogoInfo) return false;
		if(dialogoInfo.ascensao != gameState.ascensao) return false;
		// 2. Configurações da Caixa (Parte inferior da tela 540x960)
		const larguraCaixa = 500;
		const alturaCaixa = 200;
		const posX = 20;
		const posY = 720; // Posicionado na parte inferior

		// Container para agrupar tudo
		this.uiDialogo = this.add.container(0, 0).setDepth(1000);
		const areaInterativa = new Phaser.Geom.Rectangle(20, 720, 500, 200);

		this.uiDialogo.setInteractive(areaInterativa, Phaser.Geom.Rectangle.Contains);
		// Fundo (Retângulo com Alpha)
		// 1. Definições de Estilo (Cores Temáticas)
		const corPapel = 0xd9c5a3;      // Bege papiro
		const corBordaExterna = 0x3d2b1f; // Marrom ferro/madeira escura
		const corBordaInterna = 0x8b5a2b;  // Bronze/Ouro envelhecido

		const bg = this.add.graphics();
		
		// --- CAMADA 1: A Borda Externa (O "Peso") ---
		bg.lineStyle(6, corBordaExterna, 1);
		bg.fillStyle(corBordaExterna, 0.9);
		// Desenhamos um retângulo com cantos levemente arredondados para parecer moldura
		bg.fillRoundedRect(posX - 4, posY - 4, larguraCaixa + 8, alturaCaixa + 8, 4);
		bg.strokeRoundedRect(posX - 4, posY - 4, larguraCaixa + 8, alturaCaixa + 8, 4);

		// --- CAMADA 2: O Fundo do Papel (Papiro) ---
		bg.fillStyle(corPapel, 1);
		bg.fillRoundedRect(posX, posY, larguraCaixa, alturaCaixa, 2);

		// --- CAMADA 3: Moldura Interna (Detalhe de "Luxo") ---
		bg.lineStyle(2, corBordaInterna, 0.8);
		bg.strokeRect(posX + 8, posY + 8, larguraCaixa - 16, alturaCaixa - 16);

		// --- CAMADA 4: Os "Rebites" ou Cantoneiras (Toque Final) ---
		// Desenha pequenos quadrados nos 4 cantos para parecer que a placa está presa
		const tamanhoCanto = 12;
		bg.fillStyle(corBordaExterna, 1);
		bg.fillRect(posX, posY, tamanhoCanto, tamanhoCanto); // Superior Esquerdo
		bg.fillRect(posX + larguraCaixa - tamanhoCanto, posY, tamanhoCanto, tamanhoCanto); // Superior Direito
		bg.fillRect(posX, posY + alturaCaixa - tamanhoCanto, tamanhoCanto, tamanhoCanto); // Inferior Esquerdo
		bg.fillRect(posX + larguraCaixa - tamanhoCanto, posY + alturaCaixa - tamanhoCanto, tamanhoCanto, tamanhoCanto); // Inferior Direito

		//this.uiDialogo.add(this.fundoEscuro);
		this.uiDialogo.add(bg);
		//this.uiDialogo.setInteractive();
		
		// Personagem (Lado Esquerdo)
		const charImg = this.add.image(posX + 80, posY + 100, dialogoInfo.char);
		charImg.setScale(0.6); // Ajuste conforme o tamanho da sua sprite
		this.uiDialogo.add(charImg);

		// Texto (Lado Direito)
		const estiloTexto = {
			fontFamily: 'Enchanted', // Aqui você usará as fontes medievais que importamos
			fontSize: '30px',
			fill: '#522f0d',
			wordWrap: { width: 280 } // Limita a largura para caber ao lado da imagem
		};

		const campoTexto = this.add.text(posX + 190, posY + 40, "", estiloTexto);
		this.uiDialogo.add(campoTexto);

		// 3. Lógica de Paginação (Split de Texto)
		// Vamos dividir o texto em blocos de no máximo 120 caracteres (ajustável)
		const limiteCaracteres = 80;
		let paginas = [];

		// 1. Primeiro, dividimos o texto bruto onde você colocou o "/n"
		// Nota: No JSON, use "\n" para que o JS entenda como quebra de linha.
		let blocosManuais = dialogoInfo.texto.split('/n');

		blocosManuais.forEach(bloco => {
			let textoRestante = bloco.trim();

			// Se o bloco estiver vazio (ex: dois \n seguidos), ignoramos
			if (textoRestante.length === 0) return;

			// 2. Verificamos se este bloco manual cabe em uma página
			if (textoRestante.length <= limiteCaracteres) {
				paginas.push(textoRestante);
			} else {
				// 3. Se o bloco manual for muito grande, aplicamos a sua lógica de segurança
				while (textoRestante.length > 0) {
					let pedaco = textoRestante.substring(0, limiteCaracteres);
					let indiceUltimoEspaco = pedaco.lastIndexOf(" ");

					// Se ainda houver muito texto, cortamos no último espaço para não quebrar palavras
					if (textoRestante.length > limiteCaracteres && indiceUltimoEspaco > 0) {
						pedaco = textoRestante.substring(0, indiceUltimoEspaco);
					}

					paginas.push(pedaco.trim());
					textoRestante = textoRestante.substring(pedaco.length).trim();
				}
			}
		});

		// 4. Controle de Exibição (Igual ao anterior)
		let paginaAtual = 0;
		campoTexto.setText(paginas[paginaAtual]);

		// Listener de clique para avançar
		const avancarPagina = () => {
			paginaAtual++;
			if (paginaAtual < paginas.length) {
				campoTexto.setText(paginas[paginaAtual]);
			} else {
				// Fim do diálogo
				this.input.off('pointerdown', avancarPagina);
				this.destruirOverlay();
				this.uiDialogo.destroy();
				this.exibindoDialogo = false;
				if(dialogoInfo.callBack){
					this[dialogoInfo.callBack]();
				}
				this.dialogoTerminou();
			}
		};

		//this.input.on('pointerdown', avancarPagina);
		this.uiDialogo.on('pointerdown', avancarPagina);
		return true;
	}
	
	dialogoTerminou(){
		this.carregarSubfase();
	}
	
	revelarMoedas(){
	   this.moedaGold.visible = 
	   this.goldText.visible = true;
    }
	
	revelarEspadaManual(){
		this.containerBtAtaque.visible = true;
	}
	
	revelarBtOptions(){
		this.btOptions.visible = true;
	}
	
	revelarVida(){
		this.vida.visible = 
		this.vidaText.visible = true;
	}
	
	revelarXP(){
		this.iconeXP.visible =
		this.xpText.visible = true;
	}
	
	criarOverlay() {
		const larguraTotal = this.sys.game.config.width;
		const alturaTotal = this.sys.game.config.height;

		// 1. Criamos o retângulo preto com alpha
		// Posicionado em (0,0) cobrindo toda a área
		const blocker = this.add.rectangle(0, 0, larguraTotal, alturaTotal, 0x000000, 0.6).setOrigin(0);
		

		// 2. TORNAMOS O RETÂNGULO INTERATIVO
		// Isso é o que impede os cliques de passarem para o que está atrás
		blocker.setInteractive();

		// 3. (Opcional) Impedir que o clique "propague" para o Phaser
		// Garante que nenhum evento de 'pointerdown' seja ouvido por outros objetos
		blocker.on('pointerdown', (pointer, localX, localY, event) => {
			console.log(event);
			event.stopPropagation();
		});

		return blocker; // Retornamos o objeto para que você possa destruí-lo depois
	}
	
	destruirOverlay(){
		this.fundoEscuro.destroy();
	}
}

const config = {
  type: Phaser.AUTO,
  width: 540,   // base 9:16
  height: 960,  // base 9:16
  backgroundColor: '#1d1d1d',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: MainScene
};


new Phaser.Game(config);