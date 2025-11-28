import React, {useState} from 'react';
const CurdOperation = () => {
    const[items, setItems] = useState([]);
    const[input, setInput] = useState('');
    const[editIndex,setEditIndex] = useState(null);

    const handleAdd = () => {
        if(input.trim()){
            setItems([...items, input.trim()]);
            setInput('');
        }
    };

    const handleEdit = (index) => {
        setInput(items[index]);
        setEditIndex(index);
    };

    const handleDelete = (index) => {
        setItems(items.filter((_, i) => i !== index))
    };

    const handleUpdate = () => {
        const updated = [...items];
        updated[editIndex] = input.trim();
        setItems(updated);
        setInput('');
        setEditIndex(null);
        
    }
    return(
        <>
        <h2>Curd</h2>
        <input type = "text" value = {input} onChange={(e) => setInput(e.target.value)} placeholder='enter item' />
        <button onClick={editIndex !== null ? handleUpdate: handleAdd}>{editIndex !== null ? 'Update': 'Add'}</button>
        <ul>
            {items.map((items,index) => (
               <li key={index}>{items}
                 <button onClick={() => handleEdit(index)}>Edit</button>{' '}
                 <button onClick={() => handleDelete(index)}>Delete</button>
               </li>
             ))}
        </ul>
        </>
    );
}
export default CurdOperation;