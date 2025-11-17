import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function ProductDetail() {

    const { id } = useParams();
    const [product, setProduct] = useState();

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => console.error(err));
    }, [id]);

    return (
        <div className="container mt-4">
            {product && (
                <>
                    <h1>{product.title}</h1>

                    <div className="row mt-4">
                        <div className="col-md-6">
                            <img
                                src={product.image}
                                className="img-fluid"
                                style={{ maxHeight: "400px", objectFit: "contain" }}
                                alt={product.title}
                            />
                        </div>

                        <div className="col-md-6">
                            <h3>{product.price} €</h3>
                            <p>{product.description}</p>
                            <p><strong>Categoria:</strong> {product.category}</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}