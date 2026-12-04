// ---------- links de WhatsApp e Instagram ----------
function linkWhats(msg) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
}

function ligarLinks(raiz) {
  raiz.querySelectorAll("[data-whatsapp]").forEach(function (a) {
    a.href = linkWhats(a.dataset.whatsapp);
    a.target = "_blank";
    a.rel = "noopener";
  });
  raiz.querySelectorAll("[data-instagram]").forEach(function (a) {
    a.href = INSTAGRAM;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

// ---------- ilustração automática (quando não há foto) ----------
function flor(cx, cy, r, cor) {
  var petalas = "";
  for (var i = 0; i < 5; i++) {
    petalas += '<ellipse cx="' + cx + '" cy="' + (cy - r * 0.55) + '" rx="' + r * 0.42 + '" ry="' + r * 0.6 +
      '" transform="rotate(' + i * 72 + " " + cx + " " + cy + ')" />';
  }
  return '<g fill="' + cor + '" stroke="#3A2414" stroke-width="1.5">' + petalas +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.22 + '" fill="#F2C14E"/></g>';
}

function ilustracao(p) {
  var c = p.cor;
  var corpo = "";
  if (p.categoria === "brincos") {
    corpo =
      '<path d="M88 132 q-14 30 0 58 q14 -28 0 -58z" fill="#D6A93A" stroke="#7A5512" stroke-width="1.5"/>' +
      '<path d="M152 132 q-14 30 0 58 q14 -28 0 -58z" fill="#D6A93A" stroke="#7A5512" stroke-width="1.5"/>' +
      flor(88, 105, 34, c) + flor(152, 105, 34, c);
  } else if (p.categoria === "cabelo") {
    corpo =
      '<path d="M140 150 l0 50" stroke="#B8860B" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="128" y="190" width="24" height="10" rx="3" fill="#B8860B"/>' +
      flor(120, 110, 62, c);
  } else if (p.categoria === "colares") {
    corpo =
      '<path d="M50 40 Q120 190 190 40" fill="none" stroke="#B8860B" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>' +
      flor(120, 140, 40, c);
  } else {
    corpo =
      '<path d="M40 150 Q120 70 200 150" fill="none" stroke="#2F3B1F" stroke-width="6"/>' +
      flor(60, 128, 26, c) + flor(95, 104, 30, c) + flor(145, 104, 30, c) + flor(180, 128, 26, c) +
      flor(120, 96, 34, c);
  }
  return '<svg viewBox="0 0 240 240" role="img" aria-label="Ilustração: ' + p.nome + '">' +
    '<rect width="240" height="240" fill="#E3A72F"/>' +
    '<circle cx="120" cy="120" r="96" fill="#F2C14E" opacity=".55"/>' +
    corpo + "</svg>";
}

// ---------- preço ----------
function formatarPreco(v) {
  if (v === null || v === undefined || v === "") return "Consulte";
  if (typeof v === "string") return v;
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function escapar(t) {
  return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c];
  });
}

// ---------- carregar produtos (Supabase ou lista de exemplo) ----------
function carregarProdutos() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !window.supabase) {
    estado.produtos = PRODUTOS;
    renderProdutos();
    return;
  }
  document.getElementById("lista-produtos").innerHTML = "<p class=\"vazio\">Carregando as flores…</p>";
  var cliente = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  cliente.from("produtos").select("*").eq("ativo", true)
    .order("ordem", { ascending: true }).order("criado_em", { ascending: false })
    .then(function (r) {
      if (r.error) {
        console.error(r.error);
        estado.produtos = PRODUTOS;
      } else {
        estado.produtos = r.data.map(function (p) {
          return {
            nome: p.nome, categoria: p.categoria, colecao: p.colecao, descricao: p.descricao,
            cor: p.cor, imagem: p.imagem_url,
            preco: p.preco === null ? "" : Number(p.preco)
          };
        });
      }
      renderProdutos();
    });
}

// ---------- coleções ----------
var estado = { categoria: "todos", colecao: null, produtos: [] };

function renderColecoes() {
  var el = document.getElementById("lista-colecoes");
  el.innerHTML = COLECOES.map(function (c) {
    return '<button class="colecao" data-colecao="' + c.nome + '" style="--c:' + c.cor + '">' +
      '<span class="colecao__flor"></span>' +
      "<h3>" + c.nome + "</h3><p>" + c.texto + "</p>" +
      '<span class="colecao__ver">ver peças →</span></button>';
  }).join("");
  el.querySelectorAll(".colecao").forEach(function (b) {
    b.addEventListener("click", function () {
      estado.colecao = b.dataset.colecao;
      estado.categoria = "todos";
      marcarFiltro();
      renderProdutos();
      document.getElementById("produtos").scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ---------- produtos ----------
function renderProdutos() {
  var lista = estado.produtos.filter(function (p) {
    var okCat = estado.categoria === "todos" || p.categoria === estado.categoria;
    var okCol = !estado.colecao || p.colecao === estado.colecao;
    return okCat && okCol;
  });

  var aviso = document.getElementById("filtro-colecao");
  if (estado.colecao) {
    aviso.hidden = false;
    aviso.innerHTML = "Coleção <b>" + estado.colecao + '</b> <button type="button">limpar ✕</button>';
    aviso.querySelector("button").onclick = function () {
      estado.colecao = null;
      renderProdutos();
    };
  } else {
    aviso.hidden = true;
  }

  var el = document.getElementById("lista-produtos");
  if (!lista.length) {
    el.innerHTML = '<p class="vazio">Nenhuma peça aqui ainda — chame a gente no WhatsApp que fazemos sob encomenda!</p>';
    return;
  }
  el.innerHTML = lista.map(function (p) {
    var midia = p.imagem
      ? '<img src="' + escapar(p.imagem) + '" alt="' + escapar(p.nome) + '" loading="lazy">'
      : ilustracao({ nome: escapar(p.nome), categoria: p.categoria, cor: escapar(p.cor) });
    var msg = "Olá! Tenho interesse no produto \"" + p.nome + "\"" +
      (p.colecao ? " (coleção " + p.colecao + ")" : "") + ". Está disponível?";
    return '<article class="produto">' +
      '<div class="produto__midia">' + midia +
      (p.colecao ? '<span class="etiqueta">' + escapar(p.colecao) + "</span>" : "") + "</div>" +
      '<div class="produto__info"><h3>' + escapar(p.nome) + "</h3><p>" + escapar(p.descricao) + "</p>" +
      '<div class="produto__rodape"><span class="preco">' + escapar(formatarPreco(p.preco)) + "</span>" +
      '<a class="btn btn--pequeno" href="#" data-whatsapp="' + escapar(msg) + '">Quero esta</a></div>' +
      "</div></article>";
  }).join("");
  ligarLinks(el);
}

function marcarFiltro() {
  document.querySelectorAll(".filtro").forEach(function (b) {
    b.classList.toggle("ativo", b.dataset.filtro === estado.categoria);
  });
}

document.querySelectorAll(".filtro").forEach(function (b) {
  b.addEventListener("click", function () {
    estado.categoria = b.dataset.filtro;
    marcarFiltro();
    renderProdutos();
  });
});

// ---------- menu mobile ----------
var botaoMenu = document.querySelector(".menu-btn");
var menu = document.getElementById("menu");
botaoMenu.addEventListener("click", function () {
  var aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", false);
  });
});

// ---------- topo com sombra ao rolar ----------
window.addEventListener("scroll", function () {
  document.getElementById("topo").classList.toggle("rolado", window.scrollY > 10);
});

document.getElementById("ano").textContent = new Date().getFullYear();
renderColecoes();
ligarLinks(document);
carregarProdutos();
