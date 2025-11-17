import { useState, useEffect } from "react";
import axios from "axios";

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
        </div>
    );
}
