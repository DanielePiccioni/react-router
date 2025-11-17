import { useState, useEffect } from "react";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
    }, []);

    return (
        <div className="container mt-4">
            <h1>I nostri prodotti</h1>
        </div>
    );
}
