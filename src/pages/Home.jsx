

import React, { useEffect, useState } from 'react';
import appwriteService from "../appwrite/config";
import { Container, PostCard, Button } from '../components';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const authStatus = useSelector((state) => state.auth.status);

    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents);
            }
        }).finally(() => setLoading(false));
    }, []);

    const handlePostClick = (postId) => {
        if (!authStatus) {
            navigate("/login", { state: { message: "You must be logged in to read posts." } });
        } else {
            navigate(`/post/${postId}`);
        }
    };

    if (loading) {
        return (
            <div className="w-full py-8 text-center"><Container><p>Loading...</p></Container></div>
        );
    }

    if (posts.length === 0) {
        return (
            <div className="w-full py-8 text-center">
                <Container>
                    <h2 className="text-2xl font-bold">No Posts to Show</h2>
                </Container>
            </div>
        );
    }

    const featuredPost = posts[0];
    const otherPosts = posts.slice(1);

    return (
        <div className='w-full py-8 bg-slate-50'>
            <Container>
                {/* Featured Post Section */}
                {featuredPost && (
                    <div className="w-full mb-12 cursor-pointer" onClick={() => handlePostClick(featuredPost.$id)}>
                        <div className="relative w-full min-h-[250px] md:h-[400px] rounded-xl overflow-hidden group shadow-lg">
                            <img
                                src={appwriteService.getFilePreview(featuredPost.featuredImage)}
                                alt={featuredPost.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 text-white">
                                <span className="bg-blue-600 px-3 py-1 text-xs font-semibold rounded-full shadow-md">Latest Post</span>
                                <h1 className="text-3xl font-bold mt-3 drop-shadow-lg">{featuredPost.title}</h1>
                            </div>
                        </div>
                    </div>
                )}

                {/* Other Posts Section */}
                {otherPosts.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 border-b border-gray-300 pb-2 mb-8">
                            More Articles
                        </h2>
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {otherPosts.map((post) => (
                                <div key={post.$id}>
                                    <PostCard {...post} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </Container>
        </div>
    );
}

export default Home;
