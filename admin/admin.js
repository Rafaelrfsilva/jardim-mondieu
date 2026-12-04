// Painel da Jardim Mon Dieu! — produtos no Supabase
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var BUCKET = "produtos";
  var NOMES_CATEGORIA = { brincos: "Brincos", cabelo: "Flores de cabelo", colares: "Colares", carnaval: "Carnaval" };

  var db = null;
  var produtos = [];
  var editando = null;      // produto sendo editado (ou null = novo)
  var fotoNova = null;      // Blob da foto escolhida
  var removerFoto = false;

  function mostrar(tela) {
    ["tela-config", "tela-login", "tela-painel"].forEach(function (t) { $(t).hidden = t !== tela; });
  }

  function aviso(texto, erro) {
    var el = $("aviso");
    el.textContent = texto;
    el.className = "aviso visivel" + (erro ? " aviso--erro" : "");
    clearTimeout(aviso.t);
    aviso.t = setTimeout(function () { el.className = "aviso"; }, 3500);
  }

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function precoTexto(v) {
    if (v === null || v === undefined) return "Consulte";
    return Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  // "89,90" | "R$ 1.234,50" | "89.9" -> número, "" -> null
  function lerPreco(txt) {
    txt = String(txt || "").replace(/[R$\s]/g, "");
    if (!txt) return null;
    if (txt.indexOf(",") >= 0) txt = txt.replace(/\./g, "").replace(",", ".");
    var n = Number(txt);
    if (isNaN(n) || n < 0) throw new Error("Preço inválido. Use algo como 89,90.");
    return Math.round(n * 100) / 100;
  }

  // ---------- início ----------
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !window.supabase) {
    mostrar("tela-config");
    return;
  }
  db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  $("lista-colecoes").innerHTML = COLECOES.map(function (c) {
    return '<option value="' + esc(c.nome) + '">';
  }).join("");

  db.auth.getSession().then(function (r) { entrou(r.data.session); });
  db.auth.onAuthStateChange(function (_evento, sessao) { entrou(sessao); });

  function entrou(sessao) {
    if (!sessao) { mostrar("tela-login"); return; }
    if (!$("tela-painel").hidden) return;
    $("usuario").textContent = sessao.user.email;
    mostrar("tela-painel");
    carregar();
  }

  // ---------- login ----------
  $("form-login").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var botao = f.querySelector("button");
    botao.disabled = true;
    $("erro-login").textContent = "";
    db.auth.signInWithPassword({ email: f.email.value.trim(), password: f.senha.value })
      .then(function (r) {
        botao.disabled = false;
        if (r.error) $("erro-login").textContent = "E-mail ou senha incorretos.";
      });
  });

  $("sair").addEventListener("click", function () {
    db.auth.signOut().then(function () { location.reload(); });
  });

  // ---------- lista ----------
  function carregar() {
    $("lista").innerHTML = '<p class="vazio">Carregando…</p>';
    db.from("produtos").select("*")
      .order("ordem", { ascending: true }).order("criado_em", { ascending: false })
      .then(function (r) {
        if (r.error) { aviso("Erro ao carregar: " + r.error.message, true); return; }
        produtos = r.data;
        desenhar();
      });
  }

  function desenhar() {
    var termo = $("busca").value.trim().toLowerCase();
    var cat = $("busca-categoria").value;
    var lista = produtos.filter(function (p) {
      var okTermo = !termo || (p.nome + " " + p.colecao).toLowerCase().indexOf(termo) >= 0;
      return okTermo && (!cat || p.categoria === cat);
    });

    var ativos = produtos.filter(function (p) { return p.ativo; }).length;
    $("contagem").textContent = produtos.length + " produto(s) · " + ativos + " no site";

    if (!lista.length) {
      $("lista").innerHTML = '<p class="vazio">' +
        (produtos.length ? "Nenhum produto encontrado." : 'Nenhum produto ainda. Clique em "+ Novo produto".') + "</p>";
      return;
    }

    $("lista").innerHTML = lista.map(function (p) {
      var foto = p.imagem_url
        ? '<img src="' + esc(p.imagem_url) + '" alt="" loading="lazy">'
        : '<span class="sem-foto" style="background:' + esc(p.cor) + '"></span>';
      return '<article class="item' + (p.ativo ? "" : " item--oculto") + '">' +
        '<div class="item__foto">' + foto + "</div>" +
        '<div class="item__info">' +
          "<h3>" + esc(p.nome) + "</h3>" +
          "<p>" + esc(NOMES_CATEGORIA[p.categoria] || p.categoria) + (p.colecao ? " · " + esc(p.colecao) : "") + "</p>" +
          '<p class="item__preco">' + precoTexto(p.preco) + "</p>" +
        "</div>" +
        '<div class="item__acoes">' +
          '<label class="chave" title="Mostrar no site"><input type="checkbox" data-ativo="' + p.id + '"' + (p.ativo ? " checked" : "") + '><span></span><em>' + (p.ativo ? "no site" : "oculto") + "</em></label>" +
          '<button class="btn btn--pequeno" data-editar="' + p.id + '">Editar</button>' +
          '<button class="btn btn--contorno btn--pequeno" data-excluir="' + p.id + '">Excluir</button>' +
        "</div></article>";
    }).join("");
  }

  $("busca").addEventListener("input", desenhar);
  $("busca-categoria").addEventListener("change", desenhar);

  $("lista").addEventListener("click", function (e) {
    var id;
    if ((id = e.target.dataset.editar)) abrir(acha(id));
    if ((id = e.target.dataset.excluir)) excluir(acha(id));
  });

  $("lista").addEventListener("change", function (e) {
    var id = e.target.dataset.ativo;
    if (!id) return;
    var ativo = e.target.checked;
    db.from("produtos").update({ ativo: ativo }).eq("id", id).then(function (r) {
      if (r.error) { aviso("Não foi possível alterar: " + r.error.message, true); e.target.checked = !ativo; return; }
      acha(id).ativo = ativo;
      desenhar();
      aviso(ativo ? "Produto visível no site." : "Produto ocultado do site.");
    });
  });

  function acha(id) {
    return produtos.find(function (p) { return p.id === id; });
  }

  // ---------- excluir ----------
  function excluir(p) {
    if (!confirm('Excluir "' + p.nome + '"? Isso não pode ser desfeito.')) return;
    db.from("produtos").delete().eq("id", p.id).then(function (r) {
      if (r.error) { aviso("Não foi possível excluir: " + r.error.message, true); return; }
      if (p.imagem_path) db.storage.from(BUCKET).remove([p.imagem_path]);
      produtos = produtos.filter(function (x) { return x.id !== p.id; });
      desenhar();
      aviso("Produto excluído.");
    });
  }

  // ---------- formulário ----------
  var form = $("form-produto");
  var dialogo = $("dialogo");

  function previewFoto(url) {
    $("foto-preview").innerHTML = url ? '<img src="' + esc(url) + '" alt="Foto do produto">' : "<span>Sem foto</span>";
    $("remover-foto").hidden = !url;
  }

  function abrir(p) {
    editando = p || null;
    fotoNova = null;
    removerFoto = false;
    form.reset();
    $("erro-form").textContent = "";
    $("titulo-form").textContent = p ? "Editar produto" : "Novo produto";
    form.nome.value = p ? p.nome : "";
    form.categoria.value = p ? p.categoria : "brincos";
    form.colecao.value = p ? p.colecao : "";
    form.preco.value = p && p.preco !== null ? String(p.preco).replace(".", ",") : "";
    form.ordem.value = p ? p.ordem : 0;
    form.descricao.value = p ? p.descricao : "";
    form.cor.value = p ? p.cor : "#A3161F";
    form.ativo.checked = p ? p.ativo : true;
    previewFoto(p ? p.imagem_url : "");
    dialogo.showModal();
    form.nome.focus();
  }

  $("novo").addEventListener("click", function () { abrir(null); });
  $("fechar").addEventListener("click", function () { dialogo.close(); });
  $("cancelar").addEventListener("click", function () { dialogo.close(); });

  $("foto").addEventListener("change", function (e) {
    var arquivo = e.target.files[0];
    e.target.value = "";
    if (!arquivo) return;
    $("salvar").disabled = true;
    $("foto-preview").innerHTML = "<span>Preparando…</span>";
    reduzirImagem(arquivo, 1200).then(function (blob) {
      fotoNova = blob;
      removerFoto = false;
      previewFoto(URL.createObjectURL(blob));
    }).catch(function () {
      previewFoto(editando && !removerFoto ? editando.imagem_url : "");
      $("erro-form").textContent = "Não consegui abrir essa imagem. Tente uma foto JPG ou PNG.";
    }).then(function () {
      $("salvar").disabled = false;
    });
  });

  $("remover-foto").addEventListener("click", function () {
    fotoNova = null;
    removerFoto = true;
    previewFoto("");
  });

  // Reduz a foto para no máximo `max` px e converte para JPEG (economiza espaço)
  function reduzirImagem(arquivo, max) {
    return new Promise(function (ok, falha) {
      var img = new Image();
      img.onload = function () {
        var escala = Math.min(1, max / Math.max(img.width, img.height));
        var c = document.createElement("canvas");
        c.width = Math.round(img.width * escala);
        c.height = Math.round(img.height * escala);
        var ctx = c.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        c.toBlob(function (b) { b ? ok(b) : falha(); }, "image/jpeg", 0.85);
      };
      img.onerror = falha;
      img.src = URL.createObjectURL(arquivo);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var dados;
    try {
      dados = {
        nome: form.nome.value.trim(),
        categoria: form.categoria.value,
        colecao: form.colecao.value.trim(),
        descricao: form.descricao.value.trim(),
        preco: lerPreco(form.preco.value),
        ordem: parseInt(form.ordem.value, 10) || 0,
        cor: form.cor.value,
        ativo: form.ativo.checked
      };
    } catch (erro) {
      $("erro-form").textContent = erro.message;
      return;
    }
    if (!dados.nome) { $("erro-form").textContent = "Dê um nome ao produto."; return; }

    var botao = $("salvar");
    botao.disabled = true;
    botao.textContent = "Salvando…";
    $("erro-form").textContent = "";

    var caminhoAntigo = editando ? editando.imagem_path : "";

    enviarFoto().then(function (foto) {
      if (foto) { dados.imagem_url = foto.url; dados.imagem_path = foto.path; }
      else if (removerFoto) { dados.imagem_url = ""; dados.imagem_path = ""; }

      var consulta = editando
        ? db.from("produtos").update(dados).eq("id", editando.id)
        : db.from("produtos").insert(dados);
      return consulta.then(function (r) {
        if (r.error) throw r.error;
        // apaga a foto antiga se ela foi trocada ou removida
        if (caminhoAntigo && (foto || removerFoto)) db.storage.from(BUCKET).remove([caminhoAntigo]);
      });
    }).then(function () {
      dialogo.close();
      aviso(editando ? "Produto atualizado!" : "Produto criado!");
      carregar();
    }).catch(function (erro) {
      $("erro-form").textContent = "Não foi possível salvar: " + (erro.message || erro);
    }).then(function () {
      botao.disabled = false;
      botao.textContent = "Salvar";
    });
  });

  function enviarFoto() {
    if (!fotoNova) return Promise.resolve(null);
    var nome = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + ".jpg";
    return db.storage.from(BUCKET).upload(nome, fotoNova, { contentType: "image/jpeg", cacheControl: "31536000" })
      .then(function (r) {
        if (r.error) throw r.error;
        return { path: nome, url: db.storage.from(BUCKET).getPublicUrl(nome).data.publicUrl };
      });
  }
})();
