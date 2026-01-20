import { PlaceHolderImages } from './placeholder-images';

export type User = {
  id: string;
  username: string;
  avatar: string;
  name: string;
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

const users: User[] = [
  { id: '1', username: 'alex', name: 'Alex Johnson', avatar: PlaceHolderImages.find(p => p.id === 'user1')?.imageUrl || '' },
  { id: '2', username: 'maria', name: 'Maria Garcia', avatar: PlaceHolderImages.find(p => p.id === 'user2')?.imageUrl || '' },
  { id: '3', username: 'charlie', name: 'Charlie Brown', avatar: PlaceHolderImages.find(p => p.id === 'user3')?.imageUrl || '' },
  { id: '4', username: 'sophia', name: 'Sophia Loren', avatar: PlaceHolderImages.find(p => p.id === 'user4')?.imageUrl || '' },
  { id: '5', username: 'liam', name: 'Liam Smith', avatar: PlaceHolderImages.find(p => p.id === 'user5')?.imageUrl || '' },
  { id: '6', username: 'emily', name: 'Emily White', avatar: PlaceHolderImages.find(p => p.id === 'user6')?.imageUrl || '' },
  { id: '7', username: 'noah', name: 'Noah Miller', avatar: PlaceHolderImages.find(p => p.id === 'user7')?.imageUrl || '' },
  { id: '8', username: 'olivia', name: 'Olivia Davis', avatar: PlaceHolderImages.find(p => p.id === 'user8')?.imageUrl || '' },
];

const posts: Post[] = [
  {
    id: 'p1',
    user: users[1],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'post1')?.imageUrl || '',
    mediaType: 'image',
    likes: 1245,
    commentsCount: 87,
    caption: 'Chasing waterfalls and dreams. What an incredible view!',
    createdAt: '2h ago',
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 'p2',
    user: users[2],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'post2')?.imageUrl || '',
    mediaType: 'image',
    likes: 432,
    commentsCount: 12,
    caption: 'City lights and late nights. There’s something magical about this place.',
    createdAt: '5h ago',
    isLiked: true,
    isBookmarked: false,
  },
  {
    id: 'p3',
    user: users[3],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'post3')?.imageUrl || '',
    mediaType: 'image',
    likes: 876,
    commentsCount: 34,
    caption: 'Ocean breeze, salty hair, and endless horizons.',
    createdAt: '1d ago',
    isLiked: false,
    isBookmarked: true,
  },
  {
    id: 'p4',
    user: users[0],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'post4')?.imageUrl || '',
    mediaType: 'image',
    likes: 302,
    commentsCount: 21,
    caption: 'Lost in the woods, found my soul.',
    createdAt: '2d ago',
    isLiked: false,
    isBookmarked: false,
  },
   {
    id: 'p5',
    user: users[4],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'post5')?.imageUrl || '',
    mediaType: 'image',
    likes: 2398,
    commentsCount: 212,
    caption: 'Good food, good mood. This was absolutely delicious!',
    createdAt: '3d ago',
    isLiked: true,
    isBookmarked: true,
  },
];

const stories: Story[] = [
  { id: 's1', user: users[0], mediaUrl: PlaceHolderImages.find(p => p.id === 'story1')?.imageUrl || '', viewed: false },
  { id: 's2', user: users[1], mediaUrl: PlaceHolderImages.find(p => p.id === 'story2')?.imageUrl || '', viewed: false },
  { id: 's3', user: users[2], mediaUrl: PlaceHolderImages.find(p => p.id === 'story3')?.imageUrl || '', viewed: false },
  { id: 's4', user: users[3], mediaUrl: PlaceHolderImages.find(p => p.id === 'story4')?.imageUrl || '', viewed: true },
  { id: 's5', user: users[4], mediaUrl: PlaceHolderImages.find(p => p.id === 'story1')?.imageUrl || '', viewed: true },
  { id: 's6', user: users[5], mediaUrl: PlaceHolderImages.find(p => p.id === 'story2')?.imageUrl || '', viewed: true },
  { id: 's7', user: users[6], mediaUrl: PlaceHolderImages.find(p => p.id === 'story3')?.imageUrl || '', viewed: true },
  { id: 's8', user: users[7], mediaUrl: PlaceHolderImages.find(p => p.id === 'story4')?.imageUrl || '', viewed: true },
];

const reels: Reel[] = [
  {
    id: 'r1',
    user: users[4],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'story1')?.imageUrl || '',
    caption: 'The best dance moves! 🕺',
    likes: 12845,
    commentsCount: 342,
    song: 'Upbeat Funk - The Groovers',
  },
  {
    id: 'r2',
    user: users[5],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'story2')?.imageUrl || '',
    caption: 'Cooking up a storm 🍳 #chef',
    likes: 23489,
    commentsCount: 1209,
    song: 'Chill Lo-fi Beat - Study Vibes',
  },
  {
    id: 'r3',
    user: users[6],
    mediaUrl: PlaceHolderImages.find(p => p.id === 'story3')?.imageUrl || '',
    caption: 'Skateboarding tricks! 🛹',
    likes: 9845,
    commentsCount: 543,
    song: 'Indie Rock Anthem - The Misfits',
  },
];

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

    const allPostsWithDuplicates = posts.filter(p => p.user.username === username).concat(posts.slice(0, 5-posts.filter(p => p.user.username === username).length));
    const userPosts = [...new Map(allPostsWithDuplicates.map(item => [item.id, item])).values()];

    return {
        user,
        postsCount: 134,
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
