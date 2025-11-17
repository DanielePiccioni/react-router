import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios
            .get("https://fakestoreapi.com/products")
            .then(response => {
                setProducts(response.data);
            })
            .catch(error => {
                console.error(error);
            });
    }, []);

    return (
        <div className="container mt-4">
            <h1>I nostri prodotti</h1>

            <div className="row mt-4">
                {products.map(product => (
                    <div className="col-md-4 mb-4" key={product.id}>
                        <Link
                            to={`/products/${product.id}`}
                            className="text-decoration-none text-dark">
                            <div className="card h-100">
                                <img
                                    src={product.image}
                                    className="card-img-top p-4 product-img"
                                    alt={product.title} />
                                <div className="card-body">
                                    <h5 className="card-title">{product.title}</h5>
                                    <p className="card-text">{product.price} €</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
