import Banner from "../components/Banner";
import ProductsCard from "../../products/components/ProductsCard";

const DashboardPage = ({ handleAddToCart, searchQuery }) => {
  return (
    <>
      <Banner />
      <section>
        <h1 className="tituloCatalogo"> Nuestro Catálogo </h1>
        <ProductsCard addToCart={handleAddToCart} searchQuery={searchQuery} />
      </section>
    </>
  );
};

export default DashboardPage;

