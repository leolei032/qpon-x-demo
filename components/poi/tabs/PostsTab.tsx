
import React from 'react';
import { POI } from '../../../types';
import { Heart, MessageCircle, Camera } from 'lucide-react';

interface PostsTabProps {
  poi: POI;
}

const PostsTab: React.FC<PostsTabProps> = ({ poi }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-in fade-in duration-300">
      {(poi.posts || []).length > 0 ? (
        (poi.posts || []).map(post => (
          <div key={post.id} className="relative aspect-square group cursor-pointer rounded-2xl overflow-hidden">
            <img src={post.imageUrl} alt={post.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-bold">
              <div className="flex items-center gap-1.5"><Heart size={18} fill="white" /> {post.likes}</div>
              <div className="flex items-center gap-1.5"><MessageCircle size={18} fill="white" /> {post.comments}</div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-span-full py-20 text-center text-slate-400">
          <Camera size={40} className="mx-auto mb-4 opacity-20" />
          <p>No community posts yet.</p>
        </div>
      )}
    </div>
  );
};

export default PostsTab;
