/* ano automático */
document.getElementById('ano').textContent = new Date().getFullYear();

/* header com sombra ao rolar */
const header = document.getElementById('topo');
addEventListener('scroll', () => header.classList.toggle('rolando', scrollY > 12), {passive:true});

/* menu mobile */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  burger.classList.toggle('aberto');
  menu.classList.toggle('aberto');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('aberto');
  menu.classList.remove('aberto');
}));

/* pesquisa e detalhes dos pratos */
const dadosPratos = {
  'carne-sol-macaxeira': {
    titulo: 'Carne de sol & macaxeira',
    regiao: 'Sertão nordestino · combinação regional',
    resumo: 'A dupla reúne dois pilares da alimentação sertaneja: a carne bovina conservada com sal e a macaxeira, raiz ancestral da cozinha brasileira.',
    origem: 'Não existe um registro de um único criador ou cidade para essa combinação. A carne de sol e outras técnicas de carne salgada se consolidaram no interior nordestino como formas de conservar a produção bovina. A macaxeira, por sua vez, pertence a saberes indígenas de cultivo e processamento da mandioca. A união dos dois ingredientes tornou-se um clássico regional.',
    preparo: 'A carne é curada com sal e pode ser dessalgada antes de dourar; a macaxeira é cozida ou frita e costuma receber manteiga de garrafa, cebola ou cheiro-verde. No card do festival, a costela é acompanhada de macaxeira e coalhada azeda.',
    piaui: 'No Piauí, a combinação conversa com a história do sertão, da pecuária e das refeições compartilhadas. A presença da macaxeira equilibra a intensidade da carne e reforça a ligação com os ingredientes do interior.',
    fontes: [
      {nome: 'Arquivo Nacional — História Luso: Carne-seca', url: 'https://historialuso.arquivonacional.gov.br/index.php?option=com_content&view=article&id=5946&catid=2071&Itemid=121'},
      {nome: 'Fundação Joaquim Nabuco — Casa de farinha', url: 'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/casa-de-farinha/'}
    ]
  },
  'pirao-peixe': {
    titulo: 'Pirão de peixe',
    regiao: 'Brasil indígena · cozinhas ribeirinhas',
    resumo: 'É um preparo cremoso feito ao incorporar farinha de mandioca a um caldo quente, aqui apresentado com peixe fresco do Delta do Parnaíba.',
    origem: 'O pirão nasce de sistemas alimentares indígenas baseados na mandioca e no aproveitamento de caldos de peixe ou de caça. Não há uma única cidade de origem para o preparo. Com o tempo, técnicas portuguesas e influências africanas também participaram das variações brasileiras.',
    preparo: 'A farinha de mandioca é adicionada aos poucos ao caldo quente e mexida até chegar à consistência desejada. No pirão de peixe, o caldo concentra o sabor do peixe e pode receber ervas, pimentas e limão.',
    piaui: 'A versão do festival se inspira nos rios e no litoral piauiense, especialmente no Delta do Parnaíba. Ela traduz a relação entre pesca, farinha d’água e refeições coletivas nas comunidades ribeirinhas.',
    fontes: [
      {nome: 'Fundação Joaquim Nabuco — Casa de farinha', url: 'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/casa-de-farinha/'},
      {nome: 'Centro Nacional de Folclore e Cultura Popular — Pirão', url: 'https://antigo.cnfcp.gov.br/tesauro/00001541.htm'},
      {nome: 'Folha de Pernambuco — Pirão, a glória do Brasil', url: 'https://www.folhape.com.br/colunistas/folha-gastronomica/pirao-a-gloria-do-brasil/52729/'}
    ]
  },
  tapioca: {
    titulo: 'Tapioca da feira',
    regiao: 'Herança indígena · feira piauiense',
    resumo: 'A tapioca é um beiju feito com a goma da mandioca, transformado em uma massa quente e versátil para recheios doces ou salgados.',
    origem: 'Sua base vem dos povos indígenas que cultivavam e processavam a mandioca. O beiju já era produzido antes da colonização; a palavra tapioca passou a nomear a fécula e preparações feitas com ela. Por isso, não há uma única cidade brasileira que possa ser apontada como seu local de nascimento.',
    preparo: 'A goma hidratada é peneirada sobre uma chapa quente até formar um disco que se une pelo calor. Pode receber coco, queijo, manteiga, carnes, frutas ou doces. A versão do card combina queijo meia-cura, coco e calda de rapadura.',
    piaui: 'Nas feiras de Teresina e de outras cidades piauienses, a tapioca funciona como café da manhã, lanche e comida de encontro. O recheio da feira muda conforme a estação e a tradição de cada família.',
    fontes: [
      {nome: 'Fundação Joaquim Nabuco — Tapioca', url: 'https://pesquisaescolar.fundaj.gov.br/en/artigo/tapioca-/'},
      {nome: 'Fundação Joaquim Nabuco — Casa de farinha', url: 'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/casa-de-farinha/'},
      {nome: 'JC — De herança indígena à comida fitness: a história da tapioca', url: 'https://jc.uol.com.br/colunas/sabor-da-gente/2021/03/12041994-de-heranca-indigena-a-comida-fitness-conheca-a-historia-da-tapioca.html'}
    ]
  },
  'maria-isabel': {
    titulo: 'Maria Isabel',
    regiao: 'Piauí · receita de raiz',
    resumo: 'Arroz e carne de sol são cozidos juntos para formar um dos pratos mais reconhecidos da identidade alimentar piauiense.',
    origem: 'A origem regional é atribuída ao Piauí e está ligada à pecuária e à necessidade de aproveitar a carne de sol junto com o arroz. O nome Maria Isabel tem versões populares diferentes, mas não existe consenso documental sobre uma única personagem ou episódio que o tenha criado.',
    preparo: 'A carne de sol é picada e dourada com cebola, pimenta-de-cheiro e cheiro-verde. Depois, o arroz cozinha na mesma panela, absorvendo o caldo e os temperos. A receita pode receber acompanhamentos como ovo, banana ou paçoca.',
    piaui: 'É encontrado em todo o estado e aparece tanto no cotidiano quanto em festas, feiras e eventos oficiais. No Piauí, mais do que uma receita, é uma forma de reunir arroz, carne e memória familiar em uma só panela.',
    fontes: [
      {nome: 'Turismo Piauí — Maria Isabel', url: 'https://www.turismopiaui.com/cidades/piripiri/gastronomia/maria-isabel'},
      {nome: 'Governo do Piauí — Pratos da gastronomia piauiense', url: 'https://www.pi.gov.br/pratos-da-gastronomia-piauiense-unem-tradicao-memoria-e-sabor/'}
    ]
  },
  pacoca: {
    titulo: 'Paçoca de carne de sol',
    regiao: 'Sertão piauiense · tradição do pilão',
    resumo: 'Carne de sol, farinha de mandioca e temperos são socados até formar uma farofa úmida e aromática, feita para durar e alimentar.',
    origem: 'A preparação herdou dos povos indígenas o gesto de pilar alimentos. A palavra paçoca vem do tupi e está associada a esmigalhar ou pilar. A técnica foi adaptada pelos sertanejos para combinar carne bovina conservada com farinha de mandioca, facilitando o transporte e a conservação.',
    preparo: 'A carne é frita ou assada, desfiada e socada no pilão com farinha, cebola, manteiga de garrafa e cheiro-verde. A textura pode variar de mais fina a mais granulada, conforme o tempo de pilagem.',
    piaui: 'A paçoca de carne de sol é especialmente popular no Piauí e costuma acompanhar a Maria Isabel, o baião de dois ou uma banana. O pilão e a farinha d’água dão ao prato uma forte marca sertaneja.',
    fontes: [
      {nome: 'Turismo Piauí — Paçoca de carne de sol', url: 'https://www.turismopiaui.com/cidades/amarante/gastronomia/pacoca-de-carne-de-sol'},
      {nome: 'Arquivo Nacional — História Luso: Carne-seca', url: 'https://historialuso.arquivonacional.gov.br/index.php?option=com_content&view=article&id=5946&catid=2071&Itemid=496'}
    ]
  },
  panelada: {
    titulo: 'Panelada',
    regiao: 'Teresina · comida de mercado',
    resumo: 'O cozido de vísceras bovinas representa uma cozinha de aproveitamento, de preparo demorado e sabor intenso.',
    origem: 'Não há uma cidade ou pessoa reconhecida como criadora da panelada. O uso culinário de vísceras recebeu influências portuguesas e foi reinterpretado por cozinhas populares brasileiras. No Piauí, o preparo ganhou uma identidade própria nos mercados, bares e casas de família.',
    preparo: 'Bucho, tripas e partes como mocotó ou pata são cuidadosamente limpos, temperados e cozidos por longo tempo com ervas e condimentos. Cada cozinheiro pode acrescentar linguiça, tomate, pimentão e outros temperos.',
    piaui: 'Em Teresina, a panelada é associada aos mercados municipais, ao café da manhã reforçado e à comida de rua. Ela carrega memória de trabalho, convivência e aproveitamento integral dos alimentos.',
    fontes: [
      {nome: 'Turismo Piauí — Panelada', url: 'https://www.turismopiaui.com/gastronomia/panelada'},
      {nome: 'Governo do Piauí — Pratos da gastronomia piauiense', url: 'https://www.pi.gov.br/pratos-da-gastronomia-piauiense-unem-tradicao-memoria-e-sabor/'},
      {nome: 'UFPI/ABA — Pesquisa sobre a panelada em Teresina', url: 'https://www.abant.org.br/files/35rba-2026-7657510.pdf'}
    ]
  },
  mungunza: {
    titulo: 'Mungunzá doce',
    regiao: 'Nordeste · festas juninas',
    resumo: 'Milho branco cozido lentamente com leite, açúcar e especiarias forma um doce cremoso, presente nas festas e nas cozinhas de família.',
    origem: 'Não existe um ponto único de surgimento documentado para o prato. O nome mungunzá tem raízes africanas e a preparação ganhou versões regionais no Brasil. No Nordeste, o termo costuma designar o milho branco cozido; em outras regiões, nomes como canjica podem indicar preparos parecidos.',
    preparo: 'Os grãos de milho branco são demolhados e cozidos até ficarem macios. Depois recebem leite ou leite de coco, açúcar ou rapadura, canela e cravo. A receita do festival é servida cremosa e finalizada com canela.',
    piaui: 'No Piauí, o mungunzá doce aparece associado às festas juninas e ao calendário de celebrações comunitárias. O sabor do milho, do leite e das especiarias aproxima o prato das memórias de infância e das mesas de arraial.',
    fontes: [
      {nome: 'Embrapa — Canjica, mugunzá ou mungunzá', url: 'https://www.embrapa.br/web/agencia-de-informacao-tecnologica/cultivos/milho/pos-producao/agroindustria-do-milho/processamento/produtos-intermediarios/canjica'},
      {nome: 'Wikipédia — Munguzá', url: 'https://pt.wikipedia.org/wiki/Munguz%C3%A1'}
    ]
  },
  buriti: {
    titulo: 'Doce de buriti',
    regiao: 'Cerrado piauiense · fruto regional',
    resumo: 'A polpa alaranjada do buriti é transformada em doce de colher ou de corte, preservando um fruto ligado às áreas úmidas e aos modos de vida do cerrado.',
    origem: 'O doce não tem uma cidade única de origem: ele é tradicional nas regiões onde o buriti cresce, como Cerrado, Amazônia e Caatinga. A receita nasce do aproveitamento da polpa madura com açúcar, podendo receber especiarias e ser moldada em barra ou pasta.',
    preparo: 'A polpa é cozida lentamente com açúcar até concentrar, ganhar brilho e chegar à textura desejada. Pode ser embalada em palha, madeira ou papel e servida como doce de corte, geleia ou acompanhamento.',
    piaui: 'O doce é reconhecido como tradicional no Piauí. Municípios como Sebastião Leal e Palmeira do Piauí aparecem em iniciativas oficiais de produção artesanal, geração de renda e valorização dos derivados do buriti.',
    fontes: [
      {nome: 'Governo do Piauí — Certificação do doce de buriti', url: 'https://www.pi.gov.br/com-certificacao-de-origem-vegetal-industria-de-doce-de-buriti-aumenta-valor-agregado-e-demanda-por-produtos/'},
      {nome: 'ADAPI — Derivados artesanais do buriti em Palmeira do Piauí', url: 'https://portal.pi.gov.br/adapi/2025/10/28/cooperativa-de-palmeira-do-piaui-recebe-certificado-da-sada-por-producao-artesanal-de-derivados-do-buriti/'}
    ]
  },
  capote: {
    titulo: 'Capote',
    regiao: 'Interior do Piauí · cozinha sertaneja',
    resumo: 'Capote é o nome usado no Piauí para a galinha-d’angola, ave que aparece em cozidos, assados e no tradicional arroz de capote.',
    origem: 'A galinha-d’angola é originária da África e foi trazida para o Brasil durante o período colonial. Depois de se adaptar ao clima local, passou a integrar criações e receitas brasileiras. O arroz de capote se consolidou como uma preparação regional, sem um único inventor ou cidade de nascimento documentados.',
    preparo: 'A ave é limpa e cozida até ficar macia; seu caldo pode ser usado para cozinhar o arroz. Cebola, alho, pimentão, tomate, colorau e cheiro-verde aparecem em versões caseiras, que também podem servir o capote frito ou refogado.',
    piaui: 'No Piauí, o capote é uma referência da cozinha sertaneja e pode aparecer sozinho, com farofa, ou junto do arroz. A receita valoriza o caldo do cozimento e os temperos disponíveis em cada casa.',
    fontes: [
      {nome: 'Meio News — Sabores do Piauí: arroz de capote', url: 'https://www.meionews.com/piaui/sabores-do-piaui-a-historia-por-tras-dos-pratos-tipicos-que-marcam-a-culinaria-local-544496/slide/134896'},
      {nome: 'Governo do Piauí — Pratos da gastronomia piauiense', url: 'https://www.pi.gov.br/pratos-da-gastronomia-piauiense-unem-tradicao-memoria-e-sabor/'}
    ]
  },
  cajuina: {
    titulo: 'Cajuína',
    regiao: 'Piauí · bebida e hospitalidade',
    resumo: 'A bebida dourada é feita do suco de caju clarificado e cozido em garrafas, preservando um saber transmitido entre famílias produtoras.',
    origem: 'A produção tradicional foi desenvolvida ao longo do tempo no Piauí; não se trata de uma receita criada por uma única pessoa. Em 15 de maio de 2014, o IPHAN aprovou o registro da produção tradicional e das práticas socioculturais associadas à cajuína no Livro de Registro dos Saberes.',
    preparo: 'Os cajus são selecionados, o suco é extraído e passa pelo “corte”, etapa de clarificação que separa o tanino. Depois, é filtrado, engarrafado e cozido em banho-maria. O controle de cada etapa influencia a cor, o sabor e a transparência da bebida.',
    piaui: 'A cajuína está ligada à hospitalidade piauiense: historicamente era oferecida às visitas e em aniversários, casamentos e outras celebrações. O registro do IPHAN reconhece não só a bebida, mas também os conhecimentos, as práticas e a transmissão entre gerações.',
    fontes: [
      {nome: 'IPHAN — Produção tradicional e práticas associadas à cajuína', url: 'https://bcr.iphan.gov.br/acoes-de-salvaguarda/registro-da-producao-tradicional-e-das-praticas-socioculturais-associadas-a-cajuina-no-piaui-como-patrimonio-cultural-do-brasil/'},
      {nome: 'IPHAN — Certidão do registro da cajuína', url: 'http://portal.iphan.gov.br/uploads/ckfinder/arquivos/Certidao_cajuina_piaui.pdf'}
    ]
  }
};

const modalPrato = document.getElementById('modal-prato');
if (modalPrato) {
  const modalPratoFechar = modalPrato.querySelector('[data-fechar-prato]');
const modalPratoImagem = document.getElementById('modal-prato-imagem');
const modalPratoRegiao = document.getElementById('modal-prato-regiao');
  const modalPratoTitulo = document.getElementById('modal-prato-titulo');
  const modalPratoResumo = document.getElementById('modal-prato-resumo');
  const modalPratoOrigem = document.getElementById('modal-prato-origem');
  const modalPratoPreparo = document.getElementById('modal-prato-preparo');
  const modalPratoPiaui = document.getElementById('modal-prato-piaui');
  const modalPratoFontes = document.getElementById('modal-prato-fontes');
  let focoAnteriorPrato = null;
  let modalPratoTimeout;

  function fecharModalPrato() {
    if (modalPrato.hidden) return;
    clearTimeout(modalPratoTimeout);
    modalPrato.classList.remove('visivel');
    document.body.classList.remove('modal-aberta');
    modalPratoTimeout = setTimeout(() => {
      modalPrato.hidden = true;
      if (focoAnteriorPrato && typeof focoAnteriorPrato.focus === 'function') focoAnteriorPrato.focus();
    }, 250);
  }

  function abrirModalPrato(chave, botao) {
    const prato = dadosPratos[chave];
    if (!prato) throw new Error(`Não há pesquisa cadastrada para o prato "${chave}".`);
    const imagemCard = botao.closest('.card').querySelector('.foto-prato');
    if (!imagemCard) throw new Error(`Não há imagem cadastrada para o prato "${chave}".`);

    modalPratoImagem.src = imagemCard.getAttribute('src');
    modalPratoImagem.alt = imagemCard.getAttribute('alt') || prato.titulo;
    modalPratoRegiao.textContent = prato.regiao;
    modalPratoTitulo.textContent = prato.titulo;
    modalPratoResumo.textContent = prato.resumo;
    modalPratoOrigem.textContent = prato.origem;
    modalPratoPreparo.textContent = prato.preparo;
    modalPratoPiaui.textContent = prato.piaui;
    modalPratoFontes.replaceChildren();

    prato.fontes.forEach(fonte => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = fonte.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = fonte.nome;
      item.append(link);
      modalPratoFontes.append(item);
    });

    clearTimeout(modalPratoTimeout);
    focoAnteriorPrato = document.activeElement;
    modalPrato.hidden = false;
    document.body.classList.add('modal-aberta');
    requestAnimationFrame(() => {
      modalPrato.classList.add('visivel');
      modalPratoFechar.focus();
    });
  }

  document.querySelectorAll('[data-prato]').forEach(botao => {
    botao.addEventListener('click', () => abrirModalPrato(botao.dataset.prato, botao));
  });
  modalPratoFechar.addEventListener('click', fecharModalPrato);
  modalPrato.addEventListener('click', event => {
    if (event.target === modalPrato) fecharModalPrato();
  });
  addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modalPrato.hidden) fecharModalPrato();
  });
}

/* inscrição do festival */
const inscricao = document.getElementById('inscricao');
const modalConfirmacao = document.getElementById('modal-confirmacao');
let modalTimeout;

function mostrarConfirmacao() {
  clearTimeout(modalTimeout);
  modalConfirmacao.hidden = false;
  requestAnimationFrame(() => {
    modalConfirmacao.classList.add('visivel');
    modalConfirmacao.focus();
  });
  modalTimeout = setTimeout(() => {
    modalConfirmacao.classList.remove('visivel');
    setTimeout(() => {
      modalConfirmacao.hidden = true;
    }, 250);
  }, 3000);
}

if (inscricao) {
  const inscricaoBotao = inscricao.querySelector('button[type="submit"]');
  const inscricaoStatus = document.getElementById('inscricao-status');

  inscricao.addEventListener('submit', async event => {
    event.preventDefault();
    inscricaoBotao.disabled = true;
    inscricaoBotao.textContent = 'Enviando...';
    inscricaoStatus.className = 'form-status';
    inscricaoStatus.textContent = 'Registrando sua participação...';

    try {
      const resposta = await fetch('/api/participacoes', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(Object.fromEntries(new FormData(inscricao)))
      });
      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.message || 'Não foi possível registrar a participação.');
      }

      inscricao.reset();
      inscricaoBotao.textContent = 'Participação registrada!';
      inscricaoStatus.textContent = 'Sua participação foi salva com sucesso.';
      mostrarConfirmacao();
    } catch (erro) {
      inscricaoBotao.textContent = 'Tentar novamente';
      inscricaoStatus.className = 'form-status erro';
      inscricaoStatus.textContent = erro.message || 'Não foi possível registrar a participação.';
    } finally {
      inscricaoBotao.disabled = false;
    }
  });
}

/* revelar ao rolar — conferência por scroll (nunca deixa seção em branco) */
const pendentes = new Set(document.querySelectorAll('.revelar'));
pendentes.forEach((el, i) => el.style.transitionDelay = (i % 4) * 90 + 'ms');

let agendado = false;
function conferir(){
  agendado = false;
  const limite = innerHeight - 60;
  pendentes.forEach(el => {
    if (el.getBoundingClientRect().top < limite){
      el.classList.add('visivel');
      pendentes.delete(el);
    }
  });
  if (!pendentes.size) removeEventListener('scroll', agendar);
}
function agendar(){
  if (!agendado){ agendado = true; requestAnimationFrame(conferir); }
}
addEventListener('scroll', agendar, {passive:true});
addEventListener('resize', agendar);
addEventListener('load', conferir);
conferir();
