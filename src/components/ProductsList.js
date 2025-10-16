import { useProducts, useProductsDispatch } from "../context/ProductContext";
import '../styles/style.css';

export default function ProductsList (){
    const data = useProducts ();
    const dispatch = useProductsDispatch();
    function onEdit(product){
        dispatch({type:'edit', product});
    }
    function onDelete(product){
        if(window.confirm("ban co chac muon xoa san phham")){
            dispatch({type:'destroy', product});
        }
    }
    function onCreate(){
        dispatch({type:'create'});
    }
    return (
        <>
        <h2>Danh sách sản phẩm </h2>
        {
            data.products.length===0 ? <p> Không có sản phẩm </p>:
            <table className="table">
                <thead>
                <tr>
                  {Object.keys(data.products[0]).map(k => <th key={k}>{k}</th>)}
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.products.map(p => (
                  <tr key={p.id}>
                    {Object.keys(p).map(k => <td key={k}>{p[k]}</td>)}
                    <td>
                      <button className="btnEdit" onClick={() => onEdit(p)}>Edit</button>
                      <button className="btnDelete" onClick={() => onDelete(p)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={Object.keys(data.products[0]).length + 1}>
                    <button className="btnCreate" onClick={onCreate}>Create</button>
                  </th>
                </tr>
              </tfoot>
            </table>
        }
        </>
    )
}