import ProductsCard from "../components/ProductsCard";

const ProductsPage = ({ handleAddToCart, searchQuery }) => {
  return (
    <section>
      <h1 className="tituloCatalogo"> Nuestro Catálogo</h1>
      <ProductsCard addToCart={handleAddToCart} searchQuery={searchQuery} />
    </section>
  );
};

export default ProductsPage;