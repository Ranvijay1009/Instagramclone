import { PlaceHolderImages } from './placeholder-images';

export type User = {
  id: string;
  username: string;
  avatar: string;
  name: string;
};

export type Comment = {
  id: string;
  user: User;
  text: string;
  createdAt: string;
};

export type Post = {
  id: string;
  user: User;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  likes: number;
  commentsCount: number;
  caption: string;
  createdAt: string;
  isLiked: boolean;
  isBookmarked: boolean;
  comments: Comment[];
};

export type Story = {
  id: string;
  user: User;
  mediaUrl: string;
  viewed: boolean;
};

export type Reel = {
  id: string;
  user: User;
  mediaUrl: string;
  caption: string;
  likes: number;
  commentsCount: number;
  song: string;
  comments: Comment[];
};

export type Notification = {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: User;
  post?: { id: string; mediaUrl: string };
  comment?: string;
  createdAt: string;
  read: boolean;
};

export type Message = {
    id: string;
    text: string;
    sender: 'me' | 'them';
    timestamp: string;
}

export type Conversation = {
    id: string;
    user: User;
    lastMessage: string;
    timestamp: string;
    unread: number;
    messages: Message[];
}

const users: User[] = Array.from({ length: 20 }, (_, i) => ({
  id: (i + 1).toString(),
  username: `user${i + 1}`,
  name: `User ${i + 1}`,
  avatar: PlaceHolderImages.find(p => p.id === `user${i + 1}`)?.imageUrl || `https://picsum.photos/seed/user${i + 1}/100/100`,
}));


const posts: Post[] = Array.from({ length: 100 }, (_, i) => {
    const user = users[i % users.length];
    const comments: Comment[] = Array.from({ length: Math.floor(Math.random() * 15) + 3 }, (_, j) => ({
        id: `c${i}-${j}`,
        user: users[Math.floor(Math.random() * users.length)],
        text: `This is a great comment number ${j+1} on post ${i+1}.`,
        createdAt: `${Math.floor(Math.random() * 59) + 1}m`
    }));

    return {
        id: `p${i + 1}`,
        user,
        mediaUrl: `https://picsum.photos/seed/post${i + 1}/600/600`,
        mediaType: 'image',
        likes: Math.floor(Math.random() * 5000),
        commentsCount: comments.length,
        caption: `This is post number ${i + 1}. What a great day! #post`,
        createdAt: `${Math.floor(Math.random() * 23) + 1}h ago`,
        isLiked: Math.random() > 0.5,
        isBookmarked: Math.random() > 0.5,
        comments,
    }
});

const stories: Story[] = users.slice(0, 15).map((user, i) => ({
  id: `s${i + 1}`,
  user,
  mediaUrl: `https://picsum.photos/seed/story${i + 1}/1080/1920`,
  viewed: Math.random() > 0.5,
}));

const reels: Reel[] = Array.from({ length: 60 }, (_, i) => {
    const user = users[i % users.length];
    const comments: Comment[] = Array.from({ length: Math.floor(Math.random() * 10) + 2 }, (_, j) => ({
        id: `rc${i}-${j}`,
        user: users[Math.floor(Math.random() * users.length)],
        text: `Awesome reel! ${j+1}`,
        createdAt: `${Math.floor(Math.random() * 59) + 1}m`
    }));

    return {
        id: `r${i + 1}`,
        user,
        mediaUrl: `https://picsum.photos/seed/reel${i + 1}/480/854`,
        caption: `Reel #${i + 1}! Check this out.`,
        likes: Math.floor(Math.random() * 20000),
        commentsCount: comments.length,
        song: `Some Cool Song - Artist ${i % 10}`,
        comments,
    }
});

const notifications: Notification[] = [
    {
        id: 'n1',
        type: 'follow',
        user: users[2],
        createdAt: '2m',
        read: false,
    },
    {
        id: 'n2',
        type: 'like',
        user: users[3],
        post: { id: 'p1', mediaUrl: posts[0].mediaUrl },
        createdAt: '1h',
        read: false,
    },
    {
        id: 'n3',
        type: 'comment',
        user: users[1],
        post: { id: 'p2', mediaUrl: posts[1].mediaUrl },
        comment: 'This looks amazing! 😍',
        createdAt: '3h',
        read: true,
    },
    {
        id: 'n4',
        type: 'mention',
        user: users[4],
        post: { id: 'p3', mediaUrl: posts[2].mediaUrl },
        comment: 'Hey @alex check this out!',
        createdAt: '1d',
        read: true,
    },
    {
        id: 'n5',
        type: 'like',
        user: users[5],
        post: { id: 'p1', mediaUrl: posts[0].mediaUrl },
        createdAt: '2d',
        read: true,
    },
    {
        id: 'n6',
        type: 'follow',
        user: users[6],
        createdAt: '2d',
        read: true,
    },
];

const conversations: Conversation[] = [
    {
        id: 'c1',
        user: users[1],
        lastMessage: 'Sure, sounds good!',
        timestamp: '10m',
        unread: 2,
        messages: [
            { id: 'm1', text: 'Hey, how are you?', sender: 'them', timestamp: '1h' },
            { id: 'm2', text: 'I am good, thanks! How about you?', sender: 'me', timestamp: '55m' },
            { id: 'm3', text: 'Doing great. Are we still on for tomorrow?', sender: 'them', timestamp: '12m' },
            { id: 'm4', text: 'Sure, sounds good!', sender: 'them', timestamp: '10m' },
        ],
    },
    {
        id: 'c2',
        user: users[2],
        lastMessage: 'Haha, that\'s hilarious!',
        timestamp: '1h',
        unread: 0,
        messages: [
             { id: 'm5', text: 'You see that new movie?', sender: 'me', timestamp: '2h' },
             { id: 'm6', text: 'Yeah, it was insane!', sender: 'them', timestamp: '1.5h' },
             { id: 'm7', text: 'Haha, that\'s hilarious!', sender: 'me', timestamp: '1h' },
        ],
    },
    {
        id: 'c3',
        user: users[4],
        lastMessage: 'Let\'s catch up soon.',
        timestamp: '3d',
        unread: 0,
        messages: [
             { id: 'm8', text: 'Long time no see!', sender: 'them', timestamp: '3d' },
             { id: 'm9', text: 'I know! We should hang out.', sender: 'me', timestamp: '3d' },
             { id: 'm10', text: 'Let\'s catch up soon.', sender: 'them', timestamp: '3d' },
        ],
    },
    {
        id: 'c4',
        user: users[5],
        lastMessage: 'Typing...',
        timestamp: 'now',
        unread: 0,
        messages: [
            { id: 'm11', text: 'Just sent you the document.', sender: 'me', timestamp: '5m' },
        ],
    },
    {
        id: 'c5',
        user: users[6],
        lastMessage: 'See you there!',
        timestamp: 'yesterday',
        unread: 0,
        messages: [
            { id: 'm12', text: 'The event starts at 7 PM.', sender: 'them', timestamp: 'yesterday' },
            { id: 'm13', text: 'Got it, thanks!', sender: 'me', timestamp: 'yesterday' },
            { id: 'm14', text: 'See you there!', sender: 'them', timestamp: 'yesterday' },
        ],
    }
];

export function getUsers(): User[] {
  return users;
}

export function getUser(username: string): User | undefined {
  return users.find(u => u.username === username);
}

export function getPosts(): Post[] {
  return posts;
}

export function getStories(): Story[] {
  return stories;
}

export function getReels(): Reel[] {
  return reels;
}

export function getNotifications(): Notification[] {
    return notifications;
}

export function getConversations(): Conversation[] {
    return conversations;
}

export function getConversation(id: string): Conversation | undefined {
    return conversations.find(c => c.id === id);
}

export function getProfileData(username: string) {
    const user = getUser(username);
    if (!user) return null;

    const userPosts = posts.filter(p => p.user.username === username);

    return {
        user,
        postsCount: userPosts.length,
        followersCount: '1.2M',
        followingCount: 345,
        bio: "Photographer & a wanderer 📸\nCapturing moments, creating memories ✨\n📍 Earth",
        highlights: [
            { id: 'h1', title: 'Travel', cover: PlaceHolderImages.find(p => p.id === 'highlight1')?.imageUrl || '' },
            { id: 'h2', title: 'Food', cover: PlaceHolderImages.find(p => p.id === 'highlight2')?.imageUrl || '' },
            { id: 'h3', title: 'Pets', cover: PlaceHolderImages.find(p => p.id === 'highlight3')?.imageUrl || '' },
            { id: 'h4', title: 'Fitness', cover: PlaceHolderImages.find(p => p.id === 'highlight4')?.imageUrl || '' },
        ],
        userPosts: userPosts.map(p => ({id: p.id, mediaUrl: p.mediaUrl})),
    }
}
