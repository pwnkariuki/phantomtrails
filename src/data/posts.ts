export interface PostSection {
  id?: string;
  type: 'text' | 'image' | 'quote';
  content: string;
  image?: string;
  caption?: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  image: string;
  author: string;
  sections: PostSection[];
}

export const POSTS: Post[] = [
  {
    id: "1",
    slug: "lake-nakuru-morning",
    title: "Chasing the Pink: A Morning at Lake Nakuru",
    excerpt: "The sun hadn't yet touched the water when I arrived. Thousands of flamingos created a living, breathing veil of pink...",
    date: "May 12, 2024",
    readTime: "6 min read",
    tag: "Photography",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200",
    author: "Brian",
    sections: [
      {
        id: "s1",
        type: 'text',
        content: "The air was crisp, carrying the scent of salt and ancient earth. Lake Nakuru lay before me like a sheet of hammered silver, waiting for the first touch of the sun to reveal its secrets. I had arrived at 5:00 AM, my camera gear heavy but my steps light with anticipation."
      },
      {
        id: "s2",
        type: 'image',
        content: "A wide shot of the lake at dawn",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200",
        caption: "The first light breaking over the horizon."
      },
      {
        id: "s3",
        type: 'quote',
        content: "Nature doesn't hurry, yet everything is accomplished. At Lake Nakuru, time seems to stand still until the flamingos take flight."
      },
      {
        id: "s4",
        type: 'text',
        content: "As the first rays of light broke over the horizon, the 'pink veil' began to move. Thousands upon thousands of flamingos stirred in unison, their calls creating a primal soundtrack to the morning. It wasn't just a sight; it was an immersion into a world that felt untouched by time."
      },
      {
        id: "s5",
        type: 'image',
        content: "Flamingos in flight",
        image: "https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=1200",
        caption: "A symphony of motion and color."
      }
    ]
  },
  {
    id: "2",
    slug: "aberdare-ranges-solitude",
    title: "Finding Solitude in the Aberdare Ranges",
    excerpt: "Walking through the ancient moorlands, the mist becomes your only companion. A journey into the heart of silent peaks...",
    date: "June 05, 2024",
    readTime: "8 min read",
    tag: "Hiking",
    image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=1200",
    author: "Brian",
    sections: [
      {
        id: "s6",
        type: 'text',
        content: "The Aberdares are not just mountains; they are a mood. High-altitude moorlands draped in mist, where giant lobelias stand like sentinels of a forgotten age. Here, the silence is so profound it has a weight of its own."
      },
      {
        id: "s7",
        type: 'quote',
        content: "In the mist of the Aberdares, you don't find the trail; the trail finds you."
      },
      {
        id: "s8",
        type: 'image',
        content: "Misty moorlands",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
        caption: "The ethereal beauty of the high-altitude moorlands."
      },
      {
        id: "s9",
        type: 'text',
        content: "My trek took me through the 'Queen's Cave' and across the Chania Falls. Every turn revealed a new texture of green, a new layer of fog. I spent hours without seeing another human soul, only the occasional tracks of a melanistic leopard or the distant call of a mountain bird."
      }
    ]
  },
  {
    id: "3",
    slug: "midnight-safari-predators",
    title: "Midnight Safari: The Secret Life of Predators",
    excerpt: "Armed with thermal cameras and a local scout, we ventured into the Mara darkness. What we saw was hauntingly beautiful...",
    date: "July 20, 2024",
    readTime: "12 min read",
    tag: "Wildlife",
    image: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&q=80&w=1200",
    author: "Brian",
    sections: [
      {
        id: "s10",
        type: 'text',
        content: "The Mara at night is a completely different world. The golden plains of the day transform into a theater of shadows and silver moonlight. With the engine silenced and only our thermal scopes to guide us, we became ghosts in the dark."
      },
      {
        id: "s11",
        type: 'image',
        content: "Lion in the dark",
        image: "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&q=80&w=1200",
        caption: "A pride of lions stalking through the tall grass."
      },
      {
        id: "s12",
        type: 'text',
        content: "Suddenly, a pair of eyes caught the light. A leopard, draped across the limb of an acacia tree, watching us with indifferent intensity. It was a reminder that in this landscape, we are merely guests in a realm ruled by the ancient laws of the hunt."
      },
      {
        id: "s13",
        type: 'quote',
        content: "The night has eyes, and the Mara never truly sleeps."
      }
    ]
  }
];
