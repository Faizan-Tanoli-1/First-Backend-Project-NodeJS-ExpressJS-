const products = [
  { id: 1, name: "Rice", price: 10001 },
  { id: 2, name: "Oil", price: 1200 },
  { id: 3, name: "Biscuits", price: 80 },
];

const getAllProduct = (req, res) => {
  res.send(products);
};

const getProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id == id);

  if (!product) {
    return res.status(404).send("Product not found");
  }

  res.send(product);
};

const createProduct = (req, res) => {
  const product = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price,
  };

  products.push(product);
  res.status(201).send(product);
};

const updateProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id == id);

  if (!product) {
    res.status(404).send("product not found");
  }

  product.name = req.body.name;
  product.price = req.body.price;

  res.status(200).send(product);
};

const dltProduct = (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id == id);

  if (index == -1) {
    res.status(404).send("index not found");
  }

  products.splice(index, 1);
  res.send("product dlete successfully");
};

module.exports = {
  getAllProduct,
  getProduct,
  createProduct,
  updateProduct,
  dltProduct,
};
