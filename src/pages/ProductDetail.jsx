import { useParams } from "react-router-dom";
import { useState } from "react";

export default function ProductDetail() {

    const { id } = useParams();
    const [product, setProduct] = useState();

    return (
        <div>
            <h1>meow</h1>
        </div>
    );
}