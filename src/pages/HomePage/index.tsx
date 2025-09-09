import type React from "react";
import SideBar from "../../components/Sidebar";
import SortSection from "../../components/SortSection";
import ProductCard from "../../components/ProductCard";
import { useDispatch } from "react-redux";
import { useAppSelector, type AppDisPatch } from "../../redux/store/store";
import { useEffect } from "react";
import {fetchAllProducts,loadMoreProducts,type IProduct,} from "../../redux/features/products/productSlice";

const HomePage: React.FC = () => {
  const pagination = useAppSelector((state) => state.productReducer.pagination);
  const products: IProduct[] = useAppSelector(
    (state) => state.productReducer.productList
  );
  const isLoading: boolean = useAppSelector(
    (state) => state.productReducer.loading
  );

  const filtersProductParams = useAppSelector(
    (state) => state.productReducer.filtersParams
  );

  const dispatch = useDispatch<AppDisPatch>();
  useEffect(() => {
    if (pagination.curPage !== filtersProductParams._page) {
      dispatch(
        fetchAllProducts({
          ...filtersProductParams,
          _limit: pagination.curPage * pagination.limit,
        })
      );
    } else {
      dispatch(fetchAllProducts({
        ...filtersProductParams,
        _page: 1,
        _limit: pagination.limit,
      }));
    }
  }, [filtersProductParams]);

  const handleLoadMoreProduct = () => {
    dispatch(
      loadMoreProducts({
        ...filtersProductParams,
        _page: pagination.curPage + 1,
        _limit: pagination.limit,
      })
    );
  };

  return (
    <div className="container mx-auto p-6 grid grid-cols-4 gap-6">
      <SideBar />

      {/* Main Content */}
      <main className="col-span-3">
        <SortSection />

        {/* Product List */}
        <div className="grid grid-cols-3 gap-6">
          {isLoading ? (
            <div>Loading . . .</div>
          ) : (
            products.map((productItem) => (
              <ProductCard key={productItem.id} product={productItem} />
            ))
          )}
        </div>

        {products.length > 0 && products.length >= pagination.limit && (
          <div className="mt-6 text-center">
            <button
              className="bg-gray-800 text-white py-2 px-6 rounded cursor-pointer hover:bg-gray-900 transition-colors duration-300 disabled:opacity-50"
              onClick={handleLoadMoreProduct}
              disabled={isLoading}
            >
              {isLoading ? "Loading..." : "Load more"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;