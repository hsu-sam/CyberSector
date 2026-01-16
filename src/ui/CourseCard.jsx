import { useState, useEffect } from 'react';
import CourseList from './CourseList';

const CourseCard = () => {
  const [posts, setPosts] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://dummyjson.com/posts');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();

        // Map data to match the card structure
        const mappedPosts = result.posts.map((post, index) => ({
          id: post.id,
          image: `https://picsum.photos/seed/${post.id}/400/240`,
          moduleNumber: `Module ${String(index + 1).padStart(2, '0')}`,
          duration: '16 min',
          title: post.title,
          description: post.body.substring(0, 120) + '...',
          progress: Math.floor(Math.random() * 101),
          completed: Math.floor(Math.random() * 12) + 1,
          total: 12,
        }));
        // console.log(mappedPosts);
        setPosts(mappedPosts);
        setError(null);
      } catch (err) {
        setError(err.message);
        setPosts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading courses...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-600">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 py-8 px-8">
      <CourseList posts={posts} />
    </div>
  );
};

export default CourseCard;
