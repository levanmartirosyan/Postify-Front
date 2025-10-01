export interface Post {
  postId: number;
  title: string;
  content: string;
  createdAt: string;
  imageUrl: string;
  author: {
    id: string;
    displayName: string;
    avatarLink: string;
  };
  comments: any[];
  likesCount: number;
  isLiked: boolean;
}

export interface User {
  id: string;
  displayName: string;
  email: string;
  avatarLink: string;
  role: 'User' | 'Admin' | 'Owner';
  posts: any[];
  comments: any[];
  likedPostIds: string[];
}
