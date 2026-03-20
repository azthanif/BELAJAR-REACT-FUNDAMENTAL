import { useParams } from "react-router";
import { Link } from "react-router";

const products = [
    { id: 1, name: "Laptoop", price: 10000000 },
    { id: 2, name: "Smartphone", price: 5000000 },
    { id: 3, name: "Tablet", price: 3000000 },
]

export default function ProductDetail() {
    const {id} = useParams();

    const detailProduct = products.find((p)=>p.id===parseInt(id));
    if(!detailProduct) return <p>Produk tidak ditemukan</p>;
     
    return(
        <>
            <h1>Detail Produk</h1>
            <p>Nama Produk: {detailProduct.name}</p>
            <p>Harga: {detailProduct.price}</p>
            <Link to="/">Kembali Ke Daftar Produk</Link>
        </>
    );
}