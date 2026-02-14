// ============================================================
// CODE WITH BILLIE EILISH v3.0 FINAL
// Estrutura: Letra → Fundamentos → Código → Dicas
// ============================================================

const TRACKS = [
  {
    id: 0,
    title: "Ocean Eyes",
    tag: "Variáveis & Tipos",
    emoji: "🌊",
    instrument: "🎹",
    instrumentName: "Piano",
    desc: "Primeiros passos",
    note: 261.63,
    difficulty: "easy",
    prerequisite: null,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"I've been watching you... Can't stop staring at those ocean eyes"</p>
        <p class="connection-text">🌊 Assim como os olhos oceânicos <strong>observam e memorizam</strong>, variáveis observam e guardam dados.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p>Variáveis são <strong>caixas com nome que guardam informações</strong>. Imagine gavetas etiquetadas onde você guarda diferentes tipos de objetos.</p>
      
      <p><strong>Por que usar variáveis?</strong></p>
      <ul>
        <li>Guardar dados para usar depois</li>
        <li>Evitar repetir valores no código</li>
        <li>Tornar código mais legível e manutenível</li>
      </ul>

      <div class="concept-box">
        <h5>Tipos de Dados em JavaScript</h5>
        <p><strong>String (texto):</strong> <code>let nome = "Billie";</code></p>
        <p><strong>Number (número):</strong> <code>let idade = 22;</code></p>
        <p><strong>Boolean (verdadeiro/falso):</strong> <code>let ativo = true;</code></p>
        <p><strong>Array (lista):</strong> <code>let musicas = ["Ocean Eyes", "Bad Guy"];</code></p>
        <p><strong>Object (objeto):</strong> <code>let pessoa = {nome: "Billie", idade: 22};</code></p>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-0" rows="18">// Criando variáveis com dados de uma música
let titulo = "Ocean Eyes";
let artista = "Billie Eilish";
let ano = 2016;
let duracao = 200; // segundos
let curtidas = 2400000000;

// Criar card visual
let card = document.createElement('div');
card.style.cssText = 'background: linear-gradient(135deg, #1e3a8a, #0ea5e9); padding: 25px; border-radius: 15px; color: white; max-width: 350px; margin: 20px auto; box-shadow: 0 20px 60px rgba(0,0,0,0.3);';

card.innerHTML = \`
  <h2 style="margin: 0 0 10px 0;">🌊 \${titulo}</h2>
  <p style="opacity: 0.9;"><strong>Artista:</strong> \${artista}</p>
  <p style="opacity: 0.9;"><strong>Ano:</strong> \${ano}</p>
  <p style="opacity: 0.9;"><strong>Duração:</strong> \${Math.floor(duracao/60)}:\${duracao%60}</p>
  <p style="opacity: 0.9;"><strong>Curtidas:</strong> \${curtidas.toLocaleString()}</p>
\`;

document.body.appendChild(card);
console.log("✅ Variáveis em ação!");</textarea>
        <button class="run-btn" onclick="runCode(0)">▶ Executar Código</button>
        <div class="output" id="output-0"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>let vs const</strong>
          <p><code>let</code> para valores que mudam<br><code>const</code> para fixos</p>
        </div>
        <div class="tip-card">
          <strong>Template strings</strong>
          <p>Use \${variavel} dentro de crases para inserir valores</p>
        </div>
        <div class="tip-card">
          <strong>typeof</strong>
          <p><code>typeof nome</code> mostra o tipo da variável</p>
        </div>
        <div class="tip-card">
          <strong>Nomes descritivos</strong>
          <p>Use <code>nomeUsuario</code> não <code>x</code> ou <code>a1</code></p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>No trabalho:</strong> 80% dos bugs vêm de tipos errados. Sempre declare corretamente!
      </div>
    `
  },

  {
    id: 1,
    title: "Bad Guy",
    tag: "Condicionais",
    emoji: "😈",
    instrument: "🎸",
    instrumentName: "Guitarra",
    desc: "Decisões no código",
    note: 293.66,
    difficulty: "easy",
    prerequisite: 0,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"I'm that bad type... I'm the bad guy, duh"</p>
        <p class="connection-text">😈 Bad guy ou good guy? <strong>if/else toma decisões</strong> no código.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p>Condicionais são <strong>encruzilhadas</strong> no código. Baseado em uma condição, o programa segue um caminho ou outro.</p>
      
      <p><strong>Como funciona?</strong></p>
      <ul>
        <li>Programa testa uma condição (verdadeira ou falsa)</li>
        <li>Se verdadeira, executa um bloco de código</li>
        <li>Se falsa, executa outro bloco (else) ou pula</li>
      </ul>

      <div class="concept-box">
        <h5>Estrutura if/else</h5>
        <pre><code><span class="kw">if</span> (condicao) {
  <span class="cm">// Se verdadeiro</span>
} <span class="kw">else</span> {
  <span class="cm">// Se falso</span>
}</code></pre>
        <p><strong>Operadores:</strong> <code>===</code> igual, <code>!==</code> diferente, <code>&gt;</code> maior, <code>&lt;</code> menor, <code>&gt;=</code> maior/igual, <code>&lt;=</code> menor/igual</p>
        <p><strong>Lógicos:</strong> <code>&&</code> E (ambos true), <code>||</code> OU (um true), <code>!</code> NÃO (inverte)</p>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-1" rows="20">// Sistema de acesso a show 18+
function verificarAcesso(nome, idade, vip) {
  let resultado = document.createElement('div');
  resultado.style.cssText = 'background: #1a1a2e; padding: 25px; border-radius: 12px; color: white; max-width: 400px; margin: 20px auto; text-align: center;';
  
  if (vip) {
    resultado.innerHTML = \`
      <div style="font-size: 64px;">⭐</div>
      <h2 style="color: #ffd700;">\${nome} - VIP ACCESS</h2>
      <p>Bem-vindo ao camarote!</p>
    \`;
  } else if (idade >= 18) {
    resultado.innerHTML = \`
      <div style="font-size: 64px;">✅</div>
      <h2 style="color: #39ff14;">\${nome} - PODE ENTRAR</h2>
      <p>Você tem \${idade} anos. Aproveite!</p>
    \`;
  } else {
    let falta = 18 - idade;
    resultado.innerHTML = \`
      <div style="font-size: 64px;">❌</div>
      <h2 style="color: #ff6b6b;">MENOR DE IDADE</h2>
      <p>\${nome}, volte daqui \${falta} ano\${falta > 1 ? 's' : ''}!</p>
    \`;
  }
  
  document.body.appendChild(resultado);
}

// Testar
verificarAcesso("Ana", 22, false);
verificarAcesso("João", 16, false);
verificarAcesso("Billie", 17, true);</textarea>
        <button class="run-btn" onclick="runCode(1)">▶ Executar Código</button>
        <div class="output" id="output-1"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>=== vs ==</strong>
          <p>Sempre use <code>===</code> (compara valor E tipo). Nunca <code>==</code></p>
        </div>
        <div class="tip-card">
          <strong>else if</strong>
          <p>Para múltiplas condições em sequência</p>
        </div>
        <div class="tip-card">
          <strong>Ternário</strong>
          <p><code>idade >= 18 ? "Sim" : "Não"</code> é if/else curto</p>
        </div>
        <div class="tip-card">
          <strong>Switch</strong>
          <p>Para muitas condições iguais, use <code>switch</code></p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Aplicação:</strong> Controle de acesso, validações, fluxos. 40% da lógica em apps!
      </div>
    `
  },

  {
    id: 2,
    title: "CHIHIRO",
    tag: "Loops & Arrays",
    emoji: "🦋",
    instrument: "🎻",
    instrumentName: "Violino",
    desc: "Repita ações",
    note: 329.63,
    difficulty: "easy",
    prerequisite: 1,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"Open up the door, can you open up the door?"</p>
        <p class="connection-text">🦋 <strong>Loops atravessam portas repetidamente</strong>, visitando cada elemento.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>Loops</strong> (laços) repetem ações automaticamente. <strong>Arrays</strong> (listas) guardam múltiplos valores.</p>
      
      <p><strong>Por que usar?</strong></p>
      <ul>
        <li>Evitar copiar/colar código 100 vezes</li>
        <li>Processar listas de dados</li>
        <li>Executar tarefas repetitivas</li>
      </ul>

      <div class="concept-box">
        <h5>for Loop</h5>
        <pre><code><span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">0</span>; i < <span class="num">5</span>; i++) {
  console.<span class="fn">log</span>(i); <span class="cm">// 0, 1, 2, 3, 4</span>
}</code></pre>
        <h5>Arrays</h5>
        <pre><code><span class="kw">let</span> musicas = [<span class="str">"Ocean Eyes"</span>, <span class="str">"Bad Guy"</span>];
musicas[<span class="num">0</span>]  <span class="cm">// "Ocean Eyes" (índice começa em 0!)</span>
musicas.<span class="fn">forEach</span>(m => console.<span class="fn">log</span>(m));</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-2" rows="22">// Playlist do álbum
let album = [
  { titulo: "SKINNY", duracao: 219 },
  { titulo: "LUNCH", duracao: 179 },
  { titulo: "CHIHIRO", duracao: 305 },
  { titulo: "BIRDS OF A FEATHER", duracao: 210 }
];

let player = document.createElement('div');
player.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); padding: 30px; border-radius: 20px; max-width: 500px; margin: 20px auto; color: white;';
player.innerHTML = '<h2 style="text-align: center; margin: 0 0 20px 0;">🦋 Hit Me Hard and Soft</h2>';

// Loop para cada música
let total = 0;
album.forEach(function(musica, index) {
  total += musica.duracao;
  
  let mins = Math.floor(musica.duracao / 60);
  let segs = musica.duracao % 60;
  
  let item = document.createElement('div');
  item.style.cssText = 'background: rgba(255,255,255,0.1); padding: 12px; margin: 8px 0; border-radius: 10px; display: flex; justify-content: space-between; cursor: pointer;';
  item.onmouseover = () => item.style.background = 'rgba(255,255,255,0.2)';
  item.onmouseout = () => item.style.background = 'rgba(255,255,255,0.1)';
  
  item.innerHTML = \`<strong>\${index + 1}. \${musica.titulo}</strong> <span>\${mins}:\${segs < 10 ? '0' : ''}\${segs}</span>\`;
  player.appendChild(item);
});

player.innerHTML += \`<p style="text-align: center; margin-top: 20px; opacity: 0.9;"><strong>\${album.length} músicas • \${Math.floor(total/60)} min</strong></p>\`;
document.body.appendChild(player);</textarea>
        <button class="run-btn" onclick="runCode(2)">▶ Executar Código</button>
        <div class="output" id="output-2"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>Índice começa em 0</strong>
          <p>Primeiro item é [0], não [1]</p>
        </div>
        <div class="tip-card">
          <strong>.push() .pop()</strong>
          <p>Adiciona/remove do final do array</p>
        </div>
        <div class="tip-card">
          <strong>.length</strong>
          <p>Quantidade de itens no array</p>
        </div>
        <div class="tip-card">
          <strong>.map() .filter()</strong>
          <p>Transforma e filtra arrays</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Uso real:</strong> Feeds, listas de produtos, resultados de busca - tudo é loop!
      </div>
    `
  },

  {
    id: 3,
    title: "COPYCAT",
    tag: "Funções",
    emoji: "🎭",
    instrument: "🥁",
    instrumentName: "Bateria",
    desc: "Reutilize código",
    note: 349.23,
    difficulty: "medium",
    prerequisite: 2,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"Copycat trying to cop my manner"</p>
        <p class="connection-text">🎭 Não seja copycat! <strong>Funções reutilizam sem copiar</strong>. DRY: Don't Repeat Yourself.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p>Funções são <strong>blocos de código com nome</strong> que executam uma tarefa específica. Como receitas: escreva uma vez, use infinitas vezes.</p>
      
      <p><strong>Benefícios:</strong></p>
      <ul>
        <li>Evita repetição de código</li>
        <li>Organiza e modulariza o programa</li>
        <li>Facilita manutenção e testes</li>
        <li>Permite reutilizar em outros projetos</li>
      </ul>

      <div class="concept-box">
        <h5>Declaração e Uso</h5>
        <pre><code><span class="kw">function</span> <span class="fn">somar</span>(a, b) {
  <span class="kw">return</span> a + b;
}

<span class="kw">let</span> resultado = <span class="fn">somar</span>(<span class="num">5</span>, <span class="num">3</span>); <span class="cm">// 8</span></code></pre>
        <h5>Arrow Function (moderno)</h5>
        <pre><code><span class="kw">const</span> <span class="fn">somar</span> = (a, b) => a + b;</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-3" rows="20">// Calculadora de royalties

function calcularGanho(streams, valorPorStream) {
  return streams * valorPorStream;
}

function formatarDolar(valor) {
  return '$' + valor.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

let musicas = [
  { nome: "Bad Guy", streams: 2100000000 },
  { nome: "Lovely", streams: 1800000000 },
  { nome: "Ocean Eyes", streams: 1200000000 }
];

let container = document.createElement('div');
container.innerHTML = '<h2 style="color: white; text-align: center;">💰 Royalties Spotify</h2>';

musicas.forEach(function(m) {
  let ganho = calcularGanho(m.streams, 0.003);
  
  let card = document.createElement('div');
  card.style.cssText = 'background: #1a1a2e; padding: 20px; margin: 10px auto; max-width: 400px; border-radius: 12px; color: white;';
  card.innerHTML = \`
    <h3 style="margin: 0 0 10px 0;">🎭 \${m.nome}</h3>
    <p>Streams: \${m.streams.toLocaleString()}</p>
    <p style="font-size: 24px; color: #39ff14;"><strong>\${formatarDolar(ganho)}</strong></p>
  \`;
  container.appendChild(card);
});

document.body.appendChild(container);</textarea>
        <button class="run-btn" onclick="runCode(3)">▶ Executar Código</button>
        <div class="output" id="output-3"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>return</strong>
          <p>Devolve valor. Sem return = undefined</p>
        </div>
        <div class="tip-card">
          <strong>Parâmetros</strong>
          <p>Valores passados para função usar</p>
        </div>
        <div class="tip-card">
          <strong>Escopo</strong>
          <p>Variáveis dentro só existem lá</p>
        </div>
        <div class="tip-card">
          <strong>Nome descritivo</strong>
          <p><code>calcularTotal()</code> > <code>func1()</code></p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Princípio DRY:</strong> Código repetido = bug multiplicado!
      </div>
    `
  },

  {
    id: 4,
    title: "Happier Than Ever",
    tag: "Objetos",
    emoji: "💔",
    instrument: "🎺",
    instrumentName: "Trompete",
    desc: "Organize dados",
    note: 392.0,
    difficulty: "medium",
    prerequisite: 3,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"You made me hate this city"</p>
        <p class="connection-text">💔 Relacionamentos complexos. <strong>Objetos agrupam dados relacionados</strong>.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p>Objetos são <strong>coleções de propriedades</strong> (pares chave-valor). Como uma ficha com várias informações sobre algo.</p>
      
      <p><strong>Quando usar?</strong></p>
      <ul>
        <li>Agrupar dados relacionados</li>
        <li>Representar entidades do mundo real</li>
        <li>Organizar código complexo</li>
      </ul>

      <div class="concept-box">
        <h5>Criando e Acessando</h5>
        <pre><code><span class="kw">let</span> musica = {
  titulo: <span class="str">"Ocean Eyes"</span>,
  ano: <span class="num">2016</span>
};

musica.<span class="nm">titulo</span>  <span class="cm">// "Ocean Eyes"</span>
musica[<span class="str">"ano"</span>]  <span class="cm">// 2016</span></code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-4" rows="18">// Perfil da Billie
let artista = {
  nome: "Billie Eilish",
  idade: 22,
  albuns: ["dont smile at me", "WHEN WE ALL FALL ASLEEP", "Happier Than Ever", "Hit Me Hard and Soft"],
  premios: { grammy: 9, oscar: 1, brit: 3 }
};

let card = document.createElement('div');
card.style.cssText = 'background: linear-gradient(135deg, #2d1b69, #5b2a86); padding: 30px; border-radius: 20px; color: white; max-width: 450px; margin: 20px auto;';

card.innerHTML = \`
  <h2 style="text-align: center;">💔 \${artista.nome}</h2>
  <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 12px; margin: 15px 0;">
    <p><strong>Idade:</strong> \${artista.idade} anos</p>
    <p><strong>Álbuns:</strong> \${artista.albuns.length}</p>
    <p><strong>Grammy:</strong> \${artista.premios.grammy} | <strong>Oscar:</strong> \${artista.premios.oscar}</p>
  </div>
  <p style="opacity: 0.8;">\${artista.albuns.join(" • ")}</p>
\`;

document.body.appendChild(card);</textarea>
        <button class="run-btn" onclick="runCode(4)">▶ Executar Código</button>
        <div class="output" id="output-4"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>objeto.chave</strong>
          <p>Notação de ponto (mais comum)</p>
        </div>
        <div class="tip-card">
          <strong>objeto["chave"]</strong>
          <p>Notação de colchetes (chave dinâmica)</p>
        </div>
        <div class="tip-card">
          <strong>Aninhamento</strong>
          <p>Objeto dentro de objeto é comum</p>
        </div>
        <div class="tip-card">
          <strong>JSON</strong>
          <p>Formato universal baseado em objetos JS</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>APIs:</strong> Toda API retorna objetos (JSON)!
      </div>
    `
  },

  {
    id: 5,
    title: "What Was I Made For?",
    tag: "DOM",
    emoji: "🌟",
    instrument: "🎷",
    instrumentName: "Saxofone",
    desc: "Manipule a página",
    note: 440.0,
    difficulty: "medium",
    prerequisite: 4,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"What was I made for?"</p>
        <p class="connection-text">🌟 JavaScript foi feito para <strong>manipular o DOM</strong> - criar, modificar elementos.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>DOM</strong> (Document Object Model) é a árvore de elementos HTML que JavaScript pode modificar dinamicamente.</p>
      
      <p><strong>O que você pode fazer?</strong></p>
      <ul>
        <li>Criar novos elementos</li>
        <li>Modificar textos e estilos</li>
        <li>Deletar elementos</li>
        <li>Reagir a eventos do usuário</li>
      </ul>

      <div class="concept-box">
        <h5>Métodos Principais</h5>
        <pre><code><span class="cm">// Criar</span>
<span class="kw">let</span> div = document.<span class="fn">createElement</span>(<span class="str">'div'</span>);

<span class="cm">// Modificar</span>
div.<span class="nm">textContent</span> = <span class="str">"Olá"</span>;
div.<span class="nm">style</span>.<span class="nm">color</span> = <span class="str">"red"</span>;

<span class="cm">// Adicionar à página</span>
document.<span class="nm">body</span>.<span class="fn">appendChild</span>(div);</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-5" rows="20">// Construtor de playlist interativo

let app = document.createElement('div');
app.style.cssText = 'background: #0f0f23; padding: 30px; border-radius: 20px; max-width: 500px; margin: 20px auto; color: white;';

app.innerHTML = \`
  <h2 style="text-align: center;">🌟 Minha Playlist</h2>
  <input id="musicInput" placeholder="Nome da música..." style="width: 100%; padding: 12px; border-radius: 8px; border: none; margin: 10px 0;">
  <button id="addBtn" style="background: #39ff14; color: black; border: none; padding: 12px; border-radius: 8px; font-weight: bold; cursor: pointer; width: 100%;">➕ Adicionar</button>
  <div id="lista" style="margin-top: 20px;"></div>
\`;

document.body.appendChild(app);

let contador = 0;
document.getElementById('addBtn').onclick = function() {
  let nome = document.getElementById('musicInput').value.trim();
  if (nome) {
    contador++;
    let item = document.createElement('div');
    item.style.cssText = 'background: rgba(57,255,20,0.1); padding: 15px; margin: 8px 0; border-radius: 10px; display: flex; justify-content: space-between;';
    item.innerHTML = \`
      <span><strong>\${contador}.</strong> \${nome}</span>
      <button onclick="this.parentElement.remove()" style="background: #ff4444; color: white; border: none; padding: 5px 12px; border-radius: 5px; cursor: pointer;">🗑️</button>
    \`;
    document.getElementById('lista').appendChild(item);
    document.getElementById('musicInput').value = '';
  }
};</textarea>
        <button class="run-btn" onclick="runCode(5)">▶ Executar Código</button>
        <div class="output" id="output-5"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>createElement</strong>
          <p>Cria novo elemento HTML</p>
        </div>
        <div class="tip-card">
          <strong>appendChild</strong>
          <p>Adiciona elemento como filho</p>
        </div>
        <div class="tip-card">
          <strong>.innerHTML</strong>
          <p>Define HTML interno como string</p>
        </div>
        <div class="tip-card">
          <strong>.style</strong>
          <p>Modifica CSS via JavaScript</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Frameworks:</strong> React/Vue manipulam DOM automaticamente, mas saber DOM é essencial!
      </div>
    `
  },

  {
    id: 6,
    title: "LUNCH",
    tag: "Eventos",
    emoji: "🍽️",
    instrument: "🪕",
    instrumentName: "Banjo",
    desc: "Responda ações",
    note: 493.88,
    difficulty: "medium",
    prerequisite: 5,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"I could eat that girl for lunch"</p>
        <p class="connection-text">🍽️ Timing perfeito. <strong>Eventos capturam ações</strong>: cliques, teclas, movimentos.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>Eventos</strong> são ações que acontecem na página. JavaScript "escuta" e responde a essas ações.</p>
      
      <p><strong>Eventos comuns:</strong></p>
      <ul>
        <li><code>click</code> - usuário clicou</li>
        <li><code>keypress</code> - tecla pressionada</li>
        <li><code>mouseover</code> - mouse passou em cima</li>
        <li><code>submit</code> - formulário enviado</li>
      </ul>

      <div class="concept-box">
        <h5>addEventListener</h5>
        <pre><code>elemento.<span class="fn">addEventListener</span>(<span class="str">'click'</span>, <span class="kw">function</span>() {
  console.<span class="fn">log</span>(<span class="str">'Clicou!'</span>);
});</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-6" rows="18">// Contador de curtidas
let curtidas = 0;

let container = document.createElement('div');
container.style.cssText = 'background: linear-gradient(135deg, #f093fb, #f5576c); padding: 40px; border-radius: 20px; text-align: center; max-width: 350px; margin: 20px auto; color: white;';

let display = document.createElement('h1');
display.style.cssText = 'font-size: 72px; margin: 20px 0;';
display.textContent = '❤️ 0';
container.appendChild(display);

let botao = document.createElement('button');
botao.textContent = '🍽️ Curtir LUNCH';
botao.style.cssText = 'background: white; color: #f5576c; border: none; padding: 20px 40px; font-size: 20px; border-radius: 50px; cursor: pointer; font-weight: bold;';
container.appendChild(botao);

botao.addEventListener('click', function() {
  curtidas++;
  display.textContent = '❤️ ' + curtidas;
  if (curtidas === 10) alert('🎉 Você ama LUNCH!');
});

document.body.appendChild(container);</textarea>
        <button class="run-btn" onclick="runCode(6)">▶ Executar Código</button>
        <div class="output" id="output-6"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>addEventListener</strong>
          <p>Forma moderna recomendada</p>
        </div>
        <div class="tip-card">
          <strong>event object</strong>
          <p><code>e.target</code> dá info do evento</p>
        </div>
        <div class="tip-card">
          <strong>preventDefault()</strong>
          <p>Cancela comportamento padrão</p>
        </div>
        <div class="tip-card">
          <strong>Múltiplos listeners</strong>
          <p>Mesmo elemento pode ter vários</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Interatividade:</strong> Sem eventos = site estático!
      </div>
    `
  },

  {
    id: 7,
    title: "Birds of a Feather",
    tag: "Fetch API",
    emoji: "🕊️",
    instrument: "🎼",
    instrumentName: "Partitura",
    desc: "Busque dados externos",
    note: 523.25,
    difficulty: "medium",
    prerequisite: 6,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"Birds of a feather, we should stick together"</p>
        <p class="connection-text">🕊️ Conectar-se. <strong>Fetch API busca dados de servidores</strong> externos.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>Fetch</strong> busca dados de APIs (servidores) na internet. Como pedir informações de outro computador.</p>
      
      <p><strong>Como funciona?</strong></p>
      <ul>
        <li>Você faz requisição para uma URL</li>
        <li>Servidor processa e retorna dados</li>
        <li>JavaScript recebe e usa os dados</li>
      </ul>

      <div class="concept-box">
        <h5>Com async/await</h5>
        <pre><code><span class="kw">async function</span> <span class="fn">buscar</span>() {
  <span class="kw">let</span> response = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'url'</span>);
  <span class="kw">let</span> dados = <span class="kw">await</span> response.<span class="fn">json</span>();
  <span class="kw">return</span> dados;
}</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-7" rows="16">// Buscar citação aleatória

async function buscarCitacao() {
  let container = document.createElement('div');
  container.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); padding: 30px; border-radius: 20px; max-width: 500px; margin: 20px auto; color: white; text-align: center;';
  container.innerHTML = '<p>🕊️ Carregando...</p>';
  document.body.appendChild(container);
  
  try {
    let response = await fetch('https://api.quotable.io/random');
    let data = await response.json();
    
    container.innerHTML = \`
      <div style="font-size: 48px; margin-bottom: 20px;">🕊️</div>
      <p style="font-size: 20px; font-style: italic; line-height: 1.6;">"\${data.content}"</p>
      <p style="text-align: right; opacity: 0.9; margin-top: 20px;">— \${data.author}</p>
    \`;
  } catch (erro) {
    container.innerHTML = '<p style="color: #ff6b6b;">❌ Erro</p>';
  }
}

buscarCitacao();</textarea>
        <button class="run-btn" onclick="runCode(7)">▶ Executar Código</button>
        <div class="output" id="output-7"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>.json()</strong>
          <p>Converte resposta para objeto JS</p>
        </div>
        <div class="tip-card">
          <strong>try/catch</strong>
          <p>Sempre trate erros!</p>
        </div>
        <div class="tip-card">
          <strong>await</strong>
          <p>Espera promise resolver</p>
        </div>
        <div class="tip-card">
          <strong>APIs públicas</strong>
          <p>Teste com APIs grátis primeiro</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Essencial:</strong> Todo app consome APIs!
      </div>
    `
  },

  {
    id: 8,
    title: "Wildflower",
    tag: "LocalStorage",
    emoji: "🌸",
    instrument: "🪘",
    instrumentName: "Tambor",
    desc: "Salve dados localmente",
    note: 587.33,
    difficulty: "medium",
    prerequisite: 7,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"Things fall apart and time breaks your heart"</p>
        <p class="connection-text">🌸 Memórias persistem. <strong>LocalStorage salva dados no navegador</strong>.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>LocalStorage</strong> é um mini banco de dados no navegador que persiste mesmo após fechar a aba.</p>
      
      <p><strong>Casos de uso:</strong></p>
      <ul>
        <li>Preferências do usuário</li>
        <li>Carrinho de compras</li>
        <li>Progresso em jogos</li>
        <li>Tema dark/light</li>
      </ul>

      <div class="concept-box">
        <h5>Métodos</h5>
        <pre><code><span class="cm">// Salvar</span>
localStorage.<span class="fn">setItem</span>(<span class="str">'chave'</span>, <span class="str">'valor'</span>);

<span class="cm">// Buscar</span>
localStorage.<span class="fn">getItem</span>(<span class="str">'chave'</span>);

<span class="cm">// Remover</span>
localStorage.<span class="fn">removeItem</span>(<span class="str">'chave'</span>);</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-8" rows="20">// App de notas persistentes

let container = document.createElement('div');
container.style.cssText = 'background: #1a1a2e; padding: 30px; border-radius: 20px; max-width: 500px; margin: 20px auto; color: white;';

container.innerHTML = \`
  <h2 style="text-align: center;">🌸 Minhas Notas</h2>
  <textarea id="notas" placeholder="Escreva..." style="width: 100%; min-height: 150px; padding: 15px; border-radius: 10px; border: none; resize: vertical;"></textarea>
  <div style="display: flex; gap: 10px; margin-top: 15px;">
    <button id="salvar" style="flex: 1; background: #39ff14; color: black; border: none; padding: 12px; border-radius: 8px; font-weight: bold; cursor: pointer;">💾 Salvar</button>
    <button id="limpar" style="flex: 1; background: #ff4444; color: white; border: none; padding: 12px; border-radius: 8px; font-weight: bold; cursor: pointer;">🗑️ Limpar</button>
  </div>
  <p id="status" style="text-align: center; margin-top: 15px;"></p>
\`;

document.body.appendChild(container);

// Carregar
let salvo = localStorage.getItem('minhasNotas');
if (salvo) {
  document.getElementById('notas').value = salvo;
  document.getElementById('status').textContent = '✅ Notas carregadas';
}

document.getElementById('salvar').onclick = function() {
  let texto = document.getElementById('notas').value;
  localStorage.setItem('minhasNotas', texto);
  document.getElementById('status').textContent = '💾 Salvo!';
};

document.getElementById('limpar').onclick = function() {
  if (confirm('Tem certeza?')) {
    localStorage.removeItem('minhasNotas');
    document.getElementById('notas').value = '';
  }
};</textarea>
        <button class="run-btn" onclick="runCode(8)">▶ Executar Código</button>
        <div class="output" id="output-8"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>Só strings</strong>
          <p>Use JSON.stringify() para objetos</p>
        </div>
        <div class="tip-card">
          <strong>5MB limite</strong>
          <p>~5-10MB por domínio</p>
        </div>
        <div class="tip-card">
          <strong>Não é seguro</strong>
          <p>Nunca salve senhas!</p>
        </div>
        <div class="tip-card">
          <strong>Por domínio</strong>
          <p>Cada site tem seu próprio storage</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>UX:</strong> Salvar preferências melhora experiência!
      </div>
    `
  },

  {
    id: 9,
    title: "Lovely",
    tag: "Async/Await",
    emoji: "🌙",
    instrument: "🎤",
    instrumentName: "Microfone",
    desc: "Código assíncrono",
    note: 659.25,
    difficulty: "hard",
    prerequisite: 8,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"Isn't it lovely, all alone?"</p>
        <p class="connection-text">🌙 Esperar sozinho. <strong>Async/await faz JS esperar</strong> sem travar.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p>JavaScript é <strong>assíncrono</strong> - pode fazer várias coisas ao mesmo tempo. Async/await é forma moderna de lidar com isso.</p>
      
      <p><strong>Por que async?</strong></p>
      <ul>
        <li>Buscar dados de APIs leva tempo</li>
        <li>Não pode travar a página esperando</li>
        <li>Async permite continuar executando outras coisas</li>
      </ul>

      <div class="concept-box">
        <h5>Promises e Async/Await</h5>
        <pre><code><span class="kw">async function</span> <span class="fn">buscar</span>() {
  <span class="kw">let</span> r = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">'url'</span>);
  <span class="kw">let</span> d = <span class="kw">await</span> r.<span class="fn">json</span>();
  <span class="kw">return</span> d;
}</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-9" rows="18">// Buscar múltiplos personagens

async function buscar() {
  let c = document.createElement('div');
  c.style.cssText = 'background: #1a1a2e; padding: 30px; border-radius: 20px; max-width: 600px; margin: 20px auto; color: white;';
  c.innerHTML = '<h2 style="text-align: center;">🌙 Carregando...</h2>';
  document.body.appendChild(c);
  
  try {
    let r1 = await fetch('https://swapi.dev/api/people/1/');
    let d1 = await r1.json();
    
    let r2 = await fetch('https://swapi.dev/api/people/2/');
    let d2 = await r2.json();
    
    c.innerHTML = \`
      <h2 style="text-align: center;">🌙 Personagens</h2>
      <div style="background: rgba(255,255,255,0.05); padding: 15px; margin: 10px 0; border-radius: 10px;">
        <h3>\${d1.name}</h3>
        <p>Altura: \${d1.height}cm</p>
      </div>
      <div style="background: rgba(255,255,255,0.05); padding: 15px; margin: 10px 0; border-radius: 10px;">
        <h3>\${d2.name}</h3>
        <p>Altura: \${d2.height}cm</p>
      </div>
    \`;
  } catch (e) {
    c.innerHTML = '<p style="color: #ff6b6b;">❌ Erro</p>';
  }
}

buscar();</textarea>
        <button class="run-btn" onclick="runCode(9)">▶ Executar Código</button>
        <div class="output" id="output-9"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>async function</strong>
          <p>Função que pode usar await</p>
        </div>
        <div class="tip-card">
          <strong>await</strong>
          <p>Pausa até promise resolver</p>
        </div>
        <div class="tip-card">
          <strong>try/catch</strong>
          <p>Sempre trate erros!</p>
        </div>
        <div class="tip-card">
          <strong>Promise.all()</strong>
          <p>Múltiplas promises em paralelo</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Essencial:</strong> Todo código moderno é assíncrono!
      </div>
    `
  },

  {
    id: 10,
    title: "bury a friend",
    tag: "Error Handling",
    emoji: "🦇",
    instrument: "🔔",
    instrumentName: "Sino",
    desc: "Trate erros",
    note: 698.46,
    difficulty: "hard",
    prerequisite: 9,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"What do you want from me? Why don't you run from me?"</p>
        <p class="connection-text">🦇 Bugs perseguem. <strong>Error handling captura erros</strong> antes de quebrar.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>Erros acontecem</strong>. Rede cai, usuário digita errado, API falha. Seu código precisa lidar elegantemente.</p>
      
      <p><strong>Por que tratar erros?</strong></p>
      <ul>
        <li>Evita app crashar</li>
        <li>Mostra mensagens úteis ao usuário</li>
        <li>Facilita debugging</li>
        <li>Melhora experiência</li>
      </ul>

      <div class="concept-box">
        <h5>try/catch</h5>
        <pre><code><span class="kw">try</span> {
  <span class="cm">// Código que pode dar erro</span>
} <span class="kw">catch</span> (erro) {
  console.<span class="fn">error</span>(erro);
}</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-10" rows="20">// Validador com error handling

let c = document.createElement('div');
c.style.cssText = 'background: #1a1a2e; padding: 30px; border-radius: 20px; max-width: 450px; margin: 20px auto; color: white;';

c.innerHTML = \`
  <h2 style="text-align: center;">🦇 Cadastro</h2>
  <input id="nome" placeholder="Nome" style="width: 100%; padding: 12px; margin: 8px 0; border-radius: 8px; border: none;">
  <input id="idade" type="number" placeholder="Idade" style="width: 100%; padding: 12px; margin: 8px 0; border-radius: 8px; border: none;">
  <button id="enviar" style="width: 100%; background: #39ff14; color: black; border: none; padding: 12px; border-radius: 8px; font-weight: bold; cursor: pointer; margin-top: 10px;">Enviar</button>
  <div id="erro" style="display: none; background: rgba(255,107,107,0.2); padding: 12px; border-radius: 8px; margin-top: 15px;"></div>
  <div id="ok" style="display: none; background: rgba(57,255,20,0.2); padding: 12px; border-radius: 8px; margin-top: 15px;"></div>
\`;

document.body.appendChild(c);

document.getElementById('enviar').onclick = function() {
  let erroDiv = document.getElementById('erro');
  let okDiv = document.getElementById('ok');
  erroDiv.style.display = 'none';
  okDiv.style.display = 'none';
  
  try {
    let nome = document.getElementById('nome').value.trim();
    let idade = parseInt(document.getElementById('idade').value);
    
    if (!nome) throw new Error("Nome obrigatório");
    if (nome.length < 3) throw new Error("Nome muito curto");
    if (!idade) throw new Error("Idade obrigatória");
    if (idade < 13) throw new Error("Precisa ter 13+ anos");
    
    okDiv.textContent = \`✅ Bem-vindo, \${nome}!\`;
    okDiv.style.display = 'block';
  } catch (e) {
    erroDiv.textContent = '❌ ' + e.message;
    erroDiv.style.display = 'block';
  }
};</textarea>
        <button class="run-btn" onclick="runCode(10)">▶ Executar Código</button>
        <div class="output" id="output-10"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>throw new Error()</strong>
          <p>Cria erro personalizado</p>
        </div>
        <div class="tip-card">
          <strong>erro.message</strong>
          <p>Mensagem do erro</p>
        </div>
        <div class="tip-card">
          <strong>finally</strong>
          <p>Executa sempre (erro ou não)</p>
        </div>
        <div class="tip-card">
          <strong>Valide sempre</strong>
          <p>Client-side E server-side</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Produção:</strong> Apps profissionais tratam TODOS os erros!
      </div>
    `
  },

  {
    id: 11,
    title: "GUESS",
    tag: "Forms",
    emoji: "🎲",
    instrument: "🎺",
    instrumentName: "Corneta",
    desc: "Trabalhe com formulários",
    note: 783.99,
    difficulty: "hard",
    prerequisite: 10,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"You wanna guess the color of my underwear"</p>
        <p class="connection-text">🎲 Adivinhe certo! <strong>Formulários coletam dados</strong> do usuário.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p>Formulários são a <strong>principal forma de coletar dados</strong> do usuário na web.</p>
      
      <p><strong>Tipos de input:</strong></p>
      <ul>
        <li><code>text</code> - texto simples</li>
        <li><code>email</code> - valida email</li>
        <li><code>number</code> - apenas números</li>
        <li><code>checkbox</code> - múltipla escolha</li>
      </ul>

      <div class="concept-box">
        <h5>Capturando Valores</h5>
        <pre><code><span class="kw">let</span> valor = document.<span class="fn">getElementById</span>(<span class="str">'input'</span>).<span class="nm">value</span>;</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-11" rows="20">// Jogo de adivinhação

let numero = Math.floor(Math.random() * 10) + 1;
let tentativas = 0;

let c = document.createElement('div');
c.style.cssText = 'background: linear-gradient(135deg, #f093fb, #f5576c); padding: 30px; border-radius: 20px; max-width: 400px; margin: 20px auto; color: white; text-align: center;';

c.innerHTML = \`
  <h2>🎲 GUESS</h2>
  <p>Adivinhe o número entre 1 e 10!</p>
  <form id="form">
    <input type="number" id="palpite" min="1" max="10" required style="width: 100px; padding: 12px; font-size: 24px; text-align: center; border-radius: 10px; border: none; margin: 10px 0;">
    <br>
    <button type="submit" style="background: white; color: #f5576c; border: none; padding: 12px 40px; border-radius: 10px; font-weight: bold; cursor: pointer;">Tentar</button>
  </form>
  <div id="resultado" style="font-size: 20px; margin-top: 20px;"></div>
\`;

document.body.appendChild(c);

let historico = [];
document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  let p = parseInt(document.getElementById('palpite').value);
  tentativas++;
  historico.push(p);
  
  let r = document.getElementById('resultado');
  
  if (p === numero) {
    r.innerHTML = \`🎉 ACERTOU EM \${tentativas} TENTATIVAS!\`;
    document.getElementById('palpite').disabled = true;
  } else if (p < numero) {
    r.innerHTML = '📈 Muito baixo!';
  } else {
    r.innerHTML = '📉 Muito alto!';
  }
  
  document.getElementById('palpite').value = '';
});</textarea>
        <button class="run-btn" onclick="runCode(11)">▶ Executar Código</button>
        <div class="output" id="output-11"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>preventDefault()</strong>
          <p>Evita reload da página</p>
        </div>
        <div class="tip-card">
          <strong>required</strong>
          <p>HTML5 valida automaticamente</p>
        </div>
        <div class="tip-card">
          <strong>min/max</strong>
          <p>Limita valores</p>
        </div>
        <div class="tip-card">
          <strong>Valide sempre</strong>
          <p>Client-side é rápido, server é seguro</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>UX:</strong> Validação client-side dá feedback instantâneo!
      </div>
    `
  },

  {
    id: 12,
    title: "Skinny",
    tag: "Classes",
    emoji: "💪",
    instrument: "🎵",
    instrumentName: "Nota Musical",
    desc: "Organize com classes",
    note: 880.0,
    difficulty: "hard",
    prerequisite: 11,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"People say I look happy, just because I got skinny"</p>
        <p class="connection-text">💪 Estrutura importa. <strong>Classes organizam código</strong> em moldes reutilizáveis.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>Classes</strong> são moldes para criar objetos similares. POO: Programação Orientada a Objetos.</p>
      
      <p><strong>Vantagens:</strong></p>
      <ul>
        <li>Reutilização de código</li>
        <li>Organização clara</li>
        <li>Encapsulamento de lógica</li>
      </ul>

      <div class="concept-box">
        <h5>Declaração</h5>
        <pre><code><span class="kw">class</span> <span class="fn">Musica</span> {
  <span class="fn">constructor</span>(titulo) {
    <span class="kw">this</span>.<span class="nm">titulo</span> = titulo;
  }
  
  <span class="fn">tocar</span>() {
    console.<span class="fn">log</span>(<span class="kw">this</span>.<span class="nm">titulo</span>);
  }
}

<span class="kw">let</span> m = <span class="kw">new</span> <span class="fn">Musica</span>(<span class="str">"Skinny"</span>);</code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-12" rows="22">// Player com classes

class Musica {
  constructor(titulo, artista, duracao) {
    this.titulo = titulo;
    this.artista = artista;
    this.duracao = duracao;
  }
  
  getInfo() {
    return \`🎵 \${this.titulo} - \${this.artista} (\${this.duracao})\`;
  }
}

let musicas = [
  new Musica("Ocean Eyes", "Billie Eilish", "3:20"),
  new Musica("Bad Guy", "Billie Eilish", "3:14"),
  new Musica("Lovely", "Billie Eilish", "3:20")
];

let c = document.createElement('div');
c.style.cssText = 'background: #1a1a2e; padding: 30px; border-radius: 20px; max-width: 500px; margin: 20px auto; color: white;';
c.innerHTML = '<h2 style="text-align: center;">💪 Player POO</h2>';

musicas.forEach(musica => {
  let card = document.createElement('div');
  card.style.cssText = 'background: rgba(57,255,20,0.1); padding: 15px; margin: 10px 0; border-radius: 10px;';
  card.innerHTML = \`
    <strong>\${musica.titulo}</strong>
    <p style="opacity: 0.8; margin: 5px 0;">\${musica.artista} • \${musica.duracao}</p>
  \`;
  c.appendChild(card);
});

document.body.appendChild(c);</textarea>
        <button class="run-btn" onclick="runCode(12)">▶ Executar Código</button>
        <div class="output" id="output-12"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>constructor</strong>
          <p>Método chamado ao criar instância</p>
        </div>
        <div class="tip-card">
          <strong>this</strong>
          <p>Refere-se à instância</p>
        </div>
        <div class="tip-card">
          <strong>new</strong>
          <p>Cria nova instância</p>
        </div>
        <div class="tip-card">
          <strong>extends</strong>
          <p>Herda de outra classe</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>POO:</strong> Paradigma dominante na indústria!
      </div>
    `
  },

  {
    id: 13,
    title: "Getting Older",
    tag: "Date & Time",
    emoji: "👵",
    instrument: "🎹",
    instrumentName: "Órgão",
    desc: "Trabalhe com tempo",
    note: 987.77,
    difficulty: "hard",
    prerequisite: 12,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"I'm getting older, I think I'm aging well"</p>
        <p class="connection-text">👵 Tempo passa. <strong>Date() trabalha com datas e horários</strong>.</p>
      </div>

      <h4>📚 FUNDAMENTOS</h4>
      <p><strong>Date</strong> é o objeto para trabalhar com tempo em JavaScript.</p>
      
      <p><strong>Operações comuns:</strong></p>
      <ul>
        <li>Data/hora atual</li>
        <li>Calcular diferenças</li>
        <li>Formatar datas</li>
        <li>Criar cronômetros</li>
      </ul>

      <div class="concept-box">
        <h5>Métodos Principais</h5>
        <pre><code><span class="kw">let</span> agora = <span class="kw">new</span> <span class="fn">Date</span>();
agora.<span class="fn">getFullYear</span>()  <span class="cm">// 2024</span>
agora.<span class="fn">getMonth</span>()      <span class="cm">// 0-11 (0=Janeiro!)</span>
agora.<span class="fn">getDate</span>()       <span class="cm">// 1-31</span>
agora.<span class="fn">getHours</span>()      <span class="cm">// 0-23</span></code></pre>
      </div>

      <h4>💻 PRATIQUE AGORA</h4>
      <div class="code-box">
        <textarea id="code-13" rows="18">// Relógio digital + idade Billie

let c = document.createElement('div');
c.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); padding: 30px; border-radius: 20px; max-width: 400px; margin: 20px auto; color: white; text-align: center;';

let relogio = document.createElement('h1');
relogio.style.cssText = 'font-size: 48px; margin: 10px 0; font-family: monospace;';
c.appendChild(relogio);

let data = document.createElement('p');
data.style.fontSize = '18px';
c.appendChild(data);

let nascimento = new Date('2001-12-18');
let idade = new Date().getFullYear() - nascimento.getFullYear();

c.innerHTML += \`
  <div style="background: rgba(255,255,255,0.1); padding: 20px; margin: 20px 0; border-radius: 12px;">
    <h3>👵 Billie Eilish</h3>
    <p>18/12/2001</p>
    <p style="font-size: 24px; color: #39ff14;"><strong>\${idade} anos</strong></p>
  </div>
\`;

function atualizar() {
  let agora = new Date();
  let h = String(agora.getHours()).padStart(2, '0');
  let m = String(agora.getMinutes()).padStart(2, '0');
  let s = String(agora.getSeconds()).padStart(2, '0');
  relogio.textContent = \`\${h}:\${m}:\${s}\`;
  
  let d = String(agora.getDate()).padStart(2, '0');
  let mes = String(agora.getMonth() + 1).padStart(2, '0');
  data.textContent = \`\${d}/\${mes}/\${agora.getFullYear()}\`;
}

atualizar();
setInterval(atualizar, 1000);
document.body.appendChild(c);</textarea>
        <button class="run-btn" onclick="runCode(13)">▶ Executar Código</button>
        <div class="output" id="output-13"></div>
      </div>

      <h4>💡 DICAS RÁPIDAS</h4>
      <div class="tips-grid">
        <div class="tip-card">
          <strong>getMonth()</strong>
          <p>Janeiro = 0 (não 1!)</p>
        </div>
        <div class="tip-card">
          <strong>padStart()</strong>
          <p>Adiciona zero: 9 → "09"</p>
        </div>
        <div class="tip-card">
          <strong>Date.now()</strong>
          <p>Timestamp em milissegundos</p>
        </div>
        <div class="tip-card">
          <strong>Bibliotecas</strong>
          <p>Use date-fns ou moment.js</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Timezones:</strong> Datas são complexas. Use libs em produção!
      </div>
    `
  },

  {
    id: 14,
    title: "My Future",
    tag: "Projeto Final",
    emoji: "🚀",
    instrument: "🎼",
    instrumentName: "Maestro",
    desc: "Junte tudo!",
    note: 1046.5,
    difficulty: "hard",
    prerequisite: 13,
    content: `
      <div class="lyric-connection">
        <p class="lyric">"I can't seem to focus on anything... But my future"</p>
        <p class="connection-text">🚀 Seu futuro como dev! <strong>Projeto final integra tudo</strong> que aprendeu.</p>
      </div>

      <h4>📚 DESAFIO FINAL</h4>
      <p>Este código usa <strong>TUDO que você aprendeu</strong> nas 14 músicas anteriores!</p>
      
      <p><strong>Conceitos aplicados:</strong></p>
      <ul>
        <li>✅ Variáveis, condicionais, loops, arrays</li>
        <li>✅ Funções, objetos, classes</li>
        <li>✅ DOM, eventos, formulários</li>
        <li>✅ LocalStorage, async, error handling</li>
      </ul>

      <div class="concept-box">
        <h5>Mini Player Completo</h5>
        <p>Um player funcional com todas as técnicas que você dominou!</p>
      </div>

      <h4>💻 SEU PROJETO FINAL</h4>
      <div class="code-box">
        <textarea id="code-14" rows="26">// PLAYER COMPLETO DA BILLIE

class Player {
  constructor(musicas) {
    this.musicas = musicas;
    this.atual = 0;
    this.tocando = false;
  }
  
  proxima() {
    this.atual = (this.atual + 1) % this.musicas.length;
    this.atualizar();
  }
  
  anterior() {
    this.atual = (this.atual - 1 + this.musicas.length) % this.musicas.length;
    this.atualizar();
  }
  
  togglePlay() {
    this.tocando = !this.tocando;
    document.getElementById('playBtn').textContent = this.tocando ? '⏸' : '▶';
  }
  
  atualizar() {
    let m = this.musicas[this.atual];
    document.getElementById('titulo').textContent = m.titulo;
    document.getElementById('album').textContent = m.album;
  }
}

let musicas = [
  { titulo: "Ocean Eyes", album: "dont smile at me" },
  { titulo: "Bad Guy", album: "WHEN WE ALL FALL ASLEEP" },
  { titulo: "Happier Than Ever", album: "Happier Than Ever" },
  { titulo: "LUNCH", album: "Hit Me Hard and Soft" }
];

let player = new Player(musicas);

let c = document.createElement('div');
c.style.cssText = 'background: linear-gradient(135deg, #667eea, #764ba2); padding: 40px; border-radius: 25px; max-width: 400px; margin: 20px auto; color: white; box-shadow: 0 25px 70px rgba(0,0,0,0.4);';

c.innerHTML = \`
  <h2 id="titulo" style="margin: 0; font-size: 24px; text-align: center;">\${musicas[0].titulo}</h2>
  <p id="album" style="opacity: 0.8; text-align: center; margin: 8px 0 25px 0;">\${musicas[0].album}</p>
  
  <div style="background: rgba(255,255,255,0.2); height: 6px; border-radius: 3px; margin: 25px 0;">
    <div style="background: #39ff14; width: 35%; height: 100%; border-radius: 3px;"></div>
  </div>
  
  <div style="display: flex; justify-content: center; gap: 15px; margin-top: 30px;">
    <button id="prevBtn" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 15px 20px; border-radius: 12px; cursor: pointer; font-size: 22px;">⏮</button>
    <button id="playBtn" style="background: #39ff14; border: none; color: black; padding: 15px 35px; border-radius: 12px; cursor: pointer; font-size: 28px; font-weight: bold;">▶</button>
    <button id="nextBtn" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 15px 20px; border-radius: 12px; cursor: pointer; font-size: 22px;">⏭</button>
  </div>
\`;

document.body.appendChild(c);

document.getElementById('playBtn').onclick = () => player.togglePlay();
document.getElementById('nextBtn').onclick = () => player.proxima();
document.getElementById('prevBtn').onclick = () => player.anterior();</textarea>
        <button class="run-btn" onclick="runCode(14)">▶ Executar Código</button>
        <div class="output" id="output-14"></div>
      </div>

      <h4>🎉 PARABÉNS!</h4>
      <p>Você completou as <strong>15 músicas</strong> e aprendeu JavaScript do ZERO!</p>

      <div class="tips-grid">
        <div class="tip-card">
          <strong>Fundamentos</strong>
          <p>Variáveis, loops, condicionais ✅</p>
        </div>
        <div class="tip-card">
          <strong>Estruturas</strong>
          <p>Funções, objetos, classes ✅</p>
        </div>
        <div class="tip-card">
          <strong>Web</strong>
          <p>DOM, eventos, fetch, storage ✅</p>
        </div>
        <div class="tip-card">
          <strong>Avançado</strong>
          <p>Async, errors, forms ✅</p>
        </div>
      </div>

      <div class="career-tip">
        💼 <strong>Próximos passos:</strong> Aprenda React, construa projetos, faça portfolio, candidate-se a vagas júnior!
      </div>

      <div style="background: linear-gradient(135deg, rgba(57,255,20,0.2), rgba(102,126,234,0.2)); padding: 25px; border-radius: 15px; margin: 25px 0; text-align: center;">
        <h3 style="margin: 0 0 15px 0; color: var(--neon);">🚀 O Futuro é Seu!</h3>
        <p style="font-size: 18px; line-height: 1.8;">Continue praticando, construa projetos, nunca pare de aprender. Você consegue! 💚</p>
      </div>
    `
  }
];

// ... (resto do código: achievements, funções, etc permanece igual ao anterior)

// ============================================================
// ACHIEVEMENTS
// ============================================================
const ACHIEVEMENTS = [
  { id: 'first', title: 'First Step', icon: '🦶', desc: 'Complete 1 música', req: { type: 'tracks', count: 1 } },
  { id: 'trio', title: 'The Trio', icon: '🎵', desc: 'Complete 3 músicas', req: { type: 'tracks', count: 3 } },
  { id: 'warrior', title: 'Code Warrior', icon: '⚔️', desc: 'Complete 5 músicas', req: { type: 'tracks', count: 5 } },
  { id: 'coder', title: 'Code Runner', icon: '▶️', desc: 'Execute 5 códigos', req: { type: 'codeRuns', count: 5 } },
  { id: 'composer', title: 'First Composition', icon: '🎼', desc: 'Crie 1 composição', req: { type: 'compositions', count: 1 } },
  { id: 'hunter', title: 'Bug Hunter', icon: '🐛', desc: 'Complete 8 músicas', req: { type: 'tracks', count: 8 } },
  { id: 'maestro', title: 'Maestro', icon: '🎩', desc: 'Crie 5 composições', req: { type: 'compositions', count: 5 } },
  { id: 'master', title: 'Billie Master', icon: '👑', desc: 'Complete todas 15!', req: { type: 'tracks', count: 15 } }
];

// ============================================================
// STATE
// ============================================================
let state = {
  completed: {},
  achievements: [],
  xp: 0,
  playgroundUsed: false,
  compositions: 0,
  activeComposition: [],
  codeRuns: 0
};

function loadState() {
  try {
    const s = localStorage.getItem('billie_code_state');
    if (s) state = {...state, ...JSON.parse(s)};
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem('billie_code_state', JSON.stringify(state));
  } catch (e) {}
}

// ============================================================
// XP & LEVELS
// ============================================================
const XP_PER_LEVEL = 1000;
const XP_PER_TRACK = 150;
const XP_PER_COMPOSITION = 200;
const XP_PER_CODE_RUN = 10;

function getLevel() {
  return Math.floor(state.xp / XP_PER_LEVEL) + 1;
}

function getLevelProgress() {
  return ((state.xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;
}

function addXP(amount) {
  const oldLevel = getLevel();
  state.xp += amount;
  saveState();
  updateHUD();
  if (getLevel() > oldLevel) {
    showNotification("⬆️ Level Up!", `Nível ${getLevel()}! 🎉`);
  }
}

// ============================================================
// runCode - Executar exemplos
// ============================================================
function runCode(id) {
  const textarea = document.getElementById(`code-${id}`);
  const output = document.getElementById(`output-${id}`);
  
  if (!textarea || !output) return;
  
  output.innerHTML = '';
  output.style.cssText = 'margin-top:15px;padding:15px;background:rgba(57,255,20,0.1);border:1px solid #39ff14;border-radius:8px;min-height:50px;';
  
  const sandbox = document.createElement('div');
  sandbox.style.cssText = 'all:initial;*{all:unset;}';
  output.appendChild(sandbox);
  
  try {
    const tempFunc = new Function('document', textarea.value);
    const sandboxDoc = {
      createElement: (tag) => document.createElement(tag),
      head: document.head,
      body: sandbox,
      getElementById: (id) => document.getElementById(id),
      querySelector: (sel) => document.querySelector(sel),
      querySelectorAll: (sel) => document.querySelectorAll(sel)
    };
    
    tempFunc.call(window, sandboxDoc);
    
    if (sandbox.children.length === 0) {
      output.innerHTML = '<p style="color:#39ff14;margin:0;">✅ Código executado!</p>';
    }
    
    // XP e achievements
    state.codeRuns++;
    addXP(XP_PER_CODE_RUN);
    saveState();
    checkAchievements();
    
  } catch (error) {
    output.innerHTML = `<p style="color:#ff6b6b;margin:0;">❌ Erro: ${error.message}</p>`;
  }
}

// ============================================================
// HUD
// ============================================================
function updateHUD() {
  const levelEl = document.getElementById('hudLevel');
  const xpEl = document.getElementById('hudXp');
  const xpBarEl = document.getElementById('hudXpBar');
  const tracksEl = document.getElementById('hudTracks');
  const achEl = document.getElementById('hudAch');
  const compEl = document.getElementById('hudCompositions');
  
  if (levelEl) levelEl.textContent = getLevel();
  if (xpEl) xpEl.textContent = `${state.xp % XP_PER_LEVEL} / ${XP_PER_LEVEL}`;
  if (xpBarEl) xpBarEl.style.width = getLevelProgress() + '%';
  
  const completedCount = Object.keys(state.completed).filter(k => state.completed[k]).length;
  if (tracksEl) tracksEl.textContent = completedCount + '/15';
  if (achEl) achEl.textContent = state.achievements.length + '/8';
  if (compEl) compEl.textContent = state.compositions;
}

// ============================================================
// PARTICLES
// ============================================================
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  
  const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
  const count = isMobile ? 15 : 40;
  
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (6 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
    container.appendChild(p);
  }
}

// ============================================================
// POST-ITS
// ============================================================
function renderPostIts() {
  const grid = document.getElementById('postitGrid');
  if (!grid) return;
  
  grid.innerHTML = '';
  const rotations = [-2, -1, 0, 1, 2];
  
  TRACKS.forEach((t, i) => {
    const rot = rotations[i % rotations.length];
    const div = document.createElement('div');
    div.className = 'postit';
    div.style.animationDelay = (i * 0.06) + 's';
    div.style.transform = `rotate(${rot}deg)`;
    
    div.addEventListener('click', () => openModal(i));
    div.addEventListener('touchend', (e) => {
      e.preventDefault();
      openModal(i);
    });
    
    const isDone = state.completed[t.id];
    
    div.innerHTML = `
      <div class="pin"></div>
      <div class="instrument">${t.instrument}</div>
      <h3>${t.emoji} ${t.title}</h3>
      <span class="tag">${t.tag}</span>
      <p>${t.desc}</p>
      <div class="status ${isDone ? 'done' : ''}">
        <div class="dot"></div>
        ${isDone ? 'Completada ✓' : 'Toque'}
      </div>
      <div class="number">#${i + 1}</div>
    `;
    
    grid.appendChild(div);
  });
}

// ============================================================
// MODAL
// ============================================================
let currentTrackId = null;

function openModal(idx) {
  currentTrackId = idx;
  const t = TRACKS[idx];
  
  const titleEl = document.getElementById('modalTitle');
  const subEl = document.getElementById('modalSub');
  const contentEl = document.getElementById('modalContent');
  const actionsEl = document.getElementById('modalActions');
  const overlayEl = document.getElementById('modalOverlay');
  
  if (titleEl) titleEl.textContent = `${t.emoji} ${t.title}`;
  if (subEl) subEl.textContent = `${t.tag} — ${t.desc}`;
  if (contentEl) contentEl.innerHTML = t.content;
  
  const isDone = state.completed[t.id];
  
  if (actionsEl) {
    actionsEl.innerHTML = `
      <button class="btn-complete" id="btnComplete" ${isDone ? 'disabled' : ''}>
        ${isDone ? '✅ Completada' : '🎉 Completar (+' + XP_PER_TRACK + ' XP)'}
      </button>
      <button class="btn-play-instrument" id="btnPlayInstrument">
        ${t.instrument} Tocar ${t.instrumentName}
      </button>
    `;
    
    const btnComplete = document.getElementById('btnComplete');
    const btnPlay = document.getElementById('btnPlayInstrument');
    if (btnComplete) btnComplete.onclick = completeTrack;
    if (btnPlay) btnPlay.onclick = () => playInstrument(t);
  }
  
  if (overlayEl) overlayEl.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlayEl = document.getElementById('modalOverlay');
  if (overlayEl) overlayEl.classList.remove('open');
  currentTrackId = null;
  document.body.style.overflow = '';
}

function completeTrack() {
  if (currentTrackId === null) return;
  const t = TRACKS[currentTrackId];
  if (state.completed[t.id]) return;
  
  state.completed[t.id] = true;
  saveState();
  addXP(XP_PER_TRACK);
  checkAchievements();
  renderPostIts();
  renderTrackSlots();
  
  const btnComplete = document.getElementById('btnComplete');
  if (btnComplete) {
    btnComplete.disabled = true;
    btnComplete.textContent = '✅ Completada';
  }
  
  showNotification(`🎵 ${t.title}`, `Instrumento ${t.instrument} desbloqueado! +${XP_PER_TRACK} XP`);
}

// ============================================================
// AUDIO
// ============================================================
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch(e) {}
  }
}

function playInstrument(track) {
  initAudio();
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.value = track.note;
  
  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.1);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1.5);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 1.5);
  
  animateVisualizer();
}

// ============================================================
// COMPOSER
// ============================================================
function renderTrackSlots() {
  const container = document.getElementById('trackSlots');
  if (!container) return;
  
  container.innerHTML = '';
  
  TRACKS.forEach(t => {
    const isCompleted = state.completed[t.id];
    const isActive = state.activeComposition.includes(t.id);
    
    const slot = document.createElement('div');
    slot.className = `track-slot ${isCompleted ? '' : 'locked'} ${isActive ? 'active' : ''}`;
    
    if (isCompleted) {
      slot.onclick = () => toggleCompositionTrack(t.id);
      slot.ontouchend = (e) => {
        e.preventDefault();
        toggleCompositionTrack(t.id);
      };
    }
    
    slot.innerHTML = `
      <div class="slot-icon">${isCompleted ? t.instrument : '🔒'}</div>
      <div class="slot-name">${isCompleted ? t.instrumentName : '???'}</div>
    `;
    
    container.appendChild(slot);
  });
}

function toggleCompositionTrack(trackId) {
  const idx = state.activeComposition.indexOf(trackId);
  if (idx > -1) {
    state.activeComposition.splice(idx, 1);
  } else {
    if (state.activeComposition.length < 5) {
      state.activeComposition.push(trackId);
    } else {
      showNotification('⚠️ Limite', 'Máximo 5 instrumentos!');
      return;
    }
  }
  renderTrackSlots();
  updateCompositionStatus();
  saveState();
}

function updateCompositionStatus() {
  const status = document.getElementById('compositionStatus');
  if (!status) return;
  
  if (state.activeComposition.length === 0) {
    status.textContent = 'Selecione músicas completadas';
  } else {
    const names = state.activeComposition.map(id => TRACKS[id].instrumentName).join(', ');
    status.textContent = `Composição: ${names} (${state.activeComposition.length}/5)`;
  }
}

function composeCode() {
  if (state.activeComposition.length === 0) {
    showNotification('⚠️ Nenhum', 'Selecione instrumentos!');
    return;
  }
  
  state.compositions++;
  saveState();
  addXP(XP_PER_COMPOSITION);
  checkAchievements();
  updateHUD();
  
  showNotification('🎼 Composição!', `${state.activeComposition.length} instrumentos! +${XP_PER_COMPOSITION} XP`);
}

function playComposition() {
  if (state.activeComposition.length === 0) {
    showNotification('⚠️ Nenhum', 'Selecione instrumentos!');
    return;
  }
  
  initAudio();
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();
  
  let delay = 0;
  state.activeComposition.forEach((trackId) => {
    setTimeout(() => {
      const track = TRACKS[trackId];
      playInstrument(track);
    }, delay);
    delay += 300;
  });
}

function clearComposition() {
  state.activeComposition = [];
  renderTrackSlots();
  updateCompositionStatus();
  saveState();
}

// ============================================================
// VISUALIZER
// ============================================================
function initVisualizer() {
  const viz = document.getElementById('visualizer');
  if (!viz) return;
  
  for (let i = 0; i < 32; i++) {
    const bar = document.createElement('div');
    bar.className = 'visualizer-bar';
    viz.appendChild(bar);
  }
}

function animateVisualizer() {
  const bars = document.querySelectorAll('.visualizer-bar');
  bars.forEach((bar, i) => {
    setTimeout(() => {
      const height = Math.random() * 100;
      bar.style.height = height + '%';
      setTimeout(() => {
        bar.style.height = '0%';
      }, 200);
    }, i * 30);
  });
}

// ============================================================
// ACHIEVEMENTS
// ============================================================
function checkAchievements() {
  const completedCount = Object.keys(state.completed).filter(k => state.completed[k]).length;
  
  ACHIEVEMENTS.forEach(a => {
    if (state.achievements.includes(a.id)) return;
    
    let unlock = false;
    if (a.req.type === 'tracks' && completedCount >= a.req.count) unlock = true;
    if (a.req.type === 'compositions' && state.compositions >= a.req.count) unlock = true;
    if (a.req.type === 'codeRuns' && state.codeRuns >= a.req.count) unlock = true;
    
    if (unlock) {
      state.achievements.push(a.id);
      saveState();
      addXP(200);
      showNotification('🏆 Conquista!', `${a.icon} ${a.title}!`);
      renderAchievements();
    }
  });
}

function renderAchievements() {
  const grid = document.getElementById('achievementsGrid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  ACHIEVEMENTS.forEach(a => {
    const unlocked = state.achievements.includes(a.id);
    const div = document.createElement('div');
    div.className = `achievement ${unlocked ? 'unlocked' : ''}`;
    div.innerHTML = `
      <div class="ach-icon">${unlocked ? a.icon : '🔒'}</div>
      <h4>${a.title}</h4>
      <p>${a.desc}</p>
    `;
    grid.appendChild(div);
  });
}

// ============================================================
// ROADMAP
// ============================================================
function renderRoadmap() {
  const container = document.getElementById('roadmap');
  if (!container) return;
  
  container.innerHTML = '';
  const completedCount = Object.keys(state.completed).filter(k => state.completed[k]).length;
  
  const phases = [
    { num: '1', title: 'Fundamentos', desc: 'Ocean Eyes, Bad Guy, CHIHIRO', threshold: 3 },
    { num: '2', title: 'Web & Linguagens', desc: 'COPYCAT, Happier, What Was I Made For', threshold: 6 },
    { num: '3', title: 'Arquitetura', desc: 'LUNCH, Birds, Wildflower', threshold: 9 },
    { num: '4', title: 'Profissional', desc: 'Lovely, bury a friend, GUESS, Skinny', threshold: 13 },
    { num: '5', title: 'Mestre', desc: 'Getting Older, My Future', threshold: 15 }
  ];
  
  phases.forEach(p => {
    const isDone = completedCount >= p.threshold;
    const div = document.createElement('div');
    div.className = 'roadmap-phase';
    div.innerHTML = `
      <div class="phase-num ${isDone ? '' : 'dim'}">${isDone ? '✓' : p.num}</div>
      <div class="phase-body">
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
      </div>
    `;
    container.appendChild(div);
  });
}

// ============================================================
// PLAYGROUND
// ============================================================
function initPlayground() {
  document.querySelectorAll('.playground-tabs button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.playground-tabs button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.playground-editors textarea').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.getAttribute('data-tab');
      const textarea = document.querySelector(`textarea[data-tab="${tab}"]`);
      if (textarea) textarea.classList.add('active');
    };
  });
  
  const runBtn = document.getElementById('runBtn');
  if (runBtn) {
    runBtn.onclick = () => {
      const html = document.getElementById('edHtml');
      const iframe = document.getElementById('previewFrame');
      if (html && iframe) {
        iframe.srcdoc = html.value;
        if (!state.playgroundUsed) {
          state.playgroundUsed = true;
          saveState();
        }
      }
    };
  }
}

// ============================================================
// NOTIFICATION
// ============================================================
let notifTimeout = null;

function showNotification(title, msg) {
  const notif = document.getElementById('notif');
  const notifTitle = document.getElementById('notifTitle');
  const notifMsg = document.getElementById('notifMsg');
  
  if (!notif) return;
  
  if (notifTimeout) clearTimeout(notifTimeout);
  
  if (notifTitle) notifTitle.textContent = title;
  if (notifMsg) notifMsg.textContent = msg;
  notif.classList.add('show');
  
  notifTimeout = setTimeout(() => {
    notif.classList.remove('show');
  }, 3200);
}

// ============================================================
// KONAMI CODE
// ============================================================
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIdx = 0;

document.addEventListener('keydown', e => {
  if (e.key === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      konamiIdx = 0;
      addXP(500);
      showNotification('🌈 Easter Egg!', 'Código Konami! +500 XP!');
    }
  } else {
    konamiIdx = 0;
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ============================================================
// INIT
// ============================================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function init() {
  console.log('🎵 Iniciando Billie Eilish Code v3.0...');
  
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');
  if (modalClose) {
    modalClose.onclick = closeModal;
    modalClose.ontouchend = (e) => {
      e.preventDefault();
      closeModal();
    };
  }
  if (modalOverlay) {
    modalOverlay.onclick = (e) => {
      if (e.target === e.currentTarget) closeModal();
    };
  }
  
  const btnCompose = document.getElementById('btnCompose');
  const btnPlay = document.getElementById('btnPlayComposition');
  const btnClear = document.getElementById('btnClearComposition');
  if (btnCompose) btnCompose.onclick = composeCode;
  if (btnPlay) btnPlay.onclick = playComposition;
  if (btnClear) btnClear.onclick = clearComposition;
  
  loadState();
  createParticles();
  renderPostIts();
  renderTrackSlots();
  renderAchievements();
  renderRoadmap();
  updateHUD();
  initPlayground();
  initVisualizer();
  
  const runBtn = document.getElementById('runBtn');
  if (runBtn) runBtn.click();
  
  console.log('✅ Billie Eilish Code carregado!');
}
