import React, {useState, useEffect} from 'react';

const FetchExample3 = () => {
    const[userDetails, setUserDetails] = useState([]);
    useEffect(() => {
        fetch('url')
        .then(response => response.json())
        .then(data => setUserDetails(data.products))
    },[]);
    return(
        <div>
            <h2>User details</h2>
            <table border='1'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Thumbnail</th>
                    </tr>
                </thead>
                <tbody>
                    {userDetails.map((user, index) => (
                        <tr key={index} style={{backgroundColor: index % 2 === 0 ? 'red' : 'yellow'}}>
                            <td>{user.id}</td>
                            <td>{user.title}</td>
                            <td>{user.description}</td>
                            <td><img src={user.thumbnail} alt={user.title} width="50" /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default FetchExample3;