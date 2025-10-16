import logo from './logo.svg';
import './App.css';
// import ProductManagement from './page/ProductManagement';
// import { ProductsProvider } from './context/ProductContext';
// import { useEffect, useRef, useState } from 'react';


// export default function App() {
//   return (
//     <ProductsProvider>
//       <ProductManagement />
//     </ProductsProvider>
//   );
// }

import useState from 'react';
import { createContext, useContext } from 'react';

const data = [
  { id: 1, name: "Sản phẩm 1", price: 1000, desc: "Mô tả sản phẩm 1" },
  { id: 2, name: "Sản phẩm 2", price: 2000, desc: "Mô tả sản phẩm 2" },
  { id: 3, name: "Sản phẩm 3", price: 3000, desc: "Mô tả sản phẩm 3" },
  { id: 4, name: "Sản phẩm 4", price: 4000, desc: "Mô tả sản phẩm 4" },
  { id: 5, name: "Sản phẩm 5", price: 5000, desc: "Mô tả sản phẩm 5" },
];

const EdittingProduct = createContext({ product: null });



export default function App() {
  const [products, setProducts] = useState(data);
  const [editting, setEditting] = useState(null);

  function handleDelete(delId) {
    setProducts(products.filter(p => p.id !== delId));
  }

  function handleCreate() {
    setEditting({ id: 0, name: '', price: 0, desc: '' });
  }

  function handleEdit(product) {
    setEditting(product);
  }

  function handleCancel() {
    setEditting(null);
  }

  function handleSave(product) {
    if (product.id === 0) {
      product.id = Math.max(...products.map(p => p.id)) + 1;
      setProducts([...products, product]);
    } else {
      setProducts(products.map(p => p.id !== product.id ? p : product));
    }
    setEditting(null);
  }

  return (
    <EdittingProduct.Provider value={{ product: editting, onSave: handleSave, onCancel: handleCancel }}>
      {editting == null ?
        <>
          <h1>DANH SÁCH SẢN PHẨM</h1>
          {products.length === 0 ? <p>Không có sản phẩm</p> :
            <table className="table">
              <thead>
                <tr>
                  {Object.keys(products[0]).map(k => <th key={k}>{k}</th>)}
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    {Object.keys(p).map(k => <td key={k}>{p[k]}</td>)}
                    <td>
                      <button onClick={() => handleEdit(p)}>Edit</button>
                      <button onClick={() => handleDelete(p.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={Object.keys(products[0]).length + 1}>
                    <button onClick={handleCreate}>Create</button>
                  </th>
                </tr>
              </tfoot>
            </table>
          }
        </>
        :
        <EditForm />
      }
    </EdittingProduct.Provider>
  );
}

function EditForm() {
  const { product, onSave, onCancel } = useContext(EdittingProduct);
  const [current, setCurrent] = useState(product);

  return (
    <>
      <h1>{product.id === 0 ? "New product" : `Edit: ${product.name}`}</h1>
      <div className='editForm'>
        <label>Name:
          <input
            value={current.name}
            onChange={e => setCurrent({ ...current, name: e.target.value })}
          />
        </label> <br />

        <label>Price:
          <input
            type="number"
            value={current.price}
            onChange={e => setCurrent({ ...current, price: e.target.valueAsNumber })}
          />
        </label> <br />
      </div>
      
      <label>Des:
        <input
          value={current.desc}
          onChange={e => setCurrent({ ...current, desc: e.target.value })}
        />
      </label> <br />
      <button onClick={() => onSave(current)}>Save</button>
      <button onClick={onCancel}>Cancel</button>
    </>
  );
}