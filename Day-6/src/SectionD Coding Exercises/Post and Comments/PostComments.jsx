import { useEffect, useState } from "react"
import './PostComments.css'

const BASE_URL = "https://jsonplaceholder.typicode.com"

function PostComments() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const [comments, setComments] = useState({});
    const [errorComment, setErrorComment] = useState({});
    const [loadingComment, setLoadingComment] = useState({});

    // Fetch first 10 posts
    useEffect(() => {
        async function getPosts(){
            try{
                setLoading(true);
                setError("");

                const response = await fetch(`${BASE_URL}/posts?_limit=10`);
    
                if(!response.ok){
                    throw new Error(`Request Status: ${response.status}`);
                }
    
                const data = await response.json();
                // console.log(data);
                setPosts(data);

            }catch(error){
                setError(error.message);
            }finally{
                setLoading(false);
            }
        }
        getPosts();
    }, []);

    // Fetch comments for one post
    async function getComments(id){
        try{
            setLoadingComment(prev => (
                {...prev, [id]: true}
            ));

            setErrorComment(prev => (
                {...prev, [id]: ""}
            ))
            const response = await fetch(`${BASE_URL}/posts/${id}/comments`);

            if(!response.ok){
                throw new Error(`HTTP Error: ${response.status}`);
            }
            
            const data = await response.json();
            // console.log(data);
            setComments(prev => (
                {...prev, [id]: data}
            ));
            
        }catch(error){
            setErrorComment(prev => ({
                ...prev,
                [id]: error.message
            }));
        }finally{
            setLoadingComment(prev => ({
                ...prev,
                [id]: false
            }));
        }
    }
    

    return (
        <div className="container">
            <h1>Exercise 2: Post and Comments</h1>
            <article className="card-list">
                {loading && (<p>Loading...</p>)}
                {error && <p>Error: {error}</p>}
                {posts.length === 0 && (<p>No posts found.</p>)}
                {posts.map(post => (
                    <div className="card-post" key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>

                        <button 
                            onClick={() => getComments(post.id)}
                            disabled={loadingComment[post.id]}
                        >
                            {loadingComment[post.id]? "Loading..." : "View Comments"}
                        </button>
                        
                        {loadingComment[post.id] && (<p>Loading...</p>)}
                        {errorComment[post.id] && (<p>Error Comment: {errorComment[post.id]}</p>)}

                        {comments[post.id] && (
                            <div className="comments">
                                <h4>Comments</h4>
                                {comments[post.id].map(comment => (
                                    <div className="comment-id" key={comment.id}>
                                        <h5>{comment.name}</h5>
                                        <p>{comment.body}</p>
                                    </div>
                                ))}                     
                            </div>
                        )}
                    </div>
                ))}
            </article>
        </div>
    )
}

export default PostComments