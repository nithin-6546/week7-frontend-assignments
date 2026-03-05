import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

function ProductList() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("search")?.toLowerCase() || "";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const gotoProduct = (productObj) => {
        navigate('/product', { state: { product: productObj } });
    };

    useEffect(() => {
        async function getProducts() {
            setLoading(true);
            try {
                let res = await fetch("https://fakestoreapi.com/products");
                if (res.status === 200) {
                    let productsData = await res.json();
                    setProducts(productsData);
                } else {
                    throw new Error("Failed to Fetch");
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        getProducts();
    }, []);

    // 1. Filter the products based on the query before returning the UI
    const filteredProducts = products.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );

    // 2. Handle Loading and Error states
    if (loading) return <p className='text-center text-2xl text-blue-300 mt-10'>Loading...</p>;
    if (error) return <p className='text-center text-red-500 mt-10'>{error}</p>;

    
    return (
        <div className='container mx-auto px-4'>
            {query && (
                <h1 className='mt-10 text-xl text-center'>
                    Results for: <span className="font-bold text-blue-600">"{query}"</span>
                </h1>
            )}

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mt-10 text-center'>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((productObj) => (
                        <div 
                            key={productObj.id}
                            onClick={() => gotoProduct(productObj)} 
                            className='border-2 border-gray-100 p-4 rounded-lg hover:shadow-xl cursor-pointer transition-all flex flex-col justify-between'
                        >
                            <div>
                                <img src={productObj.image} alt={productObj.title} className='h-48 object-contain mx-auto mb-4' />
                                <h2 className='text-sm font-bold line-clamp-2'>{productObj.title}</h2>
                            </div>
                            <p className='text-green-600 font-bold mt-4'>${productObj.price}</p>
                        </div>
                    ))
                ) : (
                    <div className='col-span-full mt-10'>
                        <p className='text-gray-500 text-xl'>No products found matching "{query}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProductList;