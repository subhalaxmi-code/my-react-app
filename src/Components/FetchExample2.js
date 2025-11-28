import React, {useState, useEffect} from 'react';

const FetchExample2 = () => {
    const[posts, setPosts] = useState([]);
    useEffect(() => {
        fetch('url')
        .then(response => response.json())
        .then(data => setPosts(data))
        .catch(error => {console.error('error fetching data')})
    },[]);
    return(
        <div>
            <h2>Post details</h2>
            <table border='1'>
                <thead>
                    <tr>
                        <th>userID</th>
                        <th>Title</th>
                        <th>body</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map((post) => (
                        <tr key={post.id}>
                            <td>{post.userId}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default FetchExample2;