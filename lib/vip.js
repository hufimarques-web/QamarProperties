// Casas da Lista VIP mostradas no mapa. Preencher só com casas reais.
// { id, titulo, zona, lat, lon, foto, preco, area, quartos, wc, tipologia, novo }
//   tipologia: "T1" | "T2" | "T3" | "T4+" | "Moradia"
export const VIP_CASAS = [];

// Enquanto a lista está vazia, o mapa mostra estes EXEMPLOS (marcados como "Exemplo"
// no cartão), só para se ver o funcionamento. Não são casas à venda.
export const VIP_EXEMPLOS = [
  { id: "e1", titulo: "Apartamento junto ao canal", zona: "Centro, Aveiro", lat: 40.6412, lon: -8.6537, foto: "/real/apt-sala.jpg", preco: 320000, area: 110, quartos: 2, wc: 2, tipologia: "T2", novo: true },
  { id: "e2", titulo: "T3 com varanda", zona: "Glória, Aveiro", lat: 40.6365, lon: -8.6462, foto: "/real/sala-janelas.jpg", preco: 365000, area: 135, quartos: 3, wc: 2, tipologia: "T3" },
  { id: "e3", titulo: "Moradia com piscina", zona: "Esgueira, Aveiro", lat: 40.6525, lon: -8.6303, foto: "/casas/fachada.jpg", preco: 690000, area: 260, quartos: 4, wc: 3, tipologia: "Moradia", novo: true },
  { id: "e4", titulo: "Casa de praia", zona: "Costa Nova, Ílhavo", lat: 40.6118, lon: -8.7512, foto: "/real/costa-nova.jpg", preco: 450000, area: 120, quartos: 3, wc: 2, tipologia: "Moradia" },
  { id: "e5", titulo: "T2 renovado", zona: "Barra, Ílhavo", lat: 40.6417, lon: -8.7445, foto: "/real/apt-sala-mesa.jpg", preco: 285000, area: 85, quartos: 2, wc: 1, tipologia: "T2" },
  { id: "e6", titulo: "T1 perto da universidade", zona: "Santiago, Aveiro", lat: 40.6305, lon: -8.6575, foto: "/real/apt-quarto.jpg", preco: 195000, area: 58, quartos: 1, wc: 1, tipologia: "T1" },
  { id: "e7", titulo: "Moradia térrea", zona: "Ílhavo", lat: 40.6005, lon: -8.6672, foto: "/casas/sala.jpg", preco: 395000, area: 180, quartos: 3, wc: 2, tipologia: "Moradia" },
  { id: "e8", titulo: "T3 com terraço", zona: "Gafanha da Nazaré", lat: 40.6318, lon: -8.7128, foto: "/real/apt-cozinha-mesa.jpg", preco: 310000, area: 125, quartos: 3, wc: 2, tipologia: "T3" },
  { id: "e9", titulo: "T2 com vista", zona: "São Bernardo, Aveiro", lat: 40.6245, lon: -8.6405, foto: "/real/apt-quarto-janela.jpg", preco: 255000, area: 92, quartos: 2, wc: 2, tipologia: "T2" },
  { id: "e10", titulo: "Moradia geminada", zona: "Aradas, Aveiro", lat: 40.6178, lon: -8.6352, foto: "/casas/cozinha.jpg", preco: 420000, area: 190, quartos: 4, wc: 3, tipologia: "Moradia" },
  { id: "e11", titulo: "T4 familiar", zona: "Oliveirinha, Aveiro", lat: 40.6058, lon: -8.5985, foto: "/casas/quarto.jpg", preco: 340000, area: 160, quartos: 4, wc: 2, tipologia: "T4+" },
  { id: "e12", titulo: "T2 no centro histórico", zona: "Beira-Mar, Aveiro", lat: 40.6445, lon: -8.6555, foto: "/real/aveiro-canal-fachadas.jpg", preco: 299000, area: 88, quartos: 2, wc: 1, tipologia: "T2", novo: true },
];
