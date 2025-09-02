import express from "express";
const servidor = express();
servidor.use(express.json());

import { listarTurma, inserirTurma } from "./turmaRepository.js";
import { listarCarros, inserirCarro } from "./carroRepository.js";
import { listarProdutos, inserirProduto } from "./produtosRepository.js";
import { listarHospital, inserirHospital } from "./hospitalRepository.js";
import { listarFutebol, inserirFutebol } from "./futebolRepository.js";
import { listarPraia, inserirPraia } from "./praiaRepository.js";
import { listarMercado, inserirMercado } from "./mercadoRepository.js";
import { listarEstados, inserirEstados } from "./estadosRepository.js";
import { listarEscola, inserirEscola } from "./escolaRepository.js";
import { listarFilmes, inserirFilmes } from "./filmesRepository.js";


// Rotas turma
servidor.get("/turma/v1", listarTurma);
servidor.post("/turma/v2", inserirTurma);

// Rotas carros
servidor.get("/carros/v1", listarCarros);
servidor.post("/carros/v2", inserirCarro);

// Rotas produtos
servidor.get("/produtos/v1", listarProdutos);
servidor.post("/produtos/v2", inserirProduto);

// Rotas hospital
servidor.get("/hospital/v1", listarHospital);
servidor.post("/hospital/v2", inserirHospital);

// Rotas futebol
servidor.get("/futebol/v1", listarFutebol);
servidor.post("/futebol/v2", inserirFutebol);

// Rotas praia
servidor.get("/praia/v1", listarPraia);
servidor.post("/praia/v2", inserirPraia);

// Rotas mercado
servidor.get("/mercado/v1", listarMercado);
servidor.post("/mercado/v2", inserirMercado);

// Rotas estados
servidor.get("/estados/v1", listarEstados);
servidor.post("/estados/v2", inserirEstados);

// Rotas escola
servidor.get("/escola/v1", listarEscola);
servidor.post("/escola/v2", inserirEscola);

// Rotas filmes
servidor.get("/filmes/v1", listarFilmes);
servidor.post("/filmes/v2", inserirFilmes);

servidor.listen(5010, () => console.log("API subiu na porta 5010"));
