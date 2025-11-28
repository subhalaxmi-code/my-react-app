import React, {useState, useEffect} from 'react';
import axios from 'axios';

const FetchWithAxios = () => {
    const[user, setUser] = useState([]);
    const[searchTerm, setsearchTerm] = useState('');

    useEffect(() => {
        axios.get('url')
        .then(response => setUser(response.data))
        .catch("error fetching data")
    }, []);

    const filteredUserTitle = user.filter(user => 
        user.title.toLowerCase().includes(searchTerm.toLocaleLowerCase()));

        return(
            <div>
                <h2>User List</h2>
                <input type="text"
                placeholder="search title"
                value={searchTerm}
                onChange={(e) => setsearchTerm(e.target.value)}
                style={{padding:'8px', width: '300px'}}
                />
                <ul>
                    {filteredUserTitle.map(user => (
                        <li key={user.id}>{user.title}</li>
                    ))}
                </ul>
            </div>
        );
};
export default FetchWithAxios;