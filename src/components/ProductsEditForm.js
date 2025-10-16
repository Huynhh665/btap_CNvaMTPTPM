import { useState } from "react";
import { useProducts, useProductsDispatch } from "../context/ProductContext";
import '../styles/style.css';


 export default function ProductsEditForm(){
    const data = useProducts ();
    const dispatch = useProductsDispatch();
    const view= data.view;
    const product = view == 'edit' ? data.products.find(p => p.id === data.id ): data.newProduct;
    function onSave(){
        if(current.name.trim()===""){
            alert("tten khong duoc de rong hoac trang");
            return;
        }
        const ten=data.products.filter(
        p=>p.name.toLowerCase()===current.name.toLowerCase()&& p.id!==current.id);
        if(ten.length!==0){
            alert("san pham da ton tai");
            return;
        }
        if(current.price<=0){
            alert("gia phai lon hon khong");
            return;
        }
        if(current.id===0){
            dispatch({type:'store', product:current});
        }else{
            dispatch({type:'update', product:current});
        }
    }
    function onCancel(){
        if(window.confirm("Ban co chac muon thoat")){
            dispatch({type:'index'});
        }

    }

    const [current, setCurrent] = useState(product);
    return (
        <>
        <h2>
            {view==='edit'? `Cap nhat : ${product.name}`: "Them san pham moi "}
        </h2>
        <div className="editForm"> 
            <label>Name:
                <input type="text"
                value={current.name}
                onChange={e => setCurrent({ ...current, name: e.target.value })}
                />
            </label>

            <label>Price:
                <input type="number"
                value={current.price}
                onChange={e => setCurrent({ ...current, price: e.target.valueAsNumber })}
                />
            </label>

            <label>Des:
                <input type="text"
                value={current.des}
                onChange={e => setCurrent({ ...current, desc: e.target.value })}
                />
            </label>
        </div>
        <button className="btnSave" onClick={onSave}>Save</button>
        <button className="btnCancel" onClick={onCancel}>Cancel</button>
        </>
    )
 }