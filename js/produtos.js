/*
 * PRODUTOS DE EXEMPLO — usados só enquanto o Supabase não estiver configurado
 * (veja SUPABASE.md). Depois disso, os produtos são cadastrados pelo painel /admin.
 *
 * Coleções, WhatsApp e Instagram continuam sendo editados aqui.
 *
 * categoria: "brincos" | "cabelo" | "colares" | "carnaval"
 * cor:       cor da flor na ilustração (usada quando não há foto)
 * imagem:    caminho de uma foto, ex.: "img/produtos/brinco-peixe.jpg" ("" = ilustração)
 * preco:     ex.: "R$ 89,00" — ou "" para mostrar "Consulte"
 */
const WHATSAPP = "5581996689529";
const INSTAGRAM = "https://www.instagram.com/jardimmondieu/";

const PRODUTOS = [
  {
    nome: "Brinco Peixe Dourado com Flor Branca",
    categoria: "brincos",
    colecao: "Se Chegue!",
    descricao: "Flor de tecido branca sobre peixinho dourado. Leve, alegre e cheio de movimento.",
    cor: "#F4EFE6",
    preco: "",
    imagem: ""
  },
  {
    nome: "Brinco Peixe Dourado com Flor Carmim",
    categoria: "brincos",
    colecao: "Se Chegue!",
    descricao: "O mesmo peixinho dourado, agora com uma flor vermelha intensa.",
    cor: "#B3182A",
    preco: "",
    imagem: ""
  },
  {
    nome: "Flor de Cabelo Carmim com Franja",
    categoria: "cabelo",
    colecao: "Mademoiselles",
    descricao: "Flor grande de pétalas vermelhas, miolo de pérolas e pingente de franja dourada.",
    cor: "#A3161F",
    preco: "",
    imagem: ""
  },
  {
    nome: "Brinco Bolinha Vermelha",
    categoria: "brincos",
    colecao: "Amadas",
    descricao: "Bolinha bordada em vermelho vivo para acompanhar a flor de cabelo.",
    cor: "#C8202E",
    preco: "",
    imagem: ""
  },
  {
    nome: "Coroa de Rosas Eu Acho é Pouco",
    categoria: "carnaval",
    colecao: "Florindas",
    descricao: "Coroa de rosas vermelhas para fazer bonito na folia.",
    cor: "#B3182A",
    preco: "",
    imagem: ""
  },
  {
    nome: "Tiara de Correntinha Dourada",
    categoria: "carnaval",
    colecao: "Florindas",
    descricao: "Correntes douradas sobre a testa: brilho discreto para combinar com flores.",
    cor: "#E3A72F",
    preco: "",
    imagem: ""
  },
  {
    nome: "Colar Flor Aurora",
    categoria: "colares",
    colecao: "Aurora",
    descricao: "Flor de tecido em tons de amanhecer presa a uma corrente delicada.",
    cor: "#E8784A",
    preco: "",
    imagem: ""
  },
  {
    nome: "Brinco Flor Azul Constância",
    categoria: "brincos",
    colecao: "Constância",
    descricao: "Flor de tecido azul com pingente, feita para usar todo dia.",
    cor: "#2E5C9A",
    preco: "",
    imagem: ""
  },
  {
    nome: "Presilha Flor Amarela",
    categoria: "cabelo",
    colecao: "Amadas",
    descricao: "Presilha com flor amarela, a cor da casa, para iluminar o penteado.",
    cor: "#F2C14E",
    preco: "",
    imagem: ""
  }
];

const COLECOES = [
  { nome: "Mademoiselles", texto: "Flores grandes para quem chega e é notada.", cor: "#A3161F" },
  { nome: "Amadas", texto: "Peças de afeto para usar e presentear.", cor: "#C8202E" },
  { nome: "Aurora", texto: "Tons de amanhecer, recomeço e luz.", cor: "#E8784A" },
  { nome: "Florindas", texto: "Coroas e flores para a folia.", cor: "#B3182A" },
  { nome: "Se Chegue!", texto: "Brincos alegres que convidam para a festa.", cor: "#D99A1E" },
  { nome: "Constância", texto: "Delicadeza para todos os dias.", cor: "#2E5C9A" }
];
