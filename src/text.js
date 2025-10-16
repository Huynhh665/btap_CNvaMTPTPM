import logo from './logo.svg';
import './App.css';
import useState from 'react';
import { createContext, useContext } from 'react';

const data=[
    {id:1, name: "a", bool: false},
    {id:2, name: "b", bool: true},
    {id:3, name: "c", bool: false},
    {id:4, name: "d", bool: true}
]
const editting=createContext({text:null});


export default function text(){
    const [textt, setTextt]=useState(data);
    const [edit, setEdit]=useState(null);
    function hDelete(deleId){
        setTextt(textt.filter(t=>t.id!==deleId));
    }
    function hAdd(){
        setEdit({name:''});
    }
    return (
        // <editting.Provider value={{text:edit }}>
        //     {edit==null ?
                 <>
                <h1>Danh sach</h1>
                {textt.length==0?<p>Khong co san pham</p>:
                    <table className='table'>
                        <thead>
                            <tr>
                                {Object.keys(textt[0]).map(k=><th key={k}>{k}</th>)}
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {textt.map(t=>(
                                <tr key={t.id}>
                                    {Object.keys(t).map(k=><td key={k}>{t[k]}</td>)}
                                    <td>
                                        <button onClick={()=>hEdit(t)}>Edit</button>
                                        <button onClick={()=>hDelete(t.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <th colSpan={Object.keys(textt[0]).length+1}>
                                    <input >Thong tin</input>
                                    <button onClick={hAdd}>Add</button>
                                </th>
                            </tr>
                        </tfoot>
                    </table>
                }
            </>
        //     :
        //     <EditForm/>
        //     }
        // </editting.Provider>
    );
}