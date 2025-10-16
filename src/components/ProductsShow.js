import { useState } from "react";
import { useProducts, useProductsDispatch } from "../context/ProductContext";

export default function ProductsShow(){
    const data=useProducts();
    const dispatch=useProductsDispatch();

    <table className="table">
        <thead>
            <tr> Danh sach san pham</tr>
        </thead>
        <tbody>
            <tr>ID: {data.product.id}</tr>
            <tr>Ten san pham: {data.product.name}</tr>
            <tr>Gia: {data.product.price}</tr>
            <tr>Mo ta: {data.product.des}</tr>
        </tbody>
    </table>
}