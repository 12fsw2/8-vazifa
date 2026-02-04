const fs = require("fs")
const path = require("path")
const filePath = path.join(__dirname, "../data/products.json")

const getData = () => JSON.parse(fs.readFileSync(filePath, "utf-8"))

const writeData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2))
}

// GET ALL
exports.getAllProducts = (req, res) => {
  res.json(getData())
}

// GET ONE
exports.getOneProduct = (req, res) => {
  const data = getData()
  const product = data.find(p => p.id == req.params.id)
  res.json(product)
}

// ADD
exports.addProduct = (req, res) => {
  const data = getData()
  data.push({ id: Date.now(), ...req.body })
  writeData(data)
  res.json({ message: "Product added" })
}

// UPDATE
exports.updateProduct = (req, res) => {
  let data = getData()
  data = data.map(p =>
    p.id == req.params.id ? { ...p, ...req.body } : p
  )
  writeData(data)
  res.json({ message: "Product updated" })
}

// DELETE
exports.deleteProduct = (req, res) => {
  let data = getData()
  data = data.filter(p => p.id != req.params.id)
  writeData(data)
  res.json({ message: "Product deleted" })
}