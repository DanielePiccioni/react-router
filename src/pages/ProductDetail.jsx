import { useParams } from "react-router-dom";
import { useState } from "react";

export default function ProductDetail() {

    const { id } = useParams();
    const [product, setProduct] = useState();

    useEffect(() => {
        axios.get(`https://fakestoreapi.com/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => console.error(err));
    }, [id]);

    return (
        <div>
            <h1>meow</h1>
        </div>
    );
}