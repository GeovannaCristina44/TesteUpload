import servidor from './servidor.js';

export function listarProdutos(req, res) {
  servidor.query('SELECT * FROM produtos', ( results) => {
    res.json(results);
  });
}

export function inserirProduto(req, res) {
  const {
    id_categoria,
    nm_produto,
    vl_preço,
    vl_preço_promocional,
    bt_destaque,
    bt_promocao,
    bt_disponivel,
    qtd_estoque,
    ds_detalhes,
  } = req.body;

  const sql = `INSERT INTO produtos
    (id_categoria, nm_produto, vl_preço, vl_preço_promocional, bt_destaque, bt_promocao, bt_disponivel, qtd_estoque, ds_detalhes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  servidor.query(
    sql,
    [id_categoria, nm_produto, vl_preço, vl_preço_promocional, bt_destaque, bt_promocao, bt_disponivel, qtd_estoque, ds_detalhes],
    ( result) => {
      res.status(201).json({
        idprodutos: result.insertId,
        ...req.body,
      });
    }
  );
}
