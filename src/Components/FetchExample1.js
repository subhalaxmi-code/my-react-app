import React, {useState, useEffect} from 'react';

const FetchExample1 = () => {
    const[comments, setComments] = useState([]);
    useEffect(() => {
        fetch('url')
        .then(response => response.json())
        .then(data => {
            const filteredComments = data.filter(comment => comment.postId === 1);
            setComments(filteredComments)
        })
        .catch(error => {console.error('error fetching data')})
    },[]);
    return(
        <div>
            <h2>Comments</h2>
            <ul>
                {comments.map(comment => (
                    <li key={comment.id}>{comment.name}:{comment.body}</li>
                ))}
            </ul>
        </div>
    );
};
export default FetchExample1;